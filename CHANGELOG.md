# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - 2026-12-08

### Added

- `g1t log [-n N] [-C dir] [--json]` lists recent commits (short hash, date, author, subject) as text or JSON.
- `--help` and `--version`.
- `lib.js` exports `readCommits`, `parseLog` and `formatCommit` for library use, with `examples/commit-stats.js`.
- `npm test`: a `node:test` suite that runs the CLI against real temporary git repositories.

### Changed

- Minimum Node.js version is now 18 (the test runner requires it).
- Errors print `g1t: <message>` on stderr and exit with code 1.

## [0.0.1] - 2026-02-11

### Added

- Initial release: the `g1t` bin, which prints a banner and reserves the command name.
