# KOL Public JS

Cloudflare Pages static project for Bulk Landing Manager public dynamic JavaScript.

Build command:

```text
npm run build
```

Build output directory:

```text
dist
```

Generated landing pages should reference the Cloudflare Pages URL for `/loader.js`. The loader fetches `main.js?t=Date.now()`.
