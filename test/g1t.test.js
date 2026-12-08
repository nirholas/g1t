'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { parseLog, formatCommit, parseLogArgs, G1tError } = require('../lib.js');
const { version } = require('../package.json');

const BIN = path.join(__dirname, '..', 'index.js');

function git(cwd, ...args) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: 'Test Author',
      GIT_AUTHOR_EMAIL: 'author@example.com',
      GIT_COMMITTER_NAME: 'Test Author',
      GIT_COMMITTER_EMAIL: 'author@example.com',
      GIT_CONFIG_GLOBAL: os.devNull,
      GIT_CONFIG_SYSTEM: os.devNull,
    },
  });
}

const tempDirs = [];

function tempDir(prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

test.after(() => {
  tempDirs.forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }));
});

function makeRepo(subjects) {
  const dir = tempDir('g1t-test-');
  git(dir, 'init', '--quiet');
  subjects.forEach((subject, i) => {
    fs.writeFileSync(path.join(dir, `file${i}.txt`), String(i));
    git(dir, 'add', '.');
    git(dir, 'commit', '--quiet', '-m', subject);
  });
  return dir;
}

function g1t(args, cwd) {
  return spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: 'utf8' });
}

test('no arguments prints the banner', () => {
  const res = g1t([], os.tmpdir());
  assert.equal(res.status, 0);
  assert.equal(res.stdout, 'g1t \u{1F3A8}\n');
});

test('--version prints the package version', () => {
  const res = g1t(['--version'], os.tmpdir());
  assert.equal(res.status, 0);
  assert.equal(res.stdout.trim(), version);
});

test('--help documents the log command', () => {
  const res = g1t(['--help'], os.tmpdir());
  assert.equal(res.status, 0);
  assert.match(res.stdout, /g1t log/);
});

test('log lists commits newest first from a real repository', () => {
  const dir = makeRepo(['feat: first', 'fix: second', 'docs: third']);
  const res = g1t(['log'], dir);
  assert.equal(res.status, 0);
  const lines = res.stdout.trim().split('\n');
  assert.equal(lines.length, 3);
  assert.match(lines[0], /^[0-9a-f]{7} \d{4}-\d{2}-\d{2} Test Author {2}docs: third$/);
  assert.match(lines[2], /feat: first$/);
});

test('log -n limits the number of commits', () => {
  const dir = makeRepo(['a one', 'b two', 'c three']);
  const res = g1t(['log', '-n', '2'], dir);
  assert.equal(res.stdout.trim().split('\n').length, 2);
});

test('log --json emits parseable commit objects', () => {
  const dir = makeRepo(['feat: json output']);
  const res = g1t(['log', '--json'], dir);
  const commits = JSON.parse(res.stdout);
  assert.equal(commits.length, 1);
  assert.equal(commits[0].subject, 'feat: json output');
  assert.equal(commits[0].author, 'Test Author');
  assert.match(commits[0].hash, /^[0-9a-f]{40}$/);
  assert.equal(commits[0].short, commits[0].hash.slice(0, 7));
  assert.ok(!Number.isNaN(Date.parse(commits[0].date)));
});

test('log -C reads another directory', () => {
  const dir = makeRepo(['feat: elsewhere']);
  const res = g1t(['log', '-C', dir], os.tmpdir());
  assert.equal(res.status, 0);
  assert.match(res.stdout, /feat: elsewhere/);
});

test('log on a repository with no commits says so and exits 0', () => {
  const dir = tempDir('g1t-empty-');
  git(dir, 'init', '--quiet');
  const res = g1t(['log'], dir);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /No commits yet/);
  assert.deepEqual(JSON.parse(g1t(['log', '--json'], dir).stdout), []);
});

test('log outside a repository fails with an actionable message', () => {
  const dir = tempDir('g1t-norepo-');
  const res = g1t(['log'], dir);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /not inside a git repository/);
});

test('bad input is rejected with exit code 1', () => {
  assert.equal(g1t(['log', '-n', '0'], os.tmpdir()).status, 1);
  assert.equal(g1t(['log', '-n'], os.tmpdir()).status, 1);
  assert.equal(g1t(['log', '--bogus'], os.tmpdir()).status, 1);
  const unknown = g1t(['frobnicate'], os.tmpdir());
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown command: frobnicate/);
});

test('parseLog and formatCommit handle subjects containing separators', () => {
  const raw = 'a'.repeat(40) + '\x1fAda\x1f2026-02-11T10:00:00+00:00\x1ffeat: a | b: c\x1e\n';
  const [commit] = parseLog(raw);
  assert.equal(commit.subject, 'feat: a | b: c');
  assert.equal(formatCommit(commit), 'aaaaaaa 2026-02-11 Ada  feat: a | b: c');
});

test('parseLogArgs defaults and errors', () => {
  assert.equal(parseLogArgs([]).count, 10);
  assert.throws(() => parseLogArgs(['-n', '1.5']), G1tError);
});
