# g1t

<!-- three.ws:badges -->
[![GitHub stars](https://img.shields.io/github/stars/nirholas/g1t?style=flat&logo=github)](https://github.com/nirholas/g1t/stargazers) [![Last commit](https://img.shields.io/github/last-commit/nirholas/g1t?style=flat)](https://github.com/nirholas/g1t/commits) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat)](https://github.com/nirholas/g1t/pulls) [![AI agent friendly](https://img.shields.io/badge/AI%20agents-AGENTS.md%20%2B%20llms.txt-6d5dfc?style=flat)](https://github.com/nirholas/g1t/blob/HEAD/AGENTS.md)
<!-- /three.ws:badges -->


g1t is a tiny zero-dependency Node.js CLI that lists the recent commits of a git repository (short hash, date, author, subject) as readable text or JSON.

## Install

Requires Node.js 18 or newer and `git` on your PATH.

```bash
npm install -g g1t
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
f279ea0 2026-11-10 nich  docs(readme): add the nirholas attribution footer
...
```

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

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/g1t&type=Date)](https://www.star-history.com/#nirholas/g1t&Date)

<!-- three.ws:growth -->
## Support the project

If g1t saves you time, **[star it on GitHub](https://github.com/nirholas/g1t)**. Stars are how other developers and AI agents find the repositories worth trusting, and they cost you one click.

Know someone who would use it? [Post on X](https://twitter.com/intent/tweet?text=g1t%3A%20Minimal%20command-line%20tool%20for%20recording%20your%20git%20commits%2C%20installed%20as%20the%20g1t%20command&url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fg1t) · [Share on Bluesky](https://bsky.app/intent/compose?text=g1t%3A%20Minimal%20command-line%20tool%20for%20recording%20your%20git%20commits%2C%20installed%20as%20the%20g1t%20command%20https%3A%2F%2Fgithub.com%2Fnirholas%2Fg1t) · [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fg1t) · [Submit to Hacker News](https://news.ycombinator.com/submitlink?u=https%3A%2F%2Fgithub.com%2Fnirholas%2Fg1t&t=g1t%3A%20Minimal%20command-line%20tool%20for%20recording%20your%20git%20commits%2C%20installed%20as%20the%20g1t%20command) · [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fg1t&title=g1t%3A%20Minimal%20command-line%20tool%20for%20recording%20your%20git%20commits%2C%20installed%20as%20the%20g1t%20command)

## Built for AI agents too

Coding agents and LLM tooling can read this repo directly: [AGENTS.md](./AGENTS.md), [llms.txt](./llms.txt), [llms-full.txt](./llms-full.txt). Point an agent at `https://github.com/nirholas/g1t` and it has the context it needs.

## More from the same author

- [All repositories by nirholas](https://github.com/nirholas/nirholas#readme): the full catalog, grouped by topic
- [three.ws](https://three.ws): the platform for 3D AI agents with Solana wallets, a skill marketplace and x402 payments
- Questions or ideas: [open an issue](https://github.com/nirholas/g1t/issues) or [start a discussion](https://github.com/nirholas/g1t/discussions)

## Contributors

[![Contributors](https://contrib.rocks/image?repo=nirholas/g1t)](https://github.com/nirholas/g1t/graphs/contributors)

<!-- /three.ws:growth -->

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->
