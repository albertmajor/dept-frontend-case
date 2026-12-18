# Movie database: frontend case

A movie detail page added to a company's starter app, linked from the home page. All the work is in `web/`.

## Run it

Needs Node 22+ and pnpm. No .NET or TMDB account.

```bash
cd web
cp .env.example .env.local
pnpm install
pnpm dev
```

Open http://localhost:3000. Checks: `pnpm lint && pnpm typecheck && pnpm test`.

## What I prioritised

1. **The required parts.** API routes for the movie list and single movies, the detail page from the Figma design, the trailer pop-up, expandable sections and a not-found page.
2. **Working for everyone.** Real buttons, links and headings, keyboard support, and no motion for people who ask their system to reduce it.
3. **Missing data.** Anything that is `null` or empty is left out instead of showing a blank row. A movie with no videos has no "Play trailer" button.

### Decisions

- **Native `<dialog>` for the pop-up.** It makes the page behind it inert, closes on Esc. Focus goes back to the button that opened it; I do that myself because Safari doesn't focus a button on click. Removing the video on close stops playback.
- **Native `<details>` for Cast, Crew and Details.** Keyboard and screen reader behaviour without any JavaScript. Several can be open at once.
- **Server components by default.** Only the parts that react to the visitor (pop-up, search, My list, card previews) run in the browser.
- **A true 404 and a loading skeleton.** A streaming page has already answered `200`, so `proxy.ts` turns unknown ids away before that.
- **Tablet layout** (not in the design): poster beside the text, two columns of videos, and a smaller title so long names don't break over many lines.

### Where it differs from the design

- The back link says "Back to movies" rather than "Back to search results".
- Long taglines wrap on mobile. In the design they run to the edge of the screen.
- The trailer pop-up has a "Watch on YouTube" link, in case the player is blocked or fails.
- Posters keep their 2:3 shape on mobile, so they are shorter than drawn.
- The header title is smaller on the movie page than on the home page. I followed the design, but I would raise this with the designer.

### Optional parts from the brief

- Loading placeholders with a shimmer, and an error page with "Try again" (requests give up after 8 seconds)
- Small animations: content fading in, cards growing on hover, the pop-up and sections opening

### Added beyond the brief

The required parts came together quickly, so I used the extra time on things that make it nicer to browse:

- Search by title, filtering as you type
- My list, saved in the browser
- More like this, based on shared genres
- A muted trailer preview when the mouse rests on a card
- Real posters and backdrops (see below)

### About the artwork

The app shows real posters and backdrops by default. These are studio images from Wikipedia, TMDB and YouTube, used only for this demo. Your data is unchanged and the API returns it as provided. To see the placeholders, open the browser console and run `realArtwork(false)`. The hover trailer can be turned off the same way with `trailerPreview(false)`.

### What I skipped or know is imperfect

- The trailer preview is mouse only, and YouTube briefly shows its own pause button on it. It can also log blocked tracking requests if an ad blocker is on.
- Paddington 2 has a cropped poster and a placeholder backdrop.
- There are no automated end-to-end tests.

## Accessibility

- Semantic HTML: headings in order, movie grids as lists, `<dl>` for crew and details, one `<main>` per page.
- The pop-up and sections work with a keyboard, with visible focus, and focus returns when the pop-up closes.
- Every page has its own title; search results and loading states are announced.
- Animations and card previews respect the reduced motion setting.
- Checked at 200% and 400% zoom (no sideways scrolling or clipped text) and with reduced motion on (no animations run).
- Known limit: while focus is inside the YouTube player, Esc does not close the pop-up, because the player belongs to YouTube and receives the key. Shift+Tab returns to the close button, where Esc works.
- Tried by hand with VoiceOver on macOS.
- Lighthouse scores both the home page and a movie page 100 for accessibility. That is an automated check and covers only part of it.

## How I tested it

- Unit and component tests (Vitest and Testing Library) for the API routes, formatting, missing data, search, My list and the pop-up.
- A headless browser script, not included here, that compared screenshots with the Figma exports at 1440px and 375px, checked for sideways scrolling at 320, 768, 1024 and 1920px, and drove the pop-up and sections with the keyboard.
- Failure cases, with a stand-in data source and blocked requests: server error, unreadable response, slow and never-answering source (8 second limit), blocked images and YouTube, very long search text and corrupted saved data. This found that "Try again" did nothing and that a stalled source loaded forever; both are fixed.
- Trying it by hand in Chrome.
- Lighthouse runs in CI on the home page and a movie page. The run fails if accessibility drops below 95, and the full reports are attached to each run under Actions. Scores at the time of writing:

| Page | Accessibility | Best practices | SEO | Performance |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 97 |
| Movie | 100 | 100 | 91 | 97 |

## Using AI

Most of the code was written with Claude Code, with me directing it and testing the result. Things it got wrong:

- **Spacing drifted from the design.** Tailwind's text sizes add their own line height, unlike the Figma text. Comparing element positions with the design showed it, and the theme now uses the font's own line height.
- **Cards stayed enlarged after clicking the heart.** The style reacted to any focus, including mouse clicks. I noticed it while using the app, and it now reacts to keyboard focus only.
- **Tests that could not fail.** A second review broke features on purpose and some tests still passed. They now check the actual result.

## Also changed

The company's CI workflow did not specify a pnpm version, so the web job failed at setup. `web/package.json` now pins it and the workflow reads it from there. I also added the Lighthouse job.
