# A Little New Year's Letter — draft

A small, six-chapter New Year's wish website. Dark, quiet colours; each chapter unlocks with a small interaction. No build tools or dependencies.

## Open it

Double-click `index.html`, or from this folder run:

```powershell
python -m http.server 4173
```

then visit `http://localhost:4173`.

## The journey

| # | Chapter | What she does | What unlocks |
|---|---------|---------------|--------------|
| 01 | Cover | Taps the wax seal | The envelope opens |
| 02 | Stars | Lights 3 stars, one tap each | Each star reveals a tiny wish; then the next button appears |
| 03 | Memories | Steps through 3 polaroids | Each has a photo slot, a date, a title and a caption |
| 04 | Video | Plays the clip | A note and the next button appear when it finishes |
| 05 | Words | Opens all 4 keyword cards | A wish is hidden under each word; then the next button appears |
| 06 | Letter | Reads the letter, taps "Make a wish" | Fireworks, confetti and the "Happy New Year" reveal |

The background stars, the envelope, the polaroids, the film frame and the finale fireworks are all built in.

## Make it yours

Everything is in **`content.js`**. Text wrapped in `[square brackets]` is highlighted on the page as a placeholder; replace it and remove the brackets.

### Photos and video

Put your files inside `assets/photos/` and `assets/video/` (both folders already exist), then update `content.js`:

```js
// memories item
image: "assets/photos/us-at-the-beach.jpg",

// video block
src: "assets/video/our-clip.mp4",
poster: "assets/photos/our-clip-poster.jpg",
```

- Photos look best in **portrait 4:5**. Landscape photos work too; they are cropped to fit.
- Include a `poster` image (a frame from the video) — or use a photo of the two of you.
- Use **MP4 (H.264)** for the widest browser support. Keep it short and under roughly 20–30 MB so it loads quickly.
- Keep filenames lowercase with hyphens, no spaces: `first-date.jpg`.
- Leaving `video.src` empty keeps the built-in 2.8-second placeholder simulation, which is useful for testing the flow.
- If a photo path is wrong, the polaroid shows a graceful "Photo goes here" fallback. If a video fails, the site shows a gentle note and still lets her continue.

### Draft placeholder files

These are the illustrations currently standing in for your media — replace them or point `content.js` elsewhere:

- `assets/photos/placeholder-memory-01.svg` — moonlit silhouettes
- `assets/photos/placeholder-memory-02.svg` — city skyline at dusk
- `assets/photos/placeholder-memory-03.svg` — rainy café window
- `assets/photos/placeholder-video-poster.svg` — moonlit horizon video poster

## Built phone-first

She will almost certainly open this on her phone, so the site is designed that way:

- The base CSS (`css/base.css`, `css/scenes.css`, `css/scenes-2.css`) is the **phone layout**. Wider screens only enhance it through `min-width` queries in `css/responsive.css` (721px and up for large phones/tablets, 941px and up for desktop side-by-side layouts).
- On phones the cover, stars, video, letter and finale fit one screen at 390×844; the memories chapter is a single column with the photo above the words. Longer chapters (open wish cards, long letters, smaller phones) scroll naturally.
- The "One last page" button sits directly below the wish cards on phones; on desktop it moves under the word count.
- Touch details: 44px+ tap targets, no hover effects on touch screens (`@media (hover: hover)`), and safe-area padding for notched phones (`viewport-fit=cover`).
- If you change `content.js`, check it on a phone-sized window (Chrome DevTools device mode, 390×844 is a good default).

## Publishing

It is fully static, so drag the `new-year-letter` folder into [Netlify Drop](https://app.netlify.com/drop), or push it to GitHub Pages / Vercel / Cloudflare Pages. The only external request is Google Fonts (Cormorant Garamond + Manrope); if they are blocked, the site falls back to Palatino/Segoe UI cleanly.

## Good to know

- Works on modern Chrome, Edge, Safari and Firefox, on desktop and mobile. Layout is mobile-first: phones are the default, tablets and desktops are progressive enhancements.
- Respects `prefers-reduced-motion`.
- Keyboard friendly: every interaction is a real button.
- No analytics, no cookies, no backend. It is just a folder of files.
