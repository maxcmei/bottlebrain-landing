# CLAUDE.md

Marketing site for **bottlebrain.io** (BottleBrain — AI sommelier for independent wine shops).
Vite, zero backend. Every page is plain JS and CSS in `src/home`. Pushing to `main` deploys via Vercel.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (run before pushing)
```

## The site (`src/home`)

- First load: nothing shows until the lettering is in, and the opening works out its sizes before it
  waits for any picture. Keep both, or the page visibly changes size as it loads. The opening's
  pictures download first; everything further down waits its turn (`later` in `main.js`).
- `main.js` puts the page together and handles getting around. The homepage and the six feature
  pages (`/#questions`, `/#scanning`, …) are one HTML file. The feature list is `FEATURES` in
  `kit.js`, and every bar and footer is built from it.
- `frame.js` is what every page shares: soft scrolling, the bar and phone menu, getting around, and
  waiting for the lettering.
- **About and Contact** keep their words in `about.html` and `contact.html`; `pages.js` adds the bar,
  footer and Contact's demo form, and `pages.css` has their looks. The About letter is in Max and
  Marco's words: don't polish it or add structure around it, and don't state any family relation to
  Mark.
- Each file in `m/` is one section and exports `css`, `html` and `start(el)`. Anything that
  keeps running must go through `loop`, `listen`, `once` or `onLeave` from `kit.js`, so it stops
  off screen and gets cleaned up when you move to another page.
- **The bar never moves, hides or changes shape.** Clear at the very top, frosted after that.
  The frosted layer is 2.4× the bar's height and masked back to size on purpose: Chrome only
  blurs what is directly behind it, so a bar-sized one flashes as bright things cross its edge.
- **Don't hold the page still.** Only the stacked emails stick, and they keep moving with the scroll.
  Everything else plays on its own clock while the page scrolls freely.
- **Time to read.** A line that changes by itself stays up at least two seconds, longer when there is
  more to read: `read(text)` in `kit.js`. Use fewer lines before slowing an animation down.
- "Watch one bottle" plays through once by itself. Clicking a step goes there and stays there.
- `--dock` is the bar's height. Anything sticky starts below it.
- `ask.js` is the demo form on the homepage and on Contact. It holds the live EmailJS account,
  template and field names. Preserve them exactly.
- The wines, names, prices and counts are examples (`data.js`), and the footer says so.
- The old React site (`src/components`, `src/pages`, `App.jsx`, the `*main.jsx` files, `index.css`)
  is no longer loaded by anything.

## Worth knowing

- **No testimonial on the site.** The old React `Testimonial.jsx` has an invented quote attributed to
  Mark: never bring it back. A real quote needs Mark's approval first.
- **SEO**: canonical is `https://www.bottlebrain.io/`; JSON-LD (Organization/WebSite/
  SoftwareApplication) in index.html; robots.txt + sitemap.xml in public/. Update a page's `lastmod`
  in the sitemap when its content changes.
- What the product can do today, and what is switched on: `docs/STATE.md` in decantdv1. Check it before
  adding a claim.

## Working agreements

- Never change page copy to solve a styling problem — fix the styling, or ask first.
- Verify visually (screenshots at 1440 and 390) before pushing.
- Commit as `maxcmei <maxcmeissner@gmail.com>` or Vercel won't deploy.
