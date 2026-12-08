'use strict';

// Runnable example: use g1t as a library to count commits per author.
//   node examples/commit-stats.js [path-to-repo] [max-commits]
const { readCommits } = require('../lib.js');

const dir = process.argv[2] || process.cwd();
const limit = Number(process.argv[3] || 100);

const perAuthor = new Map();
for (const commit of readCommits(dir, limit)) {
  perAuthor.set(commit.author, (perAuthor.get(commit.author) || 0) + 1);
}

const rows = [...perAuthor.entries()].sort((a, b) => b[1] - a[1]);
if (rows.length === 0) {
  console.log('No commits found.');
}
for (const [author, count] of rows) {
  console.log(`${String(count).padStart(5)}  ${author}`);
}
