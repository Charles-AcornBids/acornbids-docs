# AcornBids Help Center

This is the standalone Docusaurus site for AcornBids user documentation.

The intended production URL is `https://docs.acornbids.com`. Keep this project deployable separately from the main AcornBids app, backend, workers, and infrastructure.

## Installation

```bash
npm install
```

## Local Development

```bash
npm start
```

This starts a local development server. Most content changes are reflected live without restarting the server.

## Build

```bash
npm run build
```

This generates static content into the `build` directory.

## Deployment

See `DEPLOYMENT.md`. The recommended setup is a separate GitHub repository deployed with GitHub Pages and GitHub Actions:

- Build command: `npm run build`
- Build output directory: `build`
- Custom domain: `docs.acornbids.com`

## Maintaining guides

- Edit the articles in `docs/`. Keep existing IDs stable so links from the app and customer emails continue to work.
- Register a new article in `src/library.ts` with the same ID as its filename. The directory, navigation and local search use that list. Search reads the title, description and article text at build time.
- Capture the current interface with fictional workspace data. Store screenshots in `static/img/walkthrough/` and use `Picture` from `src/components/Picture.tsx` with a descriptive caption. Keep control names and the next action in the article text.
- Run `npm run typecheck` and `npm run build`, then check the new article on a phone and desktop with `npm run serve`. Confirm its screenshots open at full size and that common search terms find the guide.
