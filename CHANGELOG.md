# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [2.0.1] - 2026-12-31

- `package.json` declares its keywords: `aurelia`, `aurelia2`, `captcha`, `proof-of-work`, `form`, `blackcube`.
- `@blackcube/lockbot` is required in `^1.0`.

## [2.0.0] - 2026-12-22

- The major version follows the Blackcube 2.0.0 packages. The API does not change.

## [1.0.0] - 2026-12-20

Initial release.

- `lockbot-security` attribute on a `<form>`: fills `[data-lockbot=solution]` with the solution of a proof of work
  challenge and keeps `[data-lockbot=submit]` disabled until it is ready; a solution is used once, replaced after each
  submit and before the end of its validity.
- `LockbotConfiguration`, with `customize()`: the challenge URL, `maxSecretNumber`, the validity, the workers.
- `ILockbotService`: the service of `@blackcube/lockbot` from the container.
- Documentation: `docs/` for developers, `llm-doc/` for LLMs, shipped in the package.
