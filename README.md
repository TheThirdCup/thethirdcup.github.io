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
│   └── main.js         # Small progressive enhancements (safe to disable)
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

Pages is configured under the repository's **Settings → Pages**, with **Source: GitHub Actions**. No custom domain is configured and DNS is untouched.

## Notes

- The site is intentionally dependency-free and easy to maintain.
- Story submission mechanics are still being shaped; the site links to DEV and GitHub Discussions rather than claiming a submission system exists.
- Future ideas (Story Seeds, more open-source projects, AI experiments, and a possible Support Us page) are not presented as live features.

## License

Community project of The Third Cup.
