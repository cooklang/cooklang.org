# Social card

`card.html` is the source for `static/og.png` (1200×630), the og:image / twitter:image for every
page without its own `image:` in front matter (`params.homepage_meta_tags.meta_og_image` in
`config.toml`). It loads Inter and JetBrains Mono from Google Fonts, so give Chrome time:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=8000 --window-size=1200,630 \
  --screenshot=static/og.png "file://$PWD/scripts/og/card.html"
```

Look at the PNG before committing: a render taken before the fonts load falls back to system fonts.
