# runetes.github.io

runetes.dev: the Runetes website, served from GitHub Pages.

A static page with no build step: `index.html`, `assets/style.css`, self-hosted
fonts under `assets/fonts/` (SIL OFL) and the rune logo `assets/rune.svg`.
`assets/og.png` is the social preview.

The project list and the maturity level definitions are in `index.html`. When a
project is added, released or retired, update its entry, its level (the one
whose published expectations it can meet) and the "Status as of" date.

The header's project selector is `assets/projects.js`, loaded by this page and
by every `<project>.runetes.dev` site: add or rename a project there as well.

`scripts/verify` checks offline that the page and the selector list the same
projects, that each has a maturity level and that local links resolve.

Preview locally:

```
python3 -m http.server 8123
```

Pushes to `main` deploy through `.github/workflows/pages.yml`. In the GitHub
repository settings, Pages must use "GitHub Actions" as its source and
`runetes.dev` as its custom domain; DNS points the apex at GitHub Pages.
