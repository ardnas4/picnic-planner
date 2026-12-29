# Picnic Planner

A picnic planning app built with React and Vite.

## Run locally

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

## GitHub Pages deployment

Pushing to `main` runs the GitHub Actions deployment workflow. The app is
published at <https://ardnas4.github.io/picnic-planner/>.

The workflow builds the app with its repository base path and adds an SPA
fallback page so client-side routes continue to work when opened directly or
refreshed.
