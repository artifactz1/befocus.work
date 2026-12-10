# 261210-fi: Favicon, tab title, and timer clear of the deck card

Found while verifying the production tasks/log fix on www.befocus.work (guest path).

- Favicon: every page logged `GET /favicon.ico 404`; the app had no favicon or icon file. Added `apps/next/src/app/favicon.ico` (16/32/48, ring + dot mark on #101010). `/favicon.ico` is already excluded from the auth middleware matcher; an `icon.svg` would not be (signed-out users got a 307 to `/guest`), so ICO only.
- Tab title: the root layout set no metadata, so the tab showed the URL. Added `metadata.title = 'Be Focus'`.
- Deck overlap: with Tasks or Records open on desktop the stage only scaled to 0.8 around the viewport centre, so the 400px card clipped the leading digit. The stage now shifts right by half the card's footprint (212px) and scales to 0.68 (1024-1279px) or 0.8 (>= 1280px); digits clear the card by >= 29px at 1024-1920px for every density.
- Footer overflow (found during the same check): fixed `lg:w-24` / `xl:w-32` footer buttons overflowed the viewport at 1024px (+35px) and 1280-1400px (+112px at 1280), pushing Sign In off screen. Widths are now `min(6rem|8rem, 8.6vw)`; no overflow at 1024-1600px for every density.
- Regression check: `apps/next/scripts/smoke.sh` also requires `/favicon.ico` 200 (fails with 404 without the file). Verified against `bun run preview` (OpenNext Worker): `/guest`, `/sign-in`, `/favicon.ico` all 200.
