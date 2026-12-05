# Design guide

How the site looks and moves, and how to change it. Written November 2026, when the design system was
built from the UI/UX reference study. Branding (colours, type, logo use) is the next phase: it should only
need the token block described below.

## The idea in one paragraph

Light, airy pages (grey `#f9fafa` / `#f3f4f6` backgrounds, white cards, near-black ink), one typeface in two
weights, pill-shaped controls, generous spacing (up to 180 px between sections), centred section intros, and
dark interludes. Small labels above headings are an outline icon and light text, never a pill. The homepage
opens on a looping background video under a soft wash of the page colour. Pictures carry the colour: photos fill
rounded cards and frames with scrims that keep the words readable, real client work fills the work and service
pages, Nexova has its own night, and the services are full-width photo cards that stack. Headings ink in with a
colour wave as they scroll into view. Navigation is a floating pill at the bottom of the screen with the live
scroll position and a menu. Every page ends in one dark block: the invitation to get in touch, then the links.

## Change the brand here

All brand decisions live in the first `:root` block of `src/styles/global.css`, marked
"Brand tokens: placeholders for the branding phase". Change those values, not the components.

| Token | What it controls |
| --- | --- |
| `--ink`, `--paper`, `--page`, `--page-alt`, `--surface`, `--line` | Base colours: text, backgrounds, cards, rules |
| `--text`, `--text-2`, `--text-3`, `--text-subtle`, `--text-question`, `--on-dark*` | Text strengths (keep each at 4.5:1 or better on its background) |
| `--dark`, `--dark-line` | Dark sections and the footer bar |
| `--spectrum-1` to `--spectrum-4` | The heading colour wave, the page-head sweep, icons on gradients |
| `--mesh` | The pastel gradient behind the Nexova stage's tabs (its only use; no new mesh panels) |
| `--card-1` to `--card-4b` | The fill of a What we make card while it has no photo (white text must stay at 4.5:1 on both stops) |
| `--select-bg`, `--select-ink`, `--accent-soft`, `--accent-ink` | Text selection and the hover accent on dark cards |
| `--font` | The typeface: Neue Montreal, self-hosted from `src/assets/fonts/`, then a metric-matched Arial (see Typography) |
| `--radius-*`, `--shadow-*` | Corner radii and shadows |

The spectrum is also written once in `src/scripts/site.ts` (`spectrum`), because the heading wave mixes the
colours per character. Change both together.

The logo is the supplied SVG ("leanx digital logo panjang svg"), kept path for path in `Wordmark.astro` and
`src/lib/logo.ts`. Its letters take the text colour (ink on light, white on dark) and the x stays `#ffce33`.
Size it by height only. The favicon, app icons and social images are drawn from the same shapes
(`public/favicon.svg`, `src/lib/images.ts`).

## Typography

One typeface, Neue Montreal (Pangram Pangram), self-hosted, in two weights: 400 for reading text and labels,
500 for headings, buttons, navigation, standalone links, captions and small capitals. The hierarchy follows the
reference study's proportions, adapted to this site: a short scale of large sizes with tight tracking for
headings, a calm 1.45 line height for reading text, untracked large text, and medium-weight captions.

- Files, in `src/assets/fonts/`: `neue-montreal-{300,400,400-italic,500,700}.woff2` for the pages (subset to
  Latin, 16 to 18 KB each) and `neue-montreal-{400,500}.otf` for the share images (satori, which draws them
  at build time in `src/lib/images.ts`, cannot read WOFF2).
- The `@font-face` rules are at the top of `global.css` (`font-display: swap`, Latin `unicode-range`). 400 and
  500 are preloaded in `src/layouts/Base.astro`. 300, 400 italic and 700 are declared but unused (a browser
  downloads only the faces a page uses); `b` and `strong` are set to 500, so nothing asks for 700.
- While the font loads, text is set in Arial adjusted to Neue Montreal's metrics (`'Neue Montreal Fallback'`,
  one face per weight: `size-adjust` from the average letter width, weighted by how often each letter occurs
  in English; ascent and descent from the font). Measured on the pages, fallback text runs within 0.6% of the
  real font's length, so lines keep their breaks and little moves when the font arrives.
- Links have no underlines. Inside running text a link is medium weight in ink (white on dark) against the
  lighter body text, and softens on hover; standalone links, cards and titles soften the same way. Keyboard
  focus keeps its outline.
