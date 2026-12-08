'use strict';

const { execFileSync } = require('node:child_process');

const FIELD = '\x1f';
const RECORD = '\x1e';
const FORMAT = ['%H', '%an', '%aI', '%s'].join(FIELD) + RECORD;

class G1tError extends Error {}

function git(args, cwd) {
  try {
    return execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new G1tError('git was not found on PATH. Install git and try again.');
    }
    const stderr = String(err.stderr || '').trim();
    if (/not a git repository/i.test(stderr)) {
      throw new G1tError(`${cwd} is not inside a git repository. Run g1t from a repo, or pass -C <dir>.`);
    }
    if (/does not have any commits yet/i.test(stderr)) {
      return '';
    }
    throw new G1tError(stderr || err.message);
  }
}

function parseLog(raw) {
  return raw
    .split(RECORD)
    .map((rec) => rec.replace(/^\n/, ''))
    .filter((rec) => rec.length > 0)
    .map((rec) => {
      const [hash, author, date, subject] = rec.split(FIELD);
      return { hash, short: hash.slice(0, 7), author, date, subject };
    });
}

function readCommits(cwd, limit) {
  const raw = git(['log', `--max-count=${limit}`, `--format=${FORMAT}`], cwd);
  return parseLog(raw);
}

function formatCommit(commit) {
  return `${commit.short} ${commit.date.slice(0, 10)} ${commit.author}  ${commit.subject}`;
}

const HELP = `g1t - record your commits

Usage:
  g1t                      print the banner
  g1t log [options]        list recent commits of the current repository
  g1t --help | -h          show this help
  g1t --version | -v       show the version

Options for "log":
  -n, --count <number>     how many commits to show (default 10)
  -C <dir>                 run in <dir> instead of the current directory
  --json                   print the commits as a JSON array
`;

function parseLogArgs(args) {
  const opts = { count: 10, dir: process.cwd(), json: false };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--json') {
      opts.json = true;
    } else if (arg === '-n' || arg === '--count') {
      const value = args[i + 1];
      if (!/^[1-9][0-9]*$/.test(value || '')) {
        throw new G1tError(`${arg} needs a positive whole number, got "${value === undefined ? '' : value}".`);
      }
      opts.count = Number(value);
      i += 1;
    } else if (arg === '-C') {
      if (args[i + 1] === undefined) {
        throw new G1tError('-C needs a directory.');
      }
      opts.dir = args[i + 1];
      i += 1;
    } else {
      throw new G1tError(`Unknown option for "log": ${arg}. Run g1t --help.`);
    }
  }
  return opts;
}

function run(argv, out, version) {
  const [command, ...rest] = argv;
  if (command === undefined) {
    out('g1t \u{1F3A8}');
    return 0;
  }
  if (command === '--help' || command === '-h') {
    out(HELP.trimEnd());
    return 0;
  }
  if (command === '--version' || command === '-v') {
    out(version);
    return 0;
  }
  if (command === 'log') {
    const opts = parseLogArgs(rest);
    const commits = readCommits(opts.dir, opts.count);
    if (opts.json) {
      out(JSON.stringify(commits, null, 2));
    } else if (commits.length === 0) {
      out('No commits yet. Make one with: git commit -m "first commit"');
    } else {
      commits.forEach((commit) => out(formatCommit(commit)));
    }
    return 0;
  }
  throw new G1tError(`Unknown command: ${command}. Run g1t --help.`);
}

module.exports = { G1tError, parseLog, readCommits, formatCommit, parseLogArgs, run, HELP };
