# g1t Development Guidelines

> A zero-dependency Node.js CLI that lists recent git commits as text or JSON.

## Project Overview

g1t is a Node.js CLI with no dependencies that lists recent git commits as text or JSON.
`index.js` is the `g1t` bin entry, `lib.js` holds the logic (`readCommits`, `parseLog`,
`formatCommit`, `run`). There is no build step. Verify a change with `npm test` (a
`node:test` suite that runs the real CLI against temporary git repositories) and
`node index.js log -n 3`. Node.js `^22.20.0 || >=24.5.0` and `git` are required (see `engines`).

### Terminal Management

- **Always use background terminals** (`isBackground: true`) for every command so a terminal ID is returned
- **Always kill the terminal** after the command completes, whether it succeeds or fails, never leave terminals open
- Do not reuse foreground shell sessions, stale sessions block future terminal operations in Codespaces
- In GitHub Codespaces, agent-spawned terminals may be hidden, they still work. Do not assume a terminal is broken if you cannot see it
- If a terminal appears unresponsive, kill it and create a new one rather than retrying in the same terminal

## Contributing

- Follow the existing code style
- Test changes before submitting PRs
- Update documentation when adding features
- See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines
