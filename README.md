# The Third Cup — Official Website

The official website for the [The Third Cup](https://github.com/TheThirdCup) community, hosted with GitHub Pages at **https://thethirdcup.github.io**.

## About

A small, static, single-page website. It is built with plain HTML, CSS, and JavaScript — no frameworks, no build step, no backend, and no external services that require API keys.

## Project structure

```
.
├── index.html          # Single-page site: hero, about, stories, projects, community, contribute
├── css/
│   └── style.css       # All styles, including responsive layout and the color palette
├── js/
│   ├── main.js         # Live DEV article refresh and homepage interactions
│   ├── catalog.js      # Bundled first-paint/offline snapshot, not the live source
│   └── stories.js      # Hand-curated picks and editorial details
├── assets/
│   ├── logo.jpg             # Official logo, hero visual
│   ├── favicon.png          # Browser favicon
│   └── apple-touch-icon.png # iOS home-screen icon
└── README.md
```

Content is organized by section in `index.html`, making it straightforward to split into separate pages later or add new sections.

## Local preview

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Deployment uses GitHub Pages with the built-in **GitHub Actions** workflow, over HTTPS, with no custom domain.

1. Push changes to the `main` branch.
2. GitHub Pages builds and publishes the site automatically from the root of `main`.
3. The site is served at https://thethirdcup.github.io.

Pages is configured to publish the root of `main`. No custom domain is configured.

## Notes

- The site is intentionally dependency-free and easy to maintain.
- Publish an article to the [DEV organization](https://dev.to/thethirdcup) to add it to the live index; no website edit is needed. The browser fetches the public organization API on load and refreshes about every five minutes while visible. It keeps the last complete result (or the bundled snapshot if the first request fails). The page indicates which source it is showing.
- Edit `js/stories.js` only for intentional picks, excerpts and local artwork. Update `js/catalog.js` only when refreshing the offline snapshot; it is not a publishing step for individual articles.
- [Story Seeds](https://github.com/orgs/TheThirdCup/discussions/categories/story-seeds) is live on GitHub Discussions. Public sharing is not blanket permission to adapt, quote or publish someone's story.

## License

Community project of The Third Cup.
