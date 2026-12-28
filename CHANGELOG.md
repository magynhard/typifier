# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-12-28

### Added

- Optional TypeScript definitions in `src/typifier/typifier.d.ts`:
  - `export = Typifier` declaration with `BuiltinTypeName` and `TypeName` types.
  - Type guards across predicate methods (including `isSet<T>(variable: T): variable is NonNullable<T>`).
  - Package `types` and `exports["."].types` entry points in `package.json`.
  - JSDoc `@example` blocks across all 22 methods (without leaking internal `_version`).
  - Automated declaration tests in `spec/types/` runnable via `yarn typecheck` (TypeScript 7).
- Expanded test suite (116 specs) including isolated browser bundle checks in `spec/dist-bundle-spec.js`.
- Project logo in `doc/_assets/` (`logo.png` and `logo.svg`), centered in `README.md`.

### Changed

- **Breaking:** `Typifier.isBoolean` now checks primitive booleans only (`typeof value === 'boolean'`) instead of also matching boxed `new Boolean(...)` objects.
- Replaced Babel and UglifyJS bundling with programmatic Terser (`ecma: 2018`, `keep_classnames: true`) in `scripts/build.js`, with separate `yarn build` and `yarn build:release` scripts (removed `.babelrc`).
- Migrated test runner from Jasmine to Vitest (`vitest.config.mjs`) and removed the `ruby-nice` dependency.
- Updated `scripts/doc.js` to drop `ruby-nice` and `lucky-case/string` usage (using `LuckyCase` directly) and regenerated `doc/typifier.jsdoc.md`.

### Fixed

- Made `Typifier.isBooleanClass` reachable in `Typifier.getType` so `Typifier.getType(new Boolean(true))` returns `'Boolean'` and `Typifier.is('Boolean', new Boolean(true))` returns `true`.
- Fixed `<a name="String"></a>` copy-paste anchor bug in `scripts/doc.js`.
- Fixed `Typifier.is(...)` examples in `README.md`.
- Updated `Typifier.isBoolean` and `Typifier.getVersion` JSDoc examples.

[0.3.0]: https://github.com/magynhard/typifier/compare/0.2.1...0.3.0
