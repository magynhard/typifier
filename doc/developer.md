# Developer documentation
This documentation is not for using but for developing this library.

## Setup
Install dependencies with Yarn v1:
```bash
yarn install
```

## Scripts
- `yarn test` — Run all Vitest specs once (`spec/**/*-spec.js`).
- `yarn test:watch` — Run Vitest in watch mode.
- `yarn test spec/typifier-spec.js` — Run a single spec file.
- `yarn typecheck` — Validate the TypeScript definitions (`src/typifier/typifier.d.ts`) with `tsc`.
- `yarn build` — Bundle and minify `dist/` with Terser without bumping the version.
- `yarn build:release` — Increment the patch version in `package.json` and `Typifier._version`, then rebuild `dist/`.
- `yarn doc` — Regenerate Markdown API documentation in `doc/typifier.jsdoc.md`.
