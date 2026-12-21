# Urtext website

The site for [Urtext](https://github.com/colinvkim/Urtext), at [geturtext.com](https://geturtext.com). Built with Astro.

```sh
pnpm install
pnpm dev      # localhost:4321
pnpm check    # types
pnpm build    # static site in dist/
```

- `src/site.ts` has the download and GitHub links.
- `src/data/sample.json` and the screenshots in `src/assets` come from the app, run on an invented message history. Nothing on the site is from a real conversation.
- Screenshots are of a 1120 × 760 point window on a macOS wallpaper, 2464 × 1744 pixels in all, one each for light and dark.

The app looks for updates at `https://geturtext.com/appcast.xml`, so releases need to publish that file here, in `public/`.
