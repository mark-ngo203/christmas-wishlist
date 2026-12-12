# christmas-wishlist

A static Christmas wishlist page built with React + Vite, with a dark night-sky background and falling snow.

## Development

```bash
npm install
npm run dev
```

## Editing the wishlist

All items live in `src/data/wishlist.js`. Each item has a `name`, `description`, `category`, `priority` (`high`, `medium`, `low`), and optional `price` and `link`.

## Deploying to GitHub Pages

A workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

One-time setup: in the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The site will be served at `https://<username>.github.io/christmas-wishlist/`. If you rename the repository, update `base` in `vite.config.js` to match.