- WhatsApp is the way in: every WhatsApp button carries WhatsApp's glyph and says "WhatsApp us" (or what the
  message is for). Where the row above already names the service (Contact's "Ask about a service"), the button
  says "WhatsApp us" and names the service for screen readers only. The phone number shows only where someone
  needs to read it: the Contact page and the
  Privacy notice (it stays in the structured data and llms.txt for search and AI tools).
- Sizes are fluid tokens (`--fs-*` in `global.css`). In the table, the first figure is at 375 px wide and the
  second at 1440 px, measured from the running pages. Letter spacing is in em, so it scales.

**Licence: action needed before launch.** The supplied Neue Montreal files are marked "Demo / Trial" (they came
from befonts.com). Buy a commercial licence from Pangram Pangram (pangrampangram.com) that covers web use and
the build-time share images, then replace the files in `src/assets/fonts/` with the licensed ones (same names:
WOFF2 subset to the `unicode-range` in `global.css`, OTF for 400 and 500).

Text colours: ink `#010101` for headings; text = ink at 80%; text-2 = ink at 70% (ledes, intros, card text);
text-3 = ink at 60% (captions); on dark, white `#ffffff`, white at 70% and white at 60%. Two solid greys:
`--text-question` `#222222` (FAQ questions) and `--text-subtle` `#424242` (footer links). Every text colour for
light surfaces is at least 4.5:1 on `#f9fafa`, `#f3f4f6` and white (text-3, the lightest, is 5.5:1), and the
on-dark ones are at least 7:1 on `#010101` and `#111111`. H1s sweep through the spectrum once on load and H2s
ink in with the colour wave; both settle on ink.

| Style | Size (375 → 1440) | Line height | Weight | Letter spacing | Colour |
| --- | --- | --- | --- | --- | --- |
| Home hero H1 | 40 → 72 px (on wide screens also capped by the window height) | 1.04 | 500 | −0.035em | Ink |
| Nexova page H1 | 40 → 88 px | 1.04 | 500 | −0.035em | Ink |
| 404 H1 | 40 → 80 px | 1.04 | 500 | −0.035em | Ink |
| Inner page H1 (`.page-head h1`) | 40 → 64 px | 1.04 | 500 | −0.035em | Ink (white on the service pages' photo heads) |
| Nexova name on the stage | 56 → 120 px | 1.00 | 500 | −0.03em | White |
| Large section H2 ("Two ways to grow", `--fs-h1`) | 34 → 64 px | 1.20 | 500 | −0.01em | Ink |
| Section H2, call-to-action H2 (`--fs-h2`) | 34 → 52 px | 1.20 | 500 | −0.01em | Ink (white on dark) |
| Footer invitation ("Tell us what you sell…", `--fs-h1`) | 34 → 64 px | 1.20 | 500 | −0.01em | White |
| Work page client names, section titles that open a two-column block (`.duo h2`, `--fs-h2`) | 34 → 52 px | 1.08–1.20 | 500 | −0.02em | Ink |
| Service card title and number | 34 → 64 px (number 20 → 64) | 1.10 | 500 | −0.02em | White |
| Statements (`--fs-statement`): homepage, About, Nexova, a service page's "Who it's for" | 24 → 44 px | 1.25–1.30 | 500 | −0.018em to −0.02em | Ink |
| Path card titles (`--fs-display-s`) | 32 → 48 px | 1.10 | 500 | −0.03em | Ink (white on dark cards) |
| Large card titles: "Two ways to grow" and Online sellers' cards, Nexova tab titles (`--fs-h3`) | 24 → 32 px | 1.24 | 500 | 0 | Ink (white on Online sellers' dark card; Nexova's Two ways card has its logo instead, 0.8 of this size tall) |
| Card H3 and hairline-list titles: "How we work with you", "What's included", the Prices page's terms (`--fs-lead`) | 20 → 24 px | 1.20–1.24 | 500 | 0 to −0.015em | Ink |
| Nexova cards under the stage | 20 → 24 px | 1.20 | 500 | −0.01em | Ink |
| Card title inside a two-column block (`.duo-card .duo-head h2`), price figure (`.price-figure`) | 24 → 32 px | 1.20–1.24 | 500 | −0.01em to −0.02em | Ink |
| Team names | 24 → 32 px | 1.24 | 500 | −0.02em | Ink |
| Carousel card title | 24 → 32 px | 1.24 | 500 | −0.02em | Ink |
| Team figures | 24 → 31 px | 1.05 | 500 | −0.03em | Ink |
| Contact: the WhatsApp number (`--fs-h2`) | 34 → 52 px | 1.10 | 500 | −0.025em | White on the WhatsApp card |
| Contact: the list values (call, email, office; `--fs-lead`) | 20 → 24 px | 1.25 | 500 | −0.015em | Ink |
| Row list name (`--fs-lead`) | 20 → 24 px | 1.45 | 500 | −0.015em | Ink |
| FAQ question (`--fs-question`) | 18 → 22 px | 1.20 | 500 | 0 | `--text-question` `#222222` |
| Lede, section intro, explainer and feature text (`--fs-large`) | 17.2 → 20 px | 1.45 | 400 | 0 | Text-2 |
| Home hero intro on wide screens | 17 → 20 px with the window height, in balanced lines | 1.45 | 400 | 0 | Text-2 |
| Process step text | 17.2 → 20 px | 1.45 | 400 | 0 | Ink |
| Service card text | 17.2 → 20 px | 1.45 | 400 | −0.009em | White |
| Fact value (bento) | 17.2 → 20 px | 1.30 | 500 | −0.01em | Ink |
| Industries, set as one run of words (`DarkGrid.astro`) | 24 → 32 px | 1.30 | 500 | −0.02em | White, thin dots between |
| Menu links | 18 → 20 px | 1.45 | 500 | −0.015em | Ink |
| Body text (`--fs-body`) | 16.1 → 18 px | 1.45 | 400 | −0.01em | Text |
| Card text, FAQ answer, row text, team bio, carousel card text | 16.1 → 18 px | 1.45 | 400 | −0.01em | Text-2 (white 70% on dark) |
| Label (icon + text) and hero messages | 15 → 16 px | 1.40 | 400 | −0.005em | Text-2, icon 18 px in ink |
| Glass pills | 15 → 16 px | 1.20 | 400 | −0.005em | Ink, icon 18 px in ink |
| Buttons (`.btn`, `--fs-body`) | 16.1 → 18 px | 1.20 | 500 | −0.01em | White on ink, or ink on white |
| Small buttons (`.btn-sm`: "Contact us" in the top bar, "Try it on nexova.my") | 15 → 16 px | 1.20 | 500 | −0.01em | White on ink, or ink on white |
| Tabs | 15 → 16 px | 1.45 | 500 | 0 | Ink (selected), text-2 |
| Footer links | 15 → 16 px | 1.45 | 500 | 0 | White 70% on the dark footer, white on hover |
| Nav pill (Menu, scroll %) | 14.4 px | 1.45 | 500 | −0.012em | White (ink when the pill turns white) |
| Captions: breadcrumbs, fact labels, menu title and labels, row numbers (`--fs-caption`) | 13 → 14 px | 1.25 | 500 | −0.01em | Text-3 |
| Menu contact links | 13 → 14 px | 1.45 | 500 | −0.012em | Ink |
| Footer bottom bar | 13 → 14 px | 1.25 | 500 | −0.01em | White 60% |
| Small numbers: explainer and step numbers | 13 → 14 px | 1.45 | 500 | −0.012em | Ink |
| Small capitals: eyebrows, footer labels, carousel tags, service categories, the Nexova stage title, sample marks (`--fs-label`) | 12 px, uppercase | 1.20–1.45 | 500 | +0.06em | Text-3 (white or white 60% on dark); sample marks in ink on a light pill, or white on a dark one |

## Building blocks

| Piece | File | Notes |
| --- | --- | --- |
| Top bar, bottom nav pill, menu | `src/components/Header.astro` | The menu is a `<details>` element: it works without JavaScript |
| Logo | `Wordmark.astro` | The supplied SVG, unchanged; size by height |
| Label above a heading, hero messages | `Label.astro` | `icon` + text; pick an icon that says what the line is about |
| Glass pills (floating tags around a statement) | `.glass-pill` in `global.css`, with `Label.astro` | Translucent, blurred surface with a hairline edge; give the section a soft colour glow behind them so the glass reads. Homepage: five around the statement. About: from 1360 px wide (hidden below). Nexova page: in the corners below 1360 px, around the statement above |
| Homepage hero video | `src/pages/index.astro`, `src/scripts/hero.ts`, `src/assets/hero/` | Poster first; see "Hero video" below |
| The path to a sale (homepage) | `src/pages/index.astro` (`.path`) | Four cards in the page's flow; see "The path to a sale" below |
| Ways of working (homepage "How we work with you") | `src/pages/index.astro` (`.how-list`) | Not steps and not cards: each a title over its line under a hairline, like the Prices page's terms; two a row on tablets, four on wide screens |
| The close of every page | `src/components/Footer.astro` | One dark block: the invitation (WhatsApp and email) over one toned-down photo, then the links and the small print; `cta={false}` on `Base` drops the invitation (Contact, Privacy); `invitation` on `Base` gives it a page's own title, text and buttons (the guide); `footerJoin` joins it to a full-bleed dark band above (home); see "The footer" |
| Page head photo | `HeadPhoto.astro` | A wide rounded photo under an inner page's heading (21:9, 4:3 on phones); only where it says something about the page |
| Questions | `FaqBlock.astro` (section), `Faq.astro` (accordion) | Answers stay in the HTML; FAQPage JSON-LD matches |
| Facts | `Facts.astro` | `variant="bento"` for the card grid; same `<dl>` either way |
| Feature cards | `Features.astro` | Icons from `src/lib/icons.ts` |
| Numbered rows | `RowList.astro` | Case studies and stores only; services and products are shown as photo cards |
| Service cards that stack | `ServiceStack.astro` | `variant="home"` (home) or `"full"` (/services/); each card is its service's photo |
| Services as compact photo cards | `ServicePicks.astro` | The same photos, words at the foot; "Other services" and every list of services on inner pages. Three make one row from 768 px wide and are stacked below that; four are two by two from 720 px and one row from 1024 px. Never two cards and a stretched third. Each photo's `sizes` comes from its card's height, because the photo covers the card |
| Nexova pointed to from another page | `NexovaAside.astro` | One shape everywhere: words left, a 4:3 photo of the matching Nexova feature right. A dark navy card, except as a page's last block before the footer (/services/, Contact): there `tone="paper"` gives the light card of the home's path, so the page still ends in one dark block. Where its title is Nexova's name alone, `logo` sets Nexova's logo in its place (About). Wherever the title already names Nexova, the button says "See how it works" instead of "See Nexova" |
| A service page and its own story | `src/components/services/ServicePage.astro` (the page every service shares), `CreativeShowcase`, `AdsShowcase`, `SeoShowcase`, `WebShowcase` and their parts | Each story has its own route file (`src/pages/services/seo.astro` and the others) that puts it into `ServicePage`, so a page carries only its own story's styles; `[slug].astro` serves services without one. See "Service pages" |
| How it works | `.duo.how`, `.how-head`, `ol.process` (service pages, the Sales leak audit) | One treatment: the steps label, the title and the WhatsApp button on the left, the numbered steps on the right |
| Phone and browser frames | `src/components/mock/PhoneFrame.astro`, `BrowserFrame.astro` | Drawn in CSS around a real post, a site screenshot, a photo or a mock screen. A page screenshot in a phone takes `statusBar`, so it starts under a status bar strip and the camera island never covers its header |
| Prices | `.price-block`, `.price-figure`, `.price-asof`, `.price-scope` in `global.css` | One look for every starting price |
| Two ways cards | `.way`, `.way-media`, `.way-copy` in `global.css` (home and Online sellers); `.way-logo-title` in `src/pages/index.astro` (home) | Photo cards: the photo a band above the words at every width, bleeding to the card's top and sides and fading into it, then the eyebrow, the title, a line and, on the home page, a button. On the home page, by the owner's choice (4 December 2026: sketches round the heading, photos in the cards), Nexova's dark card shows the Earth from space, with Nexova's logo as its title, and Our team's white card shows a stock photo of two colleagues at a laptop until the team's own photo (PH-01) replaces it. Online sellers' marketplace and own store are the same cards |
| Nexova stage with tabs | `NexovaStage.astro` | Real tabs, a photo per feature; without JavaScript all panels show; `bg` puts a photo behind the opening (home) |
| Platform marks ("Works with" strip) | `src/lib/brands.ts`, `NexovaStage.astro` | White only; see "Platform marks" |
| Photos | `Visual.astro`, `src/data/visuals.ts`, `src/assets/visuals/` | One photo per spot; see "Photos" |
| Client loop (home) and client index (work page) | `ClientLoop.astro`, `src/data/clients.ts`, `scripts/client-marks.mjs` | Cleared clients only; white logos in a slow loop, name and industry on point, focus or tap; with `index`, a still grid of the same marks, each a link to its client's work, or a dimmer label for a client with nothing to show yet |
| Industries | `DarkGrid.astro` | One run of words on a dark band (About; home only while fewer than four clients are cleared) |
| Interface sketches | `MockCard.astro` | Only in the home page's Two ways opening, where eight sketches (a poster, a reel, a search, a chat, a store, a CRM, a chart, an ad) fly round the heading on laptops: the owner's choice over photos there (4 December 2026; the two cards below have photos). Nowhere else: elsewhere photos, real work and the drawn screens in the frames above carry the work |
| Nexova's logo | `NexovaLogo.astro`, `src/assets/brand/nexova-white.png`, `nexova-blue.png` | The supplied logo files, never Nexova's name set as type where it stands as a title: white on dark and navy (the Nexova opening on the home page and /products/, the home page's Two ways card, About's Nexova card, the Nexova price block), blue on light (the Nexova page's H1, and the share images of Nexova's page and /products/). Standing as a card's title it is 0.8 of that title's size tall: its letters fill that height, so they stand about as tall as that title's capitals, not its line. Served at 1x, 2x and 3x. The image's alt is the name; prints in black. Right under the logo, the button to Nexova's page says "See how it works", never the name again; the button to the website keeps "Build on nexova.my" (VOICE-GUIDE.md) |
| Icons | `Icon.astro` | Drawn for this site, 20 px grid, one stroke weight |

Global classes (layout, buttons, cards, page heads, process steps, prices) are documented at the top
of each section in `global.css`.

## Motion rules

- The page is complete without motion. Every animation sits inside
  `screen and (prefers-reduced-motion: no-preference)` (so printing gets the finished page too);
  scroll-linked ones also need `@supports (animation-timeline: view())`. Browsers without them get the
  finished static layout.
- Nothing in the first screen animates in, so the main text paints immediately (good LCP). Animations use
  `transform` and `opacity`, so nothing shifts while scrolling (CLS 0).
- `src/scripts/site.ts` (about 9 KB gzipped, most of it Lenis, loaded as a deferred module) adds: momentum
  scrolling (Lenis, off with reduced motion), the scroll percentage and colour change of the nav pill, menu
  behaviour (Escape, tap outside, focus kept inside), the heading colour wave, blocks rising in, the bracket
  cursor and magnetic buttons (mouse only), rolling link hovers, carousel dragging, tabs, count-ups and the
  footer's "Pause animations" button. A page's modal dialog sends an `lxd:modal` event (`detail: { open }`), and
  the momentum scrolling stops until it closes (the work page's viewer; its own CSS holds the page without Lenis).
- Wherever text is split into letters for an effect, the letters are `aria-hidden` and a plain copy is kept
  for screen readers.
- Headings in pinned (sticky) stages, and on the first screen, reveal once in time (1.25 s) instead of with
  the scroll.
- Hooks in the markup: `data-split` (heading colour wave, on section `h2`s), `data-rise` (blocks rise into
  place once, as they come into view), `data-magnetic` (buttons follow the pointer slightly),
  `data-surface="dark"` (dark sections and dark cards, so the nav pill turns white over them) and
  `data-surface="light"` (light panels inside a dark section, which keep the pill dark). The pill follows
  the surface under its centre point,
  `data-carousel`, `data-tabs`, `data-count`.
- Anything that loops on its own must be listed in the `html.motion-paused` rule in `global.css`, so the
  footer's "Pause animations" button stops it (WCAG 2.2.2).
- Keep scroll-linked motion on the compositor: keyframes hold fixed values (a custom property inside a keyframe
  sends the animation back to the main thread, where it stutters), and nothing moving in 3D sits under a
  `backdrop-filter`. The service cards follow both: their tilt is one fixed keyframe, and their glass is
  tinted, not blurred.
- Pinned scenes need room: the homepage statement with its five pills runs only on windows at least 576 px
  tall. Shorter ones (landscape phones, a large zoom) get the static layout, where no
  pill can land on the words.
- Print: everything prints black on white (`@media print` in `global.css`), without the top bar, nav pill or
  pause buttons. The hero prints without its scene, the Nexova tabs print all four panels, the carousel prints
  every card in two columns, service cards print at their content's height, count-ups show their real values and
  every FAQ answer prints, open or closed (where a browser cannot show a closed answer with `::details-content`,
  `site.ts` opens them for the printout and closes them again after).

## Hero video

- Source: the supplied 4K clip, made into a 6.8 s loop (163 frames at 24 fps), no sound.
- Files in `src/assets/hero/`: `hero-1080` and `hero-720` (1920 × 1080 and 1280 × 720), each in AV1
  (`.av1.mp4`, about 480 and 300 KB), VP9 (`.webm`, about 430 and 265 KB) and H.264 (`.mp4`, about 645 and
  340 KB); posters `hero-poster-{720,1280,1920}` in AVIF, WebP and JPEG (the loop's first frame; the AVIF
  ones are 11, 25 and 43 KB). The poster is the first paint, served from a `srcset`, so phones never fetch
  the large one.
- Choosing a file (`src/scripts/hero.ts`, from the `data-sources` list in `index.astro`): 1080p when the
  video is drawn taller than about 820 device pixels (pixel ratio counted up to 2) and the connection is not
  3G, otherwise 720p. Then the first codec the browser decodes smoothly and power-efficiently (Media
  Capabilities), in the order AV1, VP9, H.264; browsers without that API use `canPlayType`.
- The loop is seamless in the file itself: its last 1.25 s dissolves into its first frame (see "Rebuilding
  the loop" below).
- Playback: starts after the page has loaded, two `<video>` elements take turns so the browser never seeks
  back to the start on screen, pauses when the hero is scrolled away or the tab is hidden, and never runs
  with reduced motion, Save-Data or a 2G connection (the poster shows instead).
- The round button in the hero pauses the video and the rotating messages; the choice is remembered. The
  footer's "Pause animations" sets the same choice, so the two never disagree.
- Wide screens (7:5, about 1.4:1, and wider, at least 480 px tall): the scene fills the hero and the text sits in
  the sky. Narrower screens: the scene fills the lower half, cropped to the middle and lifted clear of the nav
  pill. On phones 656 px tall and up whose hero is taller than the screen, `src/scripts/hero.ts` lifts it
  (`--frame-lift`) towards the bottom of the first screen, as far as it can while the people stay 12 px clear
  of the buttons (a little smaller up to 700 px tall), so the nav pill doesn't cover them. Landscape phones (wide
  but under 480 px tall) use the stacked layout with a compact text block (under 360 px tall: a one-line
  heading and no rotating badge); the people rise into view on the first scroll. Short wide windows (481 to
  576 px tall) keep the wide layout, set tighter.
- The pause button sits in the sky beside the scene. On phones up to 820 px tall, and on landscape phones,
  there is no free spot there, so it sits top right, centred in the gap under the top bar (36 px to look at,
  a 44 px tap area); the top bar's empty area lets taps through (`pointer-events`). It comes first in the
  hero's markup, so keyboard users reach it before the hero's links, and Shift+Tab back to it scrolls it into
  view.
- Only the hero fades into the next section (text drifts up and fades, the scene eases in and fades, the
  next section's top edge is a soft veil). No other section uses this transition. The faded text and pause
  button stay focusable (opacity only, never `visibility: hidden`): Shift+Tab from the page below reaches them
  and scrolls the hero back. While faded they ignore clicks (`.is-faded`).

Rebuilding the loop from a new clip (ffmpeg). 30 frames is 1.25 s at 24 fps. The loop is the clip minus its
first 30 frames, and 133 is that length minus 30 more (the current clip has 193 frames: a 163-frame loop, so
133); use your clip's own numbers. Make the 1080p master, scale it down for 720p, then encode each size three
times (shown for 1080; repeat with 720):

```bash
ffmpeg -i clip.mp4 -filter_complex "[0:v]scale=1920:1080:flags=lanczos,split=2[x][y];[x]trim=start_frame=30,setpts=PTS-STARTPTS[main];[y]trim=end_frame=30,setpts=PTS-STARTPTS,format=yuva420p,fade=t=in:st=0:d=1.25:alpha=1,setpts=PTS+(133/24)/TB[head];[main][head]overlay=eof_action=pass,format=yuv420p[out]" -map "[out]" -an -c:v ffv1 seamless-1080.mkv
ffmpeg -i seamless-1080.mkv -vf scale=1280:720:flags=lanczos -c:v ffv1 -level 3 seamless-720.mkv
ffmpeg -i seamless-1080.mkv -c:v libsvtav1 -preset 4 -crf 42 -g 48 -pix_fmt yuv420p -svtav1-params tune=0 -movflags +faststart -an hero-1080.av1.mp4
ffmpeg -i seamless-1080.mkv -c:v libvpx-vp9 -crf 37 -b:v 0 -row-mt 1 -deadline good -cpu-used 1 -g 48 -pix_fmt yuv420p -an hero-1080.webm
ffmpeg -i seamless-1080.mkv -c:v libx264 -preset veryslow -crf 26 -profile:v high -level:v 4.0 -pix_fmt yuv420p -g 48 -keyint_min 48 -sc_threshold 0 -movflags +faststart -an hero-1080.mp4
```

If a new file changes the codec profile or level, update its `type` string in `heroSources` in `index.astro`
(for example `av01.0.08M.08` for 1080p AV1, `vp09.00.40.08` for 1080p VP9, `avc1.640028` for H.264 High 4.0).

## The path to a sale

The homepage's four steps are rounded cards on the black section, light and dark in turn, each with its words
and one photo of the step in a rounded 4:3 frame.

- The cards sit in the page's own flow and rise into place like every other block. There is no pinned or
  stacking scene: the owner found that it interrupted the flow (4 December 2026).
- Phones and tablets: the photo above the words. Laptops (1024 px and up): side by side, the photo on the right
  of the light cards and on the left of the dark ones.
- Light cards are paper with ink words; dark cards are the service cards' dark tone with a hairline edge.
- Each card's one link names the service that handles that step (a link with an arrow, not a button), so it never
  repeats the card's title. Step 04's title already names Nexova, so its link says "See how it works".
- The path ends one small gap above the Nexova opening, which follows on the same black.

## Photos

The site is image-led: photos fill the path's frames, the Nexova opening and feature tabs, the service cards
(home, /services/ and each service page's head), the What we make cards, the footer, the inner page heads that have
one, the home page's Two ways cards, Online sellers' two cards, Contact's WhatsApp block and the office frame on
Bandar Sri Damansara. The exception, by the owner's choice (4 December 2026): drawn interface sketches round
the Two ways heading. Each spot has one entry in `src/data/visuals.ts` (its file in `src/assets/visuals/`,
what it shows, its focal point and, for a stand-in, where it came from), and `Visual.astro` draws it as AVIF and
WebP in the widths the spot needs, lazy-loaded. Real client work (posts, live-site screenshots) is not a stand-in:
it lives in `src/assets/work/` with its client in `src/data/clients.ts` and shows only once the client is cleared.

- **The owner's own images.** Since 4 December 2026 the home page's Two ways cards (Nexo by a planet's edge for
  Nexova, in its own spot `two-ways-nexova` so the Nexova cards elsewhere keep theirs; the team as astronauts in the
  space-station lounge, its sky trimmed so the four sit above the card's fade) and the four path cards (in their 4:3
  frames, centred) are the owner's own images (`standIn: false`, `source`). They are used as supplied: no crop beyond
  the frame, nothing painted over.
- **Head photos.** The Nexova, Services and Work heads each have a stock photo that fits the page and blends into
  what follows (the owner's choice, 4 December 2026, over drawn elements): Nexova, the Earth's edge from near space
  behind nexova.my; Services, a bright empty studio office; Work, a gallery. See "Page heads".
- **No demo captures.** By the owner's brief of 4 December 2026, every photo is the one it was before the Nexova
  demo was shared, and the E-commerce CMS card keeps its photo. Nexova's page head shows nexova.my itself
  (`src/assets/nexova/`, captured from the public site on 4 December 2026: the home page in a dark browser frame,
  its phone view over the corner). Captures are cut, never painted over or redrawn.
- **Nexova Autopilot (live since 4 December 2026).** Its section on Nexova's page (`NexovaAutopilot.astro`, words in
  `src/data/autopilot.ts`), its questions, the service pages' agent cards and the home's lines are live, by the
  owner's word that the feature is ready. No capture, mock-up or sketch of Autopilot's work, by the owner's rule.
  Each step card opens on a stock photo of the batik example in a rounded 4:3 frame (the owner's request of 5
  December 2026: batik cloths on a rack, a planner, a maker photographing her work, hands typing, a hand tapping a
  phone), scenes of the seller's side only, never a screen of Autopilot or Nexova and no one who could be taken for an
  AI agent; then its agent's line icon (the icon of the Nexova feature whose work it does: chat, megaphone, content,
  search; the seller's step a check on ink). Real material from one Autopilot run can replace the photos. The agent
  cards on the service pages keep their feature tab's stock photo live, the dashed frame in previews. The team diagram is words and hairlines only, so it can never be taken for Nexova's interface.
  The one approval stated as fact is the platform's own: the seller approves every ad spend. What the owner has not
  confirmed (which plans include it, how articles are approved) shows in previews only. On laptops the five step
  cards sit three then two, the short row centred; on tablets two, two, one; on phones a strip that swipes.

- **Stand-ins.** Today every photo is a free stock photo (Unsplash licence) marked `standIn: true`. They hold
  the look until the brand's own photos, captures and work exist (the brand asset checklist says what each
  becomes). They are decorative and never proof. Choose them so they never mislead or repeat: no legible
  performance figures (they would read as results), no stock people where the words say "team" (About's head shows
  no photo rather than show strangers; the one exception, by the owner's choice on 4 December 2026,
  was the home page's Two ways team card, which now shows the owner's own image of the team), screens in English
  or Malay, no photo standing in for two
  different things (a service's card and its page head share one photo on purpose), each deliverable shown as the
  finished thing rather than the making of it, and neighbouring cards that do not look alike at card size (the
  home page's What we make cards run the web pieces as laptop, phone, tablet, phone, laptop for that reason).
- **Replacing one.** Save the new file in `src/assets/visuals/` under the same name (2400 px wide or more for the
  full-width spots: the Nexova opening, the service cards and heads, the footer; about 2000 px for the rest), set `standIn: false`, delete `credit`, and check the focal point: `position` is a CSS
  `object-position` for the subject (`positionNarrow` for phones), so every crop keeps it in view.
- **Words never sit on the subject.** The home page's Two ways cards and Online sellers' two cards: the photo
  bleeds to the card's top and sides and
  fades into the card, the words below it, at every width. Service cards: the title's scrim follows the title
  block however it wraps, the foot has a darker glass panel, and the subject sits in the clear middle (on
  landscape phones the photo moves to the right half). What we make, service picks, the service heads: the dark
  fade belongs to the words (it starts above the first line and is full from there down), the subject in the upper
  part; on phones held upright the service heads draw their photo as a band across the top 62% of the card,
  fading into the dark where the words begin, and so do the /services/ cards, whose panel there holds the
  definition and two buttons, the band fading behind the top of its glass (home's cards, which hold a short
  summary and one button, keep the full photo). The Nexova
  opening: a calm, darker field behind the words. The footer: the photo behind the invitation, toned down, and on
  phones and tablets (up to 1023 px) a band above the words. Large text over a photo keeps 3:1 and body text 4.5:1 on its brightest part.
- **Clips.** One stock clip stands in for now: the short-form video plate on the Creative agency page
  (`CreativeReel.astro`, files in `src/assets/reel/`: a 5.4 s vertical pour from Pexels, free licence, AV1 and
  H.264 at 540 by 960, no sound). Nothing of it loads with the page: its poster comes when the phone is half a
  screen away and the clip once the phone is half in view. It plays once and holds its last frame; reduced
  motion, Pause animations and a clip that cannot play keep the poster (without JavaScript the poster shows as a
  plain picture). A real reel replaces it under the same names.
- **Print.** Photos that sit behind or beside words do not print; the words print black on white.
- **Weight.** Photos under a dark scrim (the Nexova opening, the service cards) are saved at a lower quality,
  where it cannot be seen. A hidden Nexova tab loads its photo only when it is chosen (`content-visibility`).
  Measured on 3 December 2026 after a full scroll: about 430 KB of photos at 1440 wide, 760 KB at 2x and
  800 KB on a 3x phone.
- **Clients.** The client loop (`ClientLoop.astro`) shows only clients set `draft: false` in
  `src/data/clients.ts`, and only while at least four are cleared; with fewer, the home page shows the industries.
  Sixteen are live (4 December 2026); Lean.x (a sister company) and Ceritera stay in previews only.
  Previews show every client. Their logos drift as white marks in a slow loop with faded edges, the language of
  the Nexova "Works with" strip; pointing at one, tapping it or reaching it with the keyboard shows the name and
  industry and holds the loop (with the keyboard it stands still as a centred block, so the focused logo stays in
  view; still, with reduced motion and in print too, its rows are evened out like the work page's index, so no logo
  stands alone on the last row, and on phones each name and industry wraps within its column, never past the
  screen's edge). A tap or click holds it without leaving a focus ring; Escape (wherever focus is), or the keyboard moving
  on out of the band, lets a held logo go. Marks are sized by area, so wordmarks and monograms weigh the same.
  Printed, the marks are black on white.
- **Client marks.** `npm run client-marks` makes a flat white mark in `src/assets/work/marks/` from each supplied
  logo tile in `src/assets/work/logos/` (the logo is found as what stands apart from the tile's colour). A logo
  drawn in light greys and a colour on a dark tile is listed in `FLAT` in the script: what is lighter than the
  tile turns white and the coloured fills are cut out (JV Auto Lube). A small line of words under a name, too
  small to read at a mark's size, is left off (`NO_TAGLINE`: Buana Kita, FTECH Lightings, MNA Dynamic Torque, Saiboss Enterprise). Zakat Selangor's
  mark is made by hand: its emblem's calligraphy cut out of the white star, without Majlis Agama Islam Selangor. Saiboss's
  tile keeps the SAIBOSS name without the trucks above it; Ceritera, with no logo yet, has its name set in the site's
  typeface as its tile. Run it after adding a client; a client
  without a mark shows its tile. When a client sends its own one-colour logo,
  save it in `marks/` under the same name and do not run the script over it.
- **The footer** is one dark block with rounded top corners: the invitation ("Tell us what you sell and what
  isn't working.", WhatsApp us, Email us) over one photo (`footer-city`, Kuala Lumpur at night, where the office
  is), toned down and fading into the dark before the links; then the logo, the tagline, the office address and
  four columns of links; then the small print and "Pause animations". No motion of its own. The invitation keeps
  the class `cta-section`, which analytics reads as "closing band". A page that is itself the way in passes
  `cta={false}` and gets the links alone. A page with a next step of its own passes `invitation` to `Base` (a
  title, one line of text and buttons; the first button is the main one, and any part left out keeps the usual
  one) and keeps the same block and photo: the guide closes on "Not sure where your leak is?" with See the audit
  and WhatsApp us. On laptops such an invitation is never shorter than the usual one, so the photo is framed the
  same on every page.
- **A page that ends on a full-bleed dark band** (the home page's clients or industries) passes `footerJoin` to
  `Base`: the footer then continues the band with no rounded corners or step in tone, and its photo rises out of
  the dark above the invitation, so the band and the footer read as one close. A page never ends on a dark card
  just above the footer: the last block before it is light, or a full-bleed band joined this way.

## Page heads

Inner pages open on the page colour, centred: breadcrumbs, a label only when it adds a fact, the H1 and the
lede, and the buttons. No colour blobs or drawn figures behind them. Three heads have a stock photo behind them,
by the owner's choice of 4 December 2026 (the heads felt too plain, and drawn elements were not to the owner's
liking): each fits its page and blends into what follows, and no word sits on a busy part of it. Services and Work
use `HeadBackdrop.astro`: the photo fills the head under a veil of the page colour, lightest behind the words, and
fades to the page colour at the head's foot, so the next section starts on the page with no edge (Services: a
bright empty studio office, its windows behind the words, drawn from its top and at least 68 rem tall from tablets
up so the near desk's chairs sit below the words, and its veil fuller round the breadcrumbs, where a window's
frame sits on phones; Work: a gallery, fading out before its wall of posts). Nexova's head is its night:
deep navy, the white logo (the top bar turns white over it), and below the words nexova.my in a browser with its
phone view, on a photo of the Earth's edge from near space whose band of atmosphere lines up with the browser's
top edge, fading into the navy above and below. All three are gone in print and with forced colours; with more
contrast asked for, the veil becomes almost opaque (Nexova's photo goes). A page whose subject is visual adds one wide
photo under its heading (`HeadPhoto.astro`; About shows none for now: the team's own photo can go there once it
exists, if the owner agrees;
a case study adds the client's own screenshot once it is shared, and none before, since a stock photo there would
read as that client's work);
the work page shows a wall of real posts in the same kind of frame;
the service pages open on their own photo card (below). Service and work heads keep WhatsApp as the one button that
contacts us; a second button moves within the page ("See what we deliver"), never "Call us" (About and Online
sellers point to Nexova instead). On phones the service heads set that
second one as a text link under the WhatsApp button. The service cards on the home page and /services/ use the
same words on the button that opens each service page, with the service's name added for screen readers. Contact
opens on the WhatsApp card; on phones shorter than about 800 px its photo band gets shorter (7.5 rem at least), so
the number loads clear of the nav pill. On phones on their side, too short for a head's buttons above the nav pill,
a head with buttons starts higher and sets its lines closer, and reaches just past the foot of the screen: its
words load in the first screen, clear of the pill down to 360 px tall, and its buttons just below it, never under
the pill, as the service heads do. The 404's head is short enough to keep its three buttons in the first screen.

## Service pages

Each service page opens on the same photo as its card on the home page and /services/, as a large rounded card
with the title, the definition and the buttons over a scrim, so the card a visitor chose opens into its page. On
phones the card is as tall as the screen allows above the nav pill (at most 40 rem), its photo is a band across
the top that fades into the dark where the words begin, and "See what we deliver" is a text link under the
WhatsApp button; short phones set the card a little tighter, and on phones on their side its buttons start just
below the first screen. On tablets and laptops the card is as tall as the screen allows with its buttons clear of
the nav pill (at most 46 rem), so a short window (1024 x 768, 1280 x 720) never loads with a button under it.
Then "Who it's for" as a statement on the page colour, then the service's own story (`src/components/services/`):
what it delivers, shown with real client work where a client is cleared (posts, ads, live-site screenshots) and
with stand-in photos and drawn mock screens where not, each item of the service's `includes` beside the thing that
shows it. Every sample and illustration carries the same mark, `.sample-tag` in `global.css`: small capitals on a
pill, ink on a light fill, or `.sample-tag-dark` (white on a dark fill) over dark mocks and photos. Mock reports and
dashboards say "Sample", "Sample figures" or "Sample report"; drawn scenes say "Illustration". Their sample words
and figures are drawn from `data-l` attributes (one rule in `global.css`), so they stay out of the page's text for
search and AI answers. After the story come the
parts every service shares, in one style: how it works, prices (the shared price look), the Nexova card
(`NexovaAside`) for services Nexova automates, the questions, the key facts and the other services as photo cards.

- **Creative agency:** a numbered index beside the six formats, each shown as itself: posters on a table, a reel
  in a phone (a stock clip until the team's own), a client's feed, a brand board, a live site on two devices (a
  cleared client's since 4 December 2026; with none cleared, this website, from `src/assets/own-site/`, as on Web
  development), a before/after to drag; then recent posts by client (they need four cleared clients).
- **Paid advertising:** the search beside the scroll (a drawn results page and a feed ad, each on the Creative
  wall's neutral plate, white lit from above and fading to grey), one ad's path to a sale in four steps, and a
  sample report of what the ads bring in, on the plain dark band (no reporting schedule is promised).
- **SEO:** a dark results page where your page climbs from sixth to first as it scrolls past, the audit and the
  roadmap, then a sample traffic dashboard.
- **Web development:** the sites we built, live today (the cleared clients' sites, since 4 December 2026; with
  none cleared it shows this website itself, from `src/assets/own-site/`), the systems behind them as working
  screens, the tracking every build starts with, then Nexova for online stores in the shared `NexovaAside`.
- A service added later without its own story lists what it includes and explains, plainly, until it has one
  (`[slug].astro` serves it; a story brings its own route file, and its slug joins the list in `[slug].astro`).

## The work page

- The head: the same centred page head as every inner page (label with the client count, H1, lede, WhatsApp us
  and "See the work"), on a stock photo of a gallery (framed works on white walls under a skylight, `HeadBackdrop.astro`,
  `work-head`) softened behind the words and fading out before the wall's foot; then one wide rounded frame in the
  container, like a page head photo, holding a wall of real client posts in six columns (three on phones) that drift
  a little as the head scrolls away, with a soft shadow under it. The wall leaves
  out posts that print a phone number (JV Auto Lube, One X Transmission) and Lean.x until it is confirmed as a
  client; all three keep their chapters below (Lean.x's in previews only). A section's gap of page colour
  separates the wall from the dark client band, so the two dark blocks never press together.
- The clients: their white marks on a dark band, still, each with its name and industry, each a link down to
  its work (`ClientLoop` with `index`). Rows are evened out so no mark stands alone: four to a row from tablets up
  (five on laptops when the number of clients suits), two on phones, where an odd last mark joins the two before
  it. A client without work to show rests a little dimmer and is not a link.
- A filter by service (also `/work/?service=<slug>`), then one chapter per client with something to show: on
  the left (sticky on laptops) the number, the name, the industry, the brief and what we delivered, the services
  it falls under and the live site; on the right the work on a panel in the client's own tone (`tone` in
  `clients.ts`, always a dark one, marked `data-surface="dark"` like the head's wall, so the nav pill turns light
  over it): the live site in a browser with the phone view over its corner (a site still on a preview address and
  without a link shows the client's name in the browser bar), any short videos as frames cut from them in phones
  side by side, each a link to the video where it is posted (`videos` in `clients.ts`: a round play mark, Watch on
  TikTok under it, the frame starting under the phone's status bar), and the posts, the first one large. Every post opens full size in a viewer (arrows step through that client's posts, and the caption is read
  out at each step), the post, its arrows and caption grouped in the middle of the screen; on phones held
  sideways the arrows sit either side of the post; the page holds still behind it and focus returns to the post when it closes. A filter choice
  is announced to screen readers. On phones the posts are a strip you swipe.
- Clients with nothing to show yet are listed once, after the chapters, each keeping its anchor (`/work/#kalima`)
  as the chapters do. Case studies follow when there are any.
- Live since 4 December 2026, when the owner cleared every portfolio client but Lean.x (a sister company, still a draft
  until the owner decides), added five clients from the showroom (Ceritera waits as a draft until the owner confirms
  it is a client) and Zakat Selangor with two of its TikTok videos: sixteen live, eighteen in previews. A client's
  `check` note and its provisional `story` show only in previews: under its chapter, or beside its name in the list
  after the chapters.

## Platform marks

The Nexova opening ends with a "Works with" strip of six marks: Shopee, TikTok (standing for TikTok Shop),
Facebook, Instagram, Google and Claude (for "Built on Claude, by Anthropic"). The shapes are simple-icons
paths in `src/lib/brands.ts`. The names stay in the page as a visually hidden list after the "Works with"
label; the moving band is `aria-hidden`.

- White only (`--on-dark`): no brand colours, no grey, no outlines or effects. Meta allows its logos in
  their own colour or white, and Google does not allow its G to be recoloured.
- A mark's 24-unit box is 24 px on phones and 28 px on desktop. Each mark has an optical `scale` and
  `nudge` in the `works` list in `NexovaStage.astro`, so the six look equally heavy on one centre line. A
  new or replaced mark needs its own values: set them by eye against the others, then look at the row
  blurred (equal brightness means equal weight).
- No names beside the marks (Meta does not allow words attached to its logos), no links, no hover colour.
  Hovering with a mouse only holds the drift.
- Still (reduced motion, print): one centred row. Moving: two sets of the six marks twice, 40 s per set,
  faded edges, stopped by "Pause animations" in the footer.
- Before launch, swap the simple-icons shapes for each brand's official files and settle the open brand
  questions (Google's G, Instagram beside TikTok).

## Brand assets

The branding phase works from one checklist, `src/data/brand-assets.ts`: every asset to make or obtain, with
its brief, sizes and files; every spot on the site where one goes; the visual direction that keeps them one
identity; the open decisions; and the order to produce them. It has two views, both in previews only
(`npm run dev`, Vercel preview deployments, `npm run dev:assets`), never on the live site:

- `/brand-assets/`: the whole checklist, with downloads (Markdown for reading, CSV for a spreadsheet).
- The asset map on every page: the **Assets** tab on the left edge (or Shift+A, or `?assets` in the address)
  outlines each spot in its asset family's colour, labelled with its id (`HOME-03`), its weight on the page and
  the assets it needs. Choose a label for the brief. `#asset-HOME-03` in the address jumps to one spot, and
  `?assets=doc` pins the outlines to the page instead of the screen, for full-page screenshots.
- `npm run dev:assets` opens the map on the site as visitors see it, with the drafts hidden.

A spot is found by a CSS selector. If the markup changes and a selector stops matching, the map lists that spot
under "Not found on this page": fix the selector in the checklist. A spot listed for every page that is missing
from one goes under "On every page, but not found on this one", with the reason when its `hiddenWhen` gives one
(the custom cursor, for example, is mouse only); without a reason, check its selector. When an asset arrives,
set its `status` to `have` and the checklist and the map follow. The map's outline colours belong to the map
only, not to the brand. On a phone the map's panel is a sheet above the navigation pill, and it steps aside
while the site's menu is open.

## Rules that keep it working

- Write content in `src/data/`, following CONTENT-GUIDE.md. The design never needs invented numbers, logos
  or testimonials; sections that need proof appear only when real data exists (case studies, for example).
- Decorative visuals are `aria-hidden`. Text stays real text: no text in images.
- No decorative arrows on buttons and links. An icon goes in a button only when it says something (WhatsApp,
  mail, phone, download). Controls keep their working icons: carousel chevrons, the FAQ plus, the menu
  burger, the hero pause button. A card or row that is one big link shows it on hover (the title softens). The
  one exception: the home page's path cards end each service link in a small chevron, because there the link
  stands in for the card's button.
- Dark sections carry `data-surface="dark"`; a light panel inside a dark section carries `data-surface="light"`.
- To clip a container that holds a `data-split` heading, use `clip-path: inset(0)` (with `round <radius>` for
  rounded panels), not `overflow: hidden`. Overflow creates a scroll container, and the heading's scroll timeline
  would stop following the page (the script then leaves that heading unanimated). Do not pair
  `overflow: hidden` with `overflow: clip` either: the build minifier keeps only `clip`, which Safari 14
  and 15 ignore. `overflow: clip` on its own is fine inside `@supports (animation-timeline: view())` (those
  browsers never reach it).
- Name every CSS animation in its `animation` shorthand (`animation: name linear both`). A shorthand
  without a name is collapsed to `animation: none` by the build.
- Keep phone numbers in `<span class="nowrap">` and let emails break only after the @ (`<wbr>`).
- Keep one `h1` per page and the heading order.
- No pastel mesh panels, colour slabs or interface sketches for new work (the home page's Two ways sketches are
  the one kept by the owner's choice): a photo, a real piece of work, a drawn mock screen in a frame, or nothing.
- Sections that follow each other on the same light tone share one small gap at their join (`--section-s` on
  each side), not a full section gap on both sides, which reads as an empty band (the home page's What we make,
  How we work with you and At a glance, all white; Contact's two sections after its WhatsApp block, on the page
  colour).
