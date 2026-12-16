# portfolio

Raul Jimenez's personal portfolio of projects and a short bio.

Live site: not yet published (no deployment URL is configured for this repo; add it here once the site is deployed).

## Status

The app is currently a scaffold: `src/App.tsx` renders an empty page and the content has not been built yet.

## Stack

- [React 18](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/) for dev server and builds

## Development

Requires Node.js 20.19+ (or 22.12+).

```sh
npm install
npm run dev        # dev server at http://localhost:3000
npm run typecheck  # tsc --noEmit
npm test           # run unit tests
npm run build      # type-check, then production build into build/
npm run preview    # serve the production build locally
```
