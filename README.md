# shinshogi.app

The website for [ShinShogi](https://apps.apple.com/app/id6783212236), a shogi (Japanese chess) app for iPhone and
iPad. Plain HTML, CSS and a little JavaScript, served by GitHub Pages.

**Pushing to `main` publishes the site.** There's nothing to build.

| File | What it is |
|---|---|
| `index.html` | Home page |
| `support/index.html` | Support and the privacy policy. The App Store listing links to `/support/` and `/support/#privacy`, so keep both working |
| `404.html` | Shown for missing pages |
| `style.css` | Styles for every page, with a set of colors for each board |
| `script.js` | Gallery arrows, and closing the menu. The pages work without it |
| `tools/` | Draws the image shown when a link is shared |

To preview: `python3 -m http.server 8765`, then open <http://localhost:8765>.

## Pictures

The boards, screens, Pro artwork and icons in `assets/` are made from the app by `Scripts/site-images.sh` in the app's
repository. The brush font is trimmed by `BrushFont/trim.py` there, to just the characters used here.

## Credits

- **Pieces and boards:** made from the Shogi Pieces (将棋駒) pack by **AlisAlia**. The pack's licence doesn't allow it to be
  resold or claimed as someone else's, so only finished pictures are here, never the pieces themselves.
- **Brush lettering:** Yuji Boku by Kinuta Font Factory, under the
  [SIL Open Font License](assets/fonts/YujiBoku-OFL.txt).
- **App Store badge:** Apple's own artwork, used under its
  [marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/).
