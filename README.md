# WrappMoji

[![CI](https://github.com/arlanviray/wrappmoji/actions/workflows/ci.yml/badge.svg)](https://github.com/arlanviray/wrappmoji/actions/workflows/ci.yml)

A Christmas campaign for Splash Worldwide: design your own emoji wrapping paper, then print it or share it.

Demo: [html5game-wrappmoji.creativewiz.uk](https://html5game-wrappmoji.creativewiz.uk/)

## How it works

- Pick up to 10 emoji from nine categories, including a set of Splash-branded Christmas emoji.
- The page fills a wrapping-paper pattern with 3,000 randomly sized and rotated copies.
- Each design is saved in the page's link, so it can be reopened, printed or shared on Facebook, X (Twitter) or Pinterest without a database.

## Files

- `index.php`: the page. PHP only fills in the site's own URL and title for the share tags.
- `js/app.src.js`: the app (jQuery and GSAP). **Edit this file**, then run `npm run build`.
- `js/app.js`: the minified build of `app.src.js`, loaded by the page.
- `js/*.min.js`, `base64.js`, `htmlentities.js`: third-party helpers.
- `css/`, `fonts/`, `images/`: styles, web fonts and the emoji images.

## Develop

```bash
npm install
npm run build          # minify js/app.src.js into js/app.js
npm run lint           # ESLint on js/app.src.js
npm run format         # Prettier on the JavaScript and CSS
```

The page needs PHP to run. Upload the folder, without `node_modules`, to any PHP host.

Built in 2021 with HTML5, CSS, jQuery, GSAP and PHP.
