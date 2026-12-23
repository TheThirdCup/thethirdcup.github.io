# The Third Cup — Official Website

The official website for the [The Third Cup](https://github.com/TheThirdCup) community, hosted with GitHub Pages at **https://thethirdcup.github.io**.

## About

A small static website with English and Simplified Chinese home and community event pages. Plain HTML, CSS and JavaScript power the site; a dependency-free Node script generates the localized HTML. There is no backend or external service that requires an API key.

## Project structure

```
.
├── templates/          # Shared home, events and Zodiac HTML templates
├── locales/            # One message dictionary per language
├── index.html          # Generated English homepage
├── events/             # Generated English HTML and shared Zodiac code and assets
├── zh/                 # Generated Simplified Chinese HTML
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

Edit the templates and language dictionaries, not the generated HTML. Run `node scripts/build-locales.mjs` to regenerate all six pages and their asset version references. CI checks generated files, message keys, placeholder parity and the zodiac tests. For a new language, add its dictionary and its URL prefix in `scripts/build-locales.mjs`; keep shared feature logic in the same scripts. The English URLs remain unchanged. The Chinese equivalents are `/zh/`, `/zh/events/`, and `/zh/events/zodiac/`.

## Local preview

Serve the folder locally to preview both the homepage and the events (the zodiac page uses browser modules):

```bash
node scripts/build-locales.mjs
python3 -m http.server 8000
# then visit http://localhost:8000
```

The Lunar New Year activity is at `/events/zodiac/` and `/zh/events/zodiac/`. Its 1901–2027 Gregorian cutoffs use the [Hong Kong Observatory conversion tables](https://www.hko.gov.hk/en/gts/time/calendar/conversion.htm). Switching language in the activity keeps the form and the bilingual postcard in the same tab; birth dates and nicknames are neither stored nor put in the URL. Image copying requires browser clipboard support in a secure context (HTTPS or localhost). Run `node --test scripts/zodiac.test.mjs` for calendar and artwork coverage checks.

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
