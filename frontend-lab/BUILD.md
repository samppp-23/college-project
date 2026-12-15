# Build Analysis

## Before / After

| Metric           |                          Before |                                  After |
| ---------------- | ------------------------------: | -------------------------------------: |
| JavaScript files |                               1 |                                     12 |
| Total JS         |                       305.62 kB |                              310.28 kB |
| Total gzip JS    |                        95.99 kB |                              101.29 kB |
| Largest chunk    | `index-BtO3YXT-.js` — 305.62 kB | `react-vendor-BqoaRaaM.js` — 218.27 kB |

The baseline build transformed 95 modules. The final build transformed 96 modules and emitted route chunks, vendor chunks, and source maps.

## Chunk Map

| Chunk                          | Purpose                                                        |
| ------------------------------ | -------------------------------------------------------------- |
| `index-B6A2pMh4.js`            | Application shell, layout, navigation, and shared runtime code |
| `react-vendor-BqoaRaaM.js`     | React, React DOM, and React Router                             |
| `query-DwYSFEAL.js`            | TanStack React Query and query-core packages                   |
| `useUsers-Qt3TTweD.js`         | Shared users hooks/API code                                    |
| `Home-CG1yEmpU.js`             | `/` home route                                                 |
| `Users-D3JZMH-f.js`            | `/users` route                                                 |
| `UserDetail-CKQXijGp.js`       | `/users/:id` route                                             |
| `Login-PD_ZL5ky.js`            | `/login` route                                                 |
| `NotFound-NKOqgQ5Z.js`         | `*` not-found route                                            |
| `Card-IF00A6Bj.js`             | Shared card module extracted as a common chunk                 |
| `modern-C2uIzL44.js`           | Small TanStack modern-entry chunk                              |
| `rolldown-runtime-Dl_DZoUm.js` | Bundler runtime helpers                                        |

Route modules are loaded by `React.lazy()` and `Suspense` in `src/App.jsx`. The Users link also prefetches its route module on hover/focus.

## Treemap

![Bundle treemap](screenshots/treemap.png)

![Users route lazy navigation](screenshots/users-lazy-navigation.png)

Open `dist/stats.html` for the interactive treemap.

## Top 3 Offenders

| Module/chunk               | Approximate size | Proposed action                                                                                                                                           |
| -------------------------- | ---------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `react-vendor-BqoaRaaM.js` |        218.27 kB | Accept: framework runtime is stable and is isolated for long-term caching. Avoid adding application code to this chunk.                                   |
| `index-B6A2pMh4.js`        |         52.63 kB | Review shared application imports; move genuinely reusable/heavy feature code behind more route boundaries or dynamic imports.                            |
| `query-DwYSFEAL.js`        |         28.64 kB | Accept for now: data-fetching code is shared infrastructure. Consider lazy-loading it only if React Query is removed from the initial route architecture. |

## Rolldown / Vite 8 Note

Vite 8 uses Rolldown. This project uses `build.rolldownOptions.output.codeSplitting.groups` instead of deprecated/object-style `manualChunks`. The assignment's `manualChunks` concept is represented by named groups for React and TanStack Query.

## Webpack Mapping (Conceptual)

```js
// webpack.config.js — explanation only
module.exports = {
  entry: "./src/main.jsx",
  output: {
    filename: "[name].[contenthash].js",
    clean: true,
  },
  optimization: {
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        reactVendor: {
          test: /[\\/]node_modules[\\/]react(-dom)?|react-router-dom[\\/]/,
          name: "react-vendor",
          chunks: "all",
        },
        query: {
          test: /[\\/]node_modules[\\/]@tanstack[\\/]/,
          name: "query",
          chunks: "all",
        },
      },
    },
  },
};
```

## Cache Note

Vite adds content hashes to emitted filenames. When application code changes, only its chunk gets a new hash. Deployment systems can therefore use `Cache-Control: immutable` for hashed assets, while keeping `index.html` revalidated. This connects to Topic 1.6's caching and performance work.

## Short Answers

- **Why does Vite dev start faster than Webpack?** Vite serves source modules directly through native browser ESM and only transforms requested modules with on-demand dependency processing. Traditional Webpack commonly builds the complete dependency graph before serving, although it can provide more mature enterprise tooling.
- **What does tree-shaking need from code?** ECMAScript modules (`import`/`export`) and static analysis of unused exports. Dynamic/effectful code or runtime mutation can prevent reliable removal.
- **Why do vendor chunks help caching?** React/framework code changes less often than application code. A separately hashed vendor chunk remains in the browser cache while route/application chunks change independently.
