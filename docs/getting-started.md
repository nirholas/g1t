# Getting started with g1t

g1t is a tiny zero-dependency CLI that lists the recent commits of a git repository as text or JSON.

## Install

Requires `git` on your PATH and Node.js 22.20 or newer, or 24.5 or newer (the `engines` range in `package.json`).

The npm registry still serves 0.0.3, which only prints a banner. Install the current code from GitHub:

```bash
npm install -g github:nirholas/g1t
```

## First run

```bash
cd path/to/any/git/repository
g1t log -n 5
```

Each line is `<short hash> <date> <author>  <subject>`, newest first.

## Verify a clone

```bash
git clone https://github.com/nirholas/g1t.git
cd g1t
npm test
node index.js log -n 3
```

## Next steps

- [Examples](./examples.md) shows runnable recipes.
- The [README](https://github.com/nirholas/g1t#readme) is the complete reference.
- Found a problem? [Open an issue](https://github.com/nirholas/g1t/issues).
