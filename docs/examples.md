# g1t examples

Every recipe below runs against a real git repository. Run them from inside one, or add `-C <dir>`.

## List the last commits

```bash
g1t log -n 5
```

## Inspect another repository

```bash
g1t log -C ~/code/some-project -n 3
```

## Emit JSON and filter it

```bash
g1t log -n 20 --json | jq -r '.[] | select(.author == "nich") | .subject'
```

## Use g1t as a library

[examples/commit-stats.js](../examples/commit-stats.js) imports `readCommits` and prints commits per author:

```bash
node examples/commit-stats.js . 200
```

```js
const { readCommits } = require('g1t/lib.js');
const commits = readCommits(process.cwd(), 10); // [{ hash, short, author, date, subject }, ...]
```

## Handle errors in scripts

```bash
g1t log -C /tmp || echo "not a repository"   # prints a message on stderr, exits 1
```
