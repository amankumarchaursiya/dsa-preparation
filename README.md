# DSA Notes

Pure static Markdown notes viewer. Works identically locally, on **GitHub Pages**, and on **Cloudflare Pages** (zero backend required).

## Local preview

```bash
npm start
```

Open `http://localhost:3000`. It builds `notes/index.json`, watches `notes/` for changes, and serves the static site.
- Phone preview on same WiFi: `npm run lan`
- Using VS Code Live Server? Run `npm run watch` in a terminal so `notes/index.json` updates automatically.

## Writing notes

- Add folders or `.md` files inside `notes/` (use `notes/_template/problem-template.md` as a starter).
- Folder name = sidebar section, first `# Heading` = note title.
- Number prefixes like `01-`, `02-` control ordering and are hidden in the sidebar.
- Files/folders starting with `_` or `.` (like `_template`) are hidden.

## Deploy

### GitHub Pages
1. Push to `main`.
2. In repo **Settings > Pages > Source**, select **GitHub Actions**.
3. [.github/workflows/pages.yml](.github/workflows/pages.yml) runs `node build.js` and deploys automatically.

### Cloudflare Pages
Connect your repo in Cloudflare Pages with:
- **Build command:** `npm run build` (or `node build.js`)
- **Build output directory:** `.`

*(If you run `npm run build` before committing `notes/index.json`, it also works with no build command at all.)*
