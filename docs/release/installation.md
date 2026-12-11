# Installation (Draft)

Prerequisites: Node >= 20, bwrap (bundled with Kilo) or system bwrap.

```
npm install
npm run build
npm test
```

Quick start: use mock worker under bwrap; see src/integration/end-to-end.test.ts.

Rollback: remove dist/ and node_modules. No DB migrations yet.
```
