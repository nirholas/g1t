# g1t

g1t is a tiny zero-dependency Node.js CLI that lists the recent commits of a git repository (short hash, date, author, subject) as readable text or JSON.

## Install

Requires `git` on your PATH and Node.js 22.20 or newer, or 24.5 or newer (the `engines` range in `package.json`).

The `log` command is not on the npm registry yet: `npm install g1t` currently installs 0.0.3, which only prints a banner. Install the current code from GitHub:

```bash
npm install -g github:nirholas/g1t
```

Or run from a clone:

```bash
git clone https://github.com/nirholas/g1t.git
cd g1t
node index.js log
```

## Quickstart

Run it inside any git repository:

```bash
g1t log -n 3
```

```text
d1eebd9 2026-12-10 nirholas  docs(security): map this repository's TLS, keys and signatures to the post-quantum standards
c9470af 2026-12-10 nirholas  build(runtime): require Node releases that negotiate post-quantum TLS
909f126 2026-12-08 nirholas  docs(ai): describe g1t log accurately in llms.txt, llms-full.txt, agent guides and plugin metadata so AI tools stop reporting a stub
```

Each line is `<short hash> <date> <author>  <subject>`, newest first.

## Usage

```text
g1t                      print the banner
g1t log [options]        list recent commits of the current repository
g1t --help | -h          show help
g1t --version | -v       show the version

Options for "log":
  -n, --count <number>   how many commits to show (default 10)
  -C <dir>               run in <dir> instead of the current directory
  --json                 print the commits as a JSON array
```

Machine-readable output, one object per commit with `hash`, `short`, `author`, `date` (ISO 8601) and `subject`:

```bash
g1t log -n 1 --json
```

Errors (not a repository, bad `-n` value, unknown command) go to stderr with exit code 1. A repository with no commits prints a hint, or `[]` with `--json`.

## Examples

- [examples/commit-stats.js](examples/commit-stats.js) uses g1t as a library to count commits per author: `node examples/commit-stats.js /path/to/repo 200`
- [docs/examples.md](docs/examples.md) has copy-paste recipes, including piping `--json` into `jq`.

## Development

```bash
npm test    # node:test suite, runs the real CLI against throwaway git repositories
```

## License

All rights reserved, see [LICENSE](LICENSE).

## Documentation

Full documentation site: **https://nirholas.github.io/g1t/**

- [Getting started](docs/getting-started.md) covers install and first run.
- [Examples](docs/examples.md) has copy-paste snippets.

## FAQ

### What does g1t do?

It runs `git log` for you and prints the most recent commits of a repository as one line each (short hash, date, author, subject), or as a JSON array with `--json`. It has no dependencies and no build step.

### How do I install it?

`npm install -g github:nirholas/g1t`, or clone the repository and run `node index.js log`. The npm registry only has 0.0.3, which prints a banner and nothing else.

### Which Node.js version does it need?

`package.json` declares `^22.20.0 || >=24.5.0`. It also needs `git` on your PATH.

### How do I get machine-readable output?

`g1t log --json` prints an array of `{ hash, short, author, date, subject }` objects, with `date` in ISO 8601. Pipe it to `jq`, as shown in [docs/examples.md](docs/examples.md).

### Can it read a repository in another directory?

Yes: `g1t log -C <dir>`. Without `-C` it uses the current directory.

### Does it change my repository?

No. It only runs `git log`. If the directory is not a repository, or `git` is missing, it prints a message to stderr and exits with code 1. A repository with no commits prints a hint, or `[]` with `--json`.

### Can I use it as a library?

Yes, from a clone: `require('./lib.js')` exports `readCommits(dir, limit)`, `parseLog` and `formatCommit`. See [examples/commit-stats.js](examples/commit-stats.js).

### What is the license?

All rights reserved. See [LICENSE](LICENSE).

## More from the same author

- [All repositories by nirholas](https://github.com/nirholas/nirholas#readme)
- [three.ws](https://three.ws): the platform for 3D AI agents with Solana wallets, a skill marketplace and x402 payments

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->
