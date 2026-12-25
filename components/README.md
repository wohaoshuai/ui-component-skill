# Adding a component

Each component lives in `components/<id>/` with:

- `meta.json` — `id`, `name`, `category`, `tagline`, `description`, `tags`, `tokens`, `source`, `notes`
- `preview.html` — self-contained demo markup
- `preview.css` — self-contained demo styles (uses tokens from `tokens.css`)

Run `node build-catalog.mjs` to rebuild `catalog.json`, then sync it into Magic Hand's UILab.
Use `data-theme="dark"` in preview CSS to support the night palette. Previews run inside a
sandboxed iframe; avoid external network requests and keep HTML/CSS self-contained.
