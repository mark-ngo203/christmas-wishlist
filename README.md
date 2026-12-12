# christmas-wishlist

A static Christmas wishlist page built with React + Vite: a snowy old town at night with a glowing street lamp, falling snow, and a zig-zag gallery of wishes.

## Development

```bash
npm install
npm run dev
```

## Editing the wishlist

All items live in `src/data/wishlist.js`. Each item has a `name`, `description`, `category`, and optional `price`, `link`, `image` and `icon`.

The **View item →** link only appears on items that have a `link`.

### Adding item pictures

1. Put the picture in `public/images/`, for example `public/images/sweater.jpg`.
2. Add `image: 'images/sweater.jpg'` to the item. A full `https://` URL also works.

Pictures are cropped to fill a 4:3 frame; add `imageFit: 'contain'` to show the whole picture instead (good for book covers). Items without an `image` show their `icon` emoji in the frame instead.

## Deploying to GitHub Pages

A workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

One-time setup: in the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The site will be served at `https://<username>.github.io/christmas-wishlist/`. If you rename the repository, update `base` in `vite.config.js` to match.
