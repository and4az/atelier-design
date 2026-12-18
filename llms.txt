# Atelier design system (machine version)

For an agent asked to build something "in the style of design.andraz.co" (Atelier's look). This file is the whole system: read it top to bottom once, then build. Do not design a look of your own; every decision is already made below. The same content for people, with every component live: https://design.andraz.co in a browser.

Read this file itself, never a summary of it: `curl -s https://design.andraz.co/llms.txt` (a fetch tool that summarises loses the markup you must copy).

## Start here

1. **Get the kit** into a folder the page can load from (next to `index.html`, or the framework's static folder). Never hot-link it: the host is private, a deployed page could not reach it.
   ```sh
   mkdir -p atelier && cd atelier && curl -fsSO https://design.andraz.co/atelier-kit.zip && unzip -oq atelier-kit.zip && rm atelier-kit.zip && cd ..
   ```
   (No `unzip`: `python3 -m zipfile -e atelier-kit.zip .`)
   An app on the owner's Pi does not download it: its `atelier/` folder is written by `~/apps/design/sync-apps.sh` after every build (register the app in `~/apps/design/apps.list`), git-ignored, and loaded from `/atelier/…`.

   | file | what it is | you |
   |---|---|---|
   | `atelier.css` | tokens, fonts, reset and every component class, generated from Atelier | never edit |
   | `atelier.js` | `Atelier.*`: the icons and the behaviour / motion helpers, no dependencies | never edit |
   | `fonts/` | Inter 400 / 500, Source Serif 4 400 / 400 italic / 600 (woff2) | keep beside `atelier.css` |
   | `index.html` | the showcase: every component and state, live. `grep` it for a class to see real markup | read |
   | `DESIGN-SYSTEM.md` | this file | read |
2. **Every page starts like this** (paths relative to the page):
   ```html
   <!doctype html>
   <html lang="en">
   <head>
   <meta charset="UTF-8" />
   <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
   <meta name="color-scheme" content="light dark" />
   <meta name="theme-color" content="#f8f8f7" media="(prefers-color-scheme: light)" />
   <meta name="theme-color" content="#0f0f0e" media="(prefers-color-scheme: dark)" />
   <title>Page title</title>
   <link rel="preload" as="font" type="font/woff2" crossorigin href="atelier/fonts/inter-latin-400-normal.woff2" />
   <link rel="preload" as="font" type="font/woff2" crossorigin href="atelier/fonts/inter-latin-500-normal.woff2" />
   <link rel="preload" as="font" type="font/woff2" crossorigin href="atelier/fonts/source-serif-4-latin-400-normal.woff2" />
   <link rel="preload" as="font" type="font/woff2" crossorigin href="atelier/fonts/source-serif-4-latin-600-normal.woff2" />
   <link rel="stylesheet" href="atelier/atelier.css" />
   <link rel="stylesheet" href="page.css" />   <!-- your own layout rules: tokens only -->
   </head>
   <body>
   <!-- a skeleton from section 8 -->
   <script src="atelier/atelier.js"></script>
   <script>Atelier.wire()</script>
   </body>
   </html>
   ```
3. **Pick a page skeleton** in section 8 and copy it. **Take component markup** from section 7: same classes, same nesting, same order. Text always carries one `.t-*` class.
4. **Your own CSS** goes in your own file after `atelier.css` and uses tokens only (rule 1). A change to the look itself is a change to Atelier, not to your page.
5. **Before you say done**: section 11, in light, dark and at 390px.

- Framework (React, Vue, Svelte, Astro…): same stylesheet, same class names in your JSX; call `Atelier.wire(el)` after render or port the helper you need. No Tailwind, no component library, no CSS-in-JS, no icon package, no web-font service.
- Not here = not in the system. Compose it from tokens by section 8's rules, keep it plain, and tell the owner exactly what you added.
- The kit contains licensed icons (Nucleo UI): it may ship in a site or app, but never goes into a public repository.

## 0. The rules that make it Atelier

1. **Tokens only.** No raw colour, size, radius, duration, z-index or font size in app CSS or inline styles. Allowed literals: `0`, `50%`, `100%`, and the one breakpoint `767px`.
2. **Change the system, not the instance.** A visual tweak edits a token or shared class. Same-looking thing = same class. A one-off needs the owner's OK.
3. **Calm.** Hierarchy from type size, weight and spacing; never from boxes, colour, icons or shadows. If a screen feels empty, leave it empty.
4. **Three voices.** Sans (Inter) = interface and the user's words. Serif (Source Serif 4) = the agent's replies and the one big page title. Mono = code only.
5. **12 colours, 6 text styles, 1 radius, 7 spacing steps.** Nothing in between, nothing new without asking.
6. **Surfaces.** A real container (card, menu, panel, tray, input) = fill + 1px `--border` hairline. Small fills (hover, selection, bubble, chip, pill, badge, inline code) have no outline. One shadow exists: the menu's.
7. **One black primary button per view** (per screenful on a long page). Everything else is a ghost. No accent-coloured buttons.
8. **Never**: emoji in UI, tooltips, uppercase labels, gradients (except scroll fades), blur (except the ✕ over a photo), spinners, modals for questions, focus rings on text fields, sans weight above 500, new breakpoints.
9. **Motion says what changed and where it went.** 80 / 120 / 220 ms, transform and opacity, nothing loops while idle (section 6).
10. **Light and dark both, phone first.** Check every screen in light, dark and at 390px. Hover styles only inside `@media (hover: hover)`.
11. **Your defaults are wrong here.** Do not reach for: bold sans headings (600+), a hero larger than 36px, coloured or gradient buttons, pill buttons, card shadows, hover lift, `transition: all`, badges / pills / "New" tags, icon tiles, emoji bullets, stat rows in display type, full-width colour bands, alternating section backgrounds, centred body copy, lucide / heroicons / Font Awesome, Google Fonts, Tailwind classes, a second accent colour, dark-mode toggles in the page chrome (the OS decides; Atelier's one theme pick lives in its Settings → Appearance), cookie-cutter "Features / Testimonials / CTA" filler the owner did not ask for.

## 1. Colour (light / dark follow the OS; `data-theme="light|dark"` on any element forces one)

Atelier itself: its tokens hold dark once, as `:root[data-theme="dark"]`; a small `<head>` script sets `data-theme` before the first paint from the device's pick in Settings → Appearance (System · Light · Dark, System by default; localStorage `atelier:theme`). The kit adds the OS-following block, so a kit page without `data-theme` still follows the OS.

12 role colours in four groups. Surfaces are a ladder, lightest to darkest in light mode (in dark `--bg` is the darkest, the rest keep their order).

| token | light | dark | use |
|---|---|---|---|
| **Surfaces** | | | |
| `--bg-raised` | `#FFFFFF` | `#1e1e1d` | 1 · inputs only: composer, text fields, the tray |
| `--bg` | `#F8F8F7` | `#0f0f0e` | 2 · paper: canvas, sidebar, menus; the text of an inverted fill |
| `--bg-card` | ≈`#F2F2F1` | ≈`#20201E` | 3 · every card's fill, under 1px `--border`; hover on paper points here. Derived: `color-mix(--bg 50%, --bg-surface)` |
| `--bg-surface` | `#ededeb` | `#272725` | 4 · user bubble, selection highlight, tab pill, code block, inline code, prompt card, banner, image placeholder |
| `--bg-selected` | `#E4E4E1` | `#333331` | 5 · pressed; an open menu trigger; picked choice; text selection |
| **Text** | | | |
| `--fg` | `#1A1A19` | `#e7e7e5` | text; the inverted fill, focus ring, logo, unread dot |
| `--fg-muted` | `#7E7E7B` | `#8d8e8a` | meta, steps, placeholders, icons beside labels |
| **Lines** | | | |
| `--border` | `#E9E9E6` | `#242422` | every 1px border and divider |
| `--border-edge` | = `--border` | `#20201E` | the one exception: the line dividing a sidebar from the content, a step quieter in dark |
| **Signals, one job each** | | | |
| `--accent` | `#0023F5` | `#7ca4f9` | links, the drop zone, memory/skill events, the marked-for-later dot. Nothing else |
| `--danger` | `#C91C1F` | `#ef776b` | destructive labels and error text; the Contested claim pill. Never a fill behind text (the pill's 14% wash is the one exception) |
| `--done` | `#1D994A` | `#66c87e` | the finished tick of the 3×3 loader; the Verified claim pill. Nothing else |
| `--caution` | `#A85A12` | `#db9f5e` | kit only: the Unverified claim pill (fill `--caution-wash` = `#FF9A1F` at 16% light / 12% dark). Nothing else |
| `--claude` | `#D45D18` | `#f38856` | a working Claude Code loader. Nothing else |

- Paper at 40 %: every neutral sits on `--bg`'s warm hue with the chroma cut to 0.4 of the original paper (same lightness) — a hint of warm off-white, never full cream. No cool or pure greys, and no stronger tint than this: he reads a creamy canvas as AI-generated ("paper looks vibecoded", 5 Dec 2026).
- **Inverted** = `--fg` as the fill with `--bg` as the text: primary button, toast, a picked key. There is no separate "ink" colour.
- **Hover is a pointer, not a colour.** Two state tokens that a surface sets once (never per button):
  - `--bg-hover` (rows, text buttons, menu rows, choices) = one step down the ladder from the surface it is on: paper → `--bg-card`; a card sets it to `--bg-surface`; the bubble to `--bg-selected`.
  - `--hover-on` (icon buttons) = one step stronger on paper (`--bg-surface`); `--bg-selected` on any grey surface (bubble, code block, prompt card, banner).
  - The code block, prompt card and banner set only `--hover-on`, so a text button or choice row in them still takes paper's `--bg-hover`.
- Helpers: `--shadow-popover` (menus only: `0 4px 16px`, 8% black / 40% black), `--on-media` (55% black + 8px blur, the ✕ over a photo), `--drop-wash` (`--accent` at 6% / 9%), `--mask`.
- `<meta name="theme-color">` = `--bg` (`#f8f8f7` light, `#0f0f0e` dark). `::selection` = `--bg-selected`.

## 2. Type (six styles; nothing else sets `font-size`)

| class | font | size / line | weight | use |
|---|---|---|---|---|
| `.t-display` | serif | 36 / 44 | 400 | the one big title of a page, the greeting |
| `.t-reply` | serif | 17 / 25 (16 / 24 on laptops) | 400; bold and headings 600, same size | agent replies, the question on a prompt card |
| `.t-body` | sans | 16 / 22 (15 / 21 on laptops) | 400 | user messages, composer, card titles, sign-in |
| `.t-ui` | sans | 14 / 20 | 400; 500 = buttons, titles, selected row | rows, menus, buttons, steps, notes, labels inside content |
| `.t-meta` | sans | 12 / 16 | 400 | section labels, menu headings, counters, times. Never text you must read to decide |
| `.t-code` | system mono | 13 / 20 | 400 | code blocks, inline code, tool output |

- Fonts: Inter (400, 500) and Source Serif 4 (400, 400 italic, 600), self-hosted woff2, `font-display: swap`; preload the latin 400/500 and serif 400/600 files. Mono = `ui-monospace, SFMono-Regular, Menlo, Consolas`.
- Tracking: sans `-0.015em`, serif `-0.02em`, mono normal. Sentence case. Numbers that change use `font-variant-numeric: tabular-nums`.
- "Laptops" = 768–1600px wide (one media query on the tokens). The serif is always 1px larger than the sans so both read the same size.
- Touch and ≤767px: every text field is 16px (`--fs-field`; iOS zooms below 16).
- 14px is the smallest size for anything inside content. Big titles: `text-wrap: balance`, centred, `overflow-wrap: anywhere`.

## 3. Space, size, shape

- **Spacing** `--s1…--s7` = 4 · 8 · 12 · 16 · 24 · 32 · 48. Common uses: icon↔label gap 8 · card padding 12 / 16 · cards in a stack 8, in a grid 12 · list sections 24 apart · blocks in a conversation 32 (consecutive steps 12) · big title → its content 40 (`--title-gap`).
- **Controls**: `--control-h-sm` 24 (step rows, small icon buttons, a card's first line, letter key) · `--control-h` 32 (buttons, menu rows, header title, file chips) · `--row-h` 36 (list rows, text fields, choices, banner) · `--target` 44 (minimum finger area) · `--inline-h` 32 (an action inside a sentence, hung over the line) · `--btn-gap` 0 (two buttons side by side touch: their hover boxes meet) · `--btn-gap-filled` 8 (beside a filled primary). `--pad-x` 10 = inner side padding of ghost buttons, rows, titles (10 + 18 icon + 8 gap puts row text at 36); primary button and toast pad 14.
- **Icons**: `--icon` 18 · `--icon-sm` 12 (in an 18 slot) · `--icon-tab` 20 (phone tab bar only) · `--logo` 24 · `--dot` 4 · `--rail-dot` 8.
- **Radius**: `--r` 8 for everything (buttons, inputs, rows, menus, cards, toasts, code, images) · `--r-input` 12 only for the composer box, its tray, the drop zone and a bottom sheet's top corners · `--r-sm` 4 only for inline code, the letter key, skeleton bars, `<mark>` · `--r-pill` for dots, pills, scrollbar thumbs.
- **Lines**: `--line` 1px (all borders, dividers) · `--rule` 2px (blockquote rule) · `--drop-rule` 1.5px (drop-zone outline) · focus ring `2px solid --fg` at 2px offset, keyboard only (`:focus-visible`). Text fields show no ring or border change: the caret is the signal.
- **Layout**: `--sidebar-w` 240 (resizable 200–400, main pane never under 520) · `--column-w` 768 (the one centred content column) · `--gutter` 24, phones 16 · `--header-h` 48 · `--card-min` 280 · `--rail-w` 72 · `--label-w` 96 · `--login-w` 320 · `--menu-min-w` 160, `--menu-max-h` 360 · `--bubble-max` 85% · `--media-max` 240, `--thumb` 96 · `--tabbar-h` 56, `--tab-pill-w` 56.
- **Layers** (`z-index` only via these): raised 1 · sticky 2 (header, composer dock, tab bar) · handle 3 · chats 20 · menu 30 · sheet 40 · drop 50 · viewer 60 · toast 70.
- **Breakpoint**: only `max-width: 767px` (phone layout). Desktop-only CSS = `@media not all and (max-width: 767px)`. Heights use `var(--app-h, 100vh)` (the visible height), never bare `vh`.
- Scrollbars: thin, 8px, `--border` thumb, transparent track.

## 4. Icons

- **Nucleo UI, outline, 1.5px stroke, round caps and joins, `currentColor`, `fill="none"`**, on an 18 grid (regular) or 12 grid (chevrons, small ✕). Never scaled, recoloured per icon, or mixed with another set. The filled glyphs are Stop (an outline square reads as a checkbox) and the player's Play and Pause (solid media controls, everywhere a player is: glyph-18 media-play / media-pause).
- Use: `<i data-icon="name"></i>` (filled by `Atelier.wire()`), or `Atelier.icon(name)` for the svg string. It renders `<svg class="icon" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5">`; small = `class="icon icon-sm"`, `viewBox="0 0 12 12"`.
- Colour: `--fg-muted` beside a label; inherits the text colour in an icon-only button (muted, `--fg` on hover); `--accent` only on memory/skill event rows.
- **The whole set, by `data-icon` name** (← its Nucleo name). Nothing else exists; a missing icon means no icon, never another library. 18: plus · tasks ← face-robot-2 · kanban ← square-kanban · folder · folder-open · chats · copy · check · enter ← enter-key · more-horizontal ← dots · paperclip ← paperclip-2 · file · download ← download-4 · stop-download ← hand-2 · edit ← pen · x-lg ← xmark · memory ← brain · skill ← book-open · warning ← triangle-warning · stop ← fill-18 media-stop. Player only (kit addition): play ← media-play · pause ← media-pause · volume ← volume-up · mute ← volume-xmark · full-screen ← arrows-expand-diagonal · exit-full-screen ← arrows-reduce-diagonal. 12: chevron-right (disclosure, nav row) · chevron-down (pick, "Show more") · chevron-left (back) · x (remove).
- A new icon: same family, same stroke, from `~/assets/nucleo/ui`; ask the owner which numbered variant. Licence: at most 250 icons per project, private repos only.
- An app's own icons (ones the owner picked that the set lacks) go in the app's `icons.js`, loaded after `atelier.js` and before `Atelier.wire()`, in the kit's format `name: [grid, '<path …/>']` (18 or 12, the shapes only, no `<svg>`): `Object.assign(Atelier.ICONS, { upload: [18, '<path d="…"/>'] })`. Then `<i data-icon="upload"></i>` and `Atelier.icon('upload')` work like the kit's own. Never re-define a kit name.
- **App mark**: a ring + one letter (one circle-letter mark per app: Atelier = A), `--fg`, 24px (`Atelier.logo()`). Favicon = the mark on a flat `#F8F8F7` square. As the account button its ring can be a meter (`--bg-selected` track, used part in `--fg`).
- Status glyph (not an icon): the **3×3 loader** `span.loader > i × 9`: 3px cells, 1px gap, 1px corners. Working = cells twinkle · `.still` queued (dim) · `.done` green tick of four cells · `.error` nine solid red cells · `.claude` orange while working.

## 5. States (one rule each, for every interactive thing)

| state | look |
|---|---|
| hover (pointer only) | fill `--bg-hover` (rows, ghost buttons, menu rows, cards, file chips, titles, choices) · icon buttons: `--fg` on `--hover-on` · quiet triggers and step heads: text `--fg-muted` → `--fg`, no fill · primary: opacity .85 |
| pressed | fill `--bg-selected`; icon buttons, primary and logo also scale to .97, a grid card to .99; rows never scale; primary dims to ≈.72; a picture dims to .85. Outside the hover query, so a finger sees it |
| open (menu trigger) | keeps `--bg-selected` while its menu shows (`aria-expanded="true"`) |
| selected | list row: weight 500 on the list's ONE travelling `--bg-surface` highlight (`.sel-hl`); the row itself draws no fill. Inside a grey card: `--bg-selected` |
| focus-visible | 2px `--fg` ring, 2px offset (menu rows: inside, plus the hover fill). Never on text fields |
| disabled / pending | opacity .5, no hover, no click. Pending = `aria-busy="true"`, label one word + `…`, shown at least 400ms |
| working | label shimmers (`.shimmer`); a pulsing 4px `.dot` where there is no label; the 3×3 loader on cards |
| unread | 4px `--fg` dot at the row's right end (grows in, shrinks out) |
| error | `--danger` text; say what failed and what to do |

Hover-revealed controls (a row's "…", message actions, the ✕ on an attachment) are `opacity: 0` until hover or keyboard focus, and always visible on touch.

## 6. Motion (one system; `atelier.js` implements the DOM side)

| token | value | use |
|---|---|---|
| `--dur-fast` | 80ms | hover and press coming in |
| `--dur` | 120ms | hover going out, every exit, a menu opening |
| `--dur-in` | 220ms | every entrance, move, glide, disclosure, roll |
| `--dur-word` | 500ms | a streamed word fading in |
| `--loop` | 1.4s | the one working tempo |
| `--ease` | `ease-out` | colour changes and exits |
| `--ease-soft` | `cubic-bezier(.23, 1, .32, 1)` | movement and entrances (fast start, long settle) |
| `--ease-loop` | `ease-in-out` | loops that breathe |
| `--rise` 4px · `--press` .97 · `--press-card` .99 · `--check-from` .6 · `--o-pulse-min` .3 | | travel, pressed scales, grow-from scale, dimmest pulse |

**Rules**: only when something changed · nothing loops while idle · the more often seen, the smaller · entrances slower than exits · things that travel together share 220ms `--ease-soft` · transform and opacity only (plus colour for hover; the disclosure's grid rows and the highlight's size are the documented exceptions) · no springs, overshoot, blur or smooth scrolling · never on the first frame, on opening or rebuilding a view, in a hidden tab, or for a highlight the keyboard moves · JS reads times from the tokens · `prefers-reduced-motion`: all duration tokens are 0, `--rise` 0, press scales 1; a working label becomes `--fg` at weight 500.

| what | motion | time · curve | how |
|---|---|---|---|
| hover / press | fill or colour in; out slower | 80 in · 120 out · ease-out | built into every class |
| new block, new row, title, toast | fade + rise 4px | 220 · soft | `rise-in` (`.item.enter`); from JS `Atelier.rise(el)` |
| exit of the same | fade + 4px the other way (or in place) | 120 · ease-out | `rise-out` (`.out`); from JS `Atelier.exit(el, { lift: true })` (removes it; `keep: true` only hides) |
| page / view switch | new content fades in; old is gone at once | 220 · soft | `Atelier.fadeIn(el)` |
| label changes words | old leaves up, new rises in | 120 / 220 | `.swap` · `Atelier.swap(el, text)` |
| only a number changes | digits roll 8px, up when it grows | 120 / 220 | `.roll` (same helper) |
| menu | grows from scale .97 + fade out of the trigger's corner; closes by fading in place | 120 · soft / 120 · ease-out | `pop-in` · `Atelier.menu()` |
| unread dot, fresh check, tick | grows from .6 + fade; shrinks out | 220 · soft / 120 | `grow-in` / `grow-out` |
| attachment added | pops from .97 | 220 · soft | `.thumb` |
| expand / collapse | grid row 0fr → 1fr, content fades (out faster), chevron turns 90° or 180° | 220 · soft | `.disclose > div` · `Atelier.disclose()` |
| list reorder (FLIP) | moved rows glide; a jumping row passes over the others (`z` raised); new row rises; removed row fades in place | 220 · soft (leave 120) | `[data-flip]` · `Atelier.flip(root, mutate)` |
| selection | one highlight glides (transform + size); fades in place when it reappears | 220 · soft | `.sel-hl` · `Atelier.highlight(host)` |
| tab pill, Segmented pill | one pill slides (Segmented's also resizes) | 220 · soft | `.tab-glide`, `.segmented-glide` · `Atelier.chip(row, option)` |
| height of open content changes | the box glides to the new height (the one animated height) | 220 · soft | WAAPI `height` |
| loader → tick | grids cross-fade, tick squares grow in | 220 | `.loader-blend` |
| working label | a soft light (60% wide) sweeps left → right. The ONE working-label effect: never write another (no gradient text, no pulsing text) | 1.4s linear loop | `.shimmer` · `Atelier.shimmer(el)`; the label must be a box of its own, so the helper makes an inline `<span>` `inline-block` (in a framework, give the label `display: inline-block` yourself) |
| working dot, skeleton bar | opacity .3 ↔ 1 | 1.4s ease-in-out | `.dot`, `.skel-bar` |
| loader cells | twinkle .3 → 1 in a fixed scrambled order, two speeds | 1.4s and 2.1s | `.loader i` |
| streamed text | whole words, even pace (≥ 40 chars/s), each fades in | 500 · soft | `.fresh` · `Atelier.write()` |
| icon on hover | folder opens (path morph); robot blinks; kanban columns swap; once | 220 · soft / 440 | `[data-icon]` rules |
| meter ring | arc eases to the new value | 660 · soft | `.logo-used` |
| drop zone | fades in / out | 220 · soft / 120 | `.drop-zone`, `.out` |
| player knob | fades in on hover, focus or drag; out slower; the bar's fill follows the playhead with no easing | 80 in · 120 out | `.player-knob` |

List motion is cut (no animation) on the first paint, when the list shares no row with the last one, when more than 4 rows enter or leave, or more than 40 move. Loading placeholders appear only after 150ms and stay at least 400ms.

## 7. Components (copy the markup; key numbers under each)

Declarative pieces, filled by `Atelier.wire()`: `<i data-icon="name"></i>` icon · `<span data-loader="working|still|done|error"></span>` 3×3 status mark · `<span data-shimmer>Label…</span>` working label · `<span data-logo></span>` app mark · `<button data-copy="text">` copy with a check · `aria-controls` → a `.disclose` toggles · `aria-haspopup="menu"` → the `.menu` after it in its `.menu-wrap` opens · a `.sel-hl` glides to its box's selected row · `<video data-player>` / `<audio data-player>` → the player (section 7, Viewer).

**Show and hide** with the `hidden` attribute (`el.hidden = true | false`): the kit makes `[hidden]` beat every class's `display` (`.btn`, `.app`, `.onboard`, grids), so never write a per-class `[hidden]` rule or toggle `display` yourself. To animate it, `Atelier.rise(el)` shows and `Atelier.exit(el, { keep: true })` hides. Showing it again while it is still leaving is fine: `rise` calls the exit off and the block stays.

**Button** · 32 tall, `--r`, weight 500, gap 8, nowrap. With `href` use `<a>` with the same classes.
```html
<button type="button" class="btn primary t-ui">Save</button>                 <!-- inverted, padding 14; ONE per view -->
<button type="button" class="btn ghost t-ui">Cancel</button>                 <!-- no fill, padding 10 -->
<button type="button" class="btn ghost t-ui"><i data-icon="plus"></i>New project</button>
<button type="button" class="btn danger t-ui">Delete</button>                <!-- ghost, red text -->
<button type="button" class="btn ghost t-ui icon" aria-label="Copy"><i data-icon="copy"></i></button>   <!-- 32 × 32, muted glyph -->
<button type="button" class="btn ghost t-ui pick"><span class="ellipsis">Opus 5.5</span><i data-icon="chevron-down"></i></button>  <!-- quiet trigger: 400, muted, max 160 -->
Couldn’t load.<button type="button" class="btn ghost t-ui inline">Try again</button>  <!-- an action in a sentence: the ghost box hung over the line, no typed space (14 comes from the button) -->
<button type="button" class="btn ghost t-ui">Show more</button>               <!-- a plain ghost -->
<div class="prompt-actions"><button type="button" class="btn primary t-ui">Allow once</button><button type="button" class="btn ghost t-ui">Always allow</button><button type="button" class="btn danger t-ui">Deny</button></div>  <!-- a row: ghosts touch (--btn-gap 0), 8 beside the filled one (--btn-gap-filled) -->
<button type="button" class="btn ghost t-ui" aria-busy="true" disabled>Saving…</button>
```

**Segmented** (pick one of a few) · a row of `.t-ui` labels, each 44 tall (`--target`) padded 14 (`--pad-x` + 4); the pick sits on ONE grey pill (`--bg-surface`, 32 tall, `--r-pill`) that slides and resizes to it (`Atelier.chip(row, option)`; `.cut` = placed at once on the first paint). No track, no border, no hover fill. Atelier uses it for the Kanban phone chips (buttons with `aria-current`) and the Settings → Appearance theme switch (a radio group: `role="radiogroup"` + `role="radio"` `aria-checked`, one tab stop, arrow keys move and pick).
```html
<div class="segmented" role="radiogroup" aria-label="Theme"><span class="segmented-glide cut" aria-hidden="true"></span><button type="button" class="segmented-opt t-ui" role="radio" aria-checked="true">System</button><button type="button" class="segmented-opt t-ui" role="radio" aria-checked="false" tabindex="-1">Light</button><button type="button" class="segmented-opt t-ui" role="radio" aria-checked="false" tabindex="-1">Dark</button></div>
```

**Text field** · 36 tall, `--bg-raised`, 1px `--border`, `--r`, padding 12, no focus style (the caret is the signal). Placeholder + `aria-label`, no floating labels.
```html
<input class="field t-ui" placeholder="Search" aria-label="Search" />
<input class="field rename t-ui" value="Title" aria-label="Rename" />          <!-- in-place edit inside a .row or the header: border --fg-muted, text does not move -->
<textarea class="field area t-body" rows="1" placeholder="Reply…" aria-label="Message"></textarea>  <!-- borderless, auto-grows, lives inside a surface -->
```

**Sign-in / one centred task** · `.t-display` title, muted hint 12 below, form 320 wide 32 below, fields 12 apart, a reserved error line.
```html
<div class="onboard"><div class="onboard-col">
  <h1 class="t-display onboard-title">Sign in</h1>
  <p class="t-ui onboard-hint">Use the username and password you chose.</p>
  <form class="onboard-form">
    <input class="field t-body" placeholder="Username" aria-label="Username" />
    <input class="field t-body" type="password" placeholder="Password" aria-label="Password" />
    <div class="onboard-actions"><button class="btn primary t-ui"><span class="label-swap"><span>Sign in</span><span aria-hidden="true">Signing in…</span></span></button></div>
    <p class="t-ui danger onboard-err"></p>
  </form>
</div></div>
```

**Menu** · the only popover and the only shadow. `--bg`, 1px `--border`, `--r`, padding 4, min width 160, max height 360 then scrolls; hangs 4 from its trigger, stays 12 inside the window. Rows 32, padding 8. Keys: ↑ ↓ Home End, typeahead, Esc; focus returns to the trigger.
```html
<span class="menu-wrap">
  <button type="button" class="btn ghost t-ui" aria-haspopup="menu" aria-expanded="false">Options<i data-icon="chevron-down"></i></button>
  <div class="menu" aria-label="Options">
    <div class="menu-heading t-meta" role="presentation">Model</div>
    <button type="button" class="menu-item t-ui" role="menuitemradio" aria-checked="true"><span class="ellipsis">Opus 5.5</span><i data-icon="check"></i></button>
    <button type="button" class="menu-item t-ui" role="menuitemradio" aria-checked="false"><span class="ellipsis">Sonnet 5.5</span></button>
    <div class="menu-item menu-info t-ui" role="presentation"><span class="ellipsis">Used</span><span class="menu-meta">15%</span></div>
    <button type="button" class="menu-item t-ui divider" role="menuitem"><span class="ellipsis">Rename</span></button>   <!-- .divider = hairline above -->
    <button type="button" class="menu-item t-ui" role="menuitem"><span class="ellipsis">Move to</span><i data-icon="chevron-right"></i></button>
    <button type="button" class="menu-item t-ui danger" role="menuitem"><span class="ellipsis">Delete</span></button>
  </div>
</span>
```
- Confirm in place, never a dialog: replace the rows with `<div class="menu-q t-ui">Delete “Title”?</div>` → **Cancel first and focused** → the action (`.danger` only if destructive).

**Rows and lists** · 36 tall (44 on touch), `--r`, padding 10, gap 8, one line with ellipsis. Selected = weight 500 over the box's ONE `.sel-hl` (first child of the list box); the row itself draws no fill.
```html
<nav class="sidebar-list" aria-label="Chats"><span class="sel-hl" aria-hidden="true"></span>
  <section>
    <h2 class="group-h t-meta">Recent</h2>
    <div class="row selected"><button type="button" class="row-main t-ui"><span class="ellipsis">Pricing page copy</span></button>
      <span class="menu-wrap"><button type="button" class="btn ghost t-ui icon more" aria-label="More" aria-haspopup="menu" aria-expanded="false"><i data-icon="more-horizontal"></i></button><div class="menu" aria-label="Chat">…</div></span></div>
    <div class="row"><button type="button" class="row-main t-ui"><i data-icon="folder"></i><span class="ellipsis">Website</span><span class="row-dot" role="img" aria-label="Unread"></span></button></div>
    <div class="row-children"><div class="row"><button type="button" class="row-main t-ui"><span class="ellipsis">A child row</span></button></div></div>
    <button type="button" class="more-toggle t-ui"><span>Show 4 more</span><i data-icon="chevron-down"></i></button>
  </section>
</nav>
<!-- rows as a page's main content: 40 tall, .t-body, a right-aligned time column 72 wide -->
<section class="project-files">
  <h2 class="group-h t-meta">Files</h2>
  <div class="row"><button type="button" class="row-main t-body"><i data-icon="file"></i><span class="ellipsis">brief.pdf</span><span class="row-time t-meta">Yesterday</span></button></div>
</section>
```
- After changing which row is `.selected` (or which link has `aria-current="page"`): `Atelier.highlight(box)`. Reordering, adding, removing rows: give each `data-flip="key"` and wrap the change in `Atelier.flip(box, () => { … })`.
- `.row-children`: indent 24 with a 1px guide line. Lists show 3 recent then "Show N more" / "Show less".
- A sidebar list taller than its scroll box keeps "Show less" at the box's bottom edge: the button in a `.more-stick` wrapper (sticky, bottom 0, `--z-sticky`, `pointer-events: none` with `auto` on the button); while the list continues past it (`.stuck` on the scroll box) the wrapper takes the composer's fade (`margin-top: calc(var(--fade) * -1)` + `padding-top: var(--fade)`, `linear-gradient(transparent, var(--bg) var(--fade))`) instead of the box's bottom mask.

**Card** · `--bg-card`, 1px `--border`, `--r`, head padding 12 / 16. Line 1 (24 tall): an 18px glyph slot (icon, chevron or loader) + title + muted meta right. Line 2: one muted `.t-ui` line. Hover inside a card = `--bg-surface`.
```html
<!-- grid: the whole card is one button. auto-fill, min 280, gap 12 -->
<div class="cards">
  <div class="agent"><a class="agent-head t-ui" href="#"><span class="agent-top"><span class="agent-glyph"><i data-icon="folder"></i></span><span class="agent-goal t-body ellipsis">Website</span><span class="agent-meta t-ui">3 chats</span></span><span class="agent-line ellipsis">Updated yesterday</span></a></div>
  <div class="agent new-project"><button type="button" class="agent-head t-ui"><span class="agent-top"><span class="agent-glyph"><i data-icon="plus"></i></span><span class="agent-goal t-body ellipsis">New project</span></span><span class="agent-line ellipsis">A quiet card: muted until hover</span></button></div>
</div>
<!-- stack: gap 8. An expandable card's head is the disclosure -->
<div class="agents">
  <div class="agent">
    <button type="button" class="agent-head t-ui" aria-expanded="false" aria-controls="job-1">
      <span class="agent-top"><span class="agent-glyph chev"><i data-icon="chevron-right"></i></span><span class="agent-goal t-body ellipsis">Weekly backup</span><span class="agent-meta t-ui">in 12 min</span></span>
      <span class="agent-line ellipsis">Every Sunday at 19:00</span>
    </button>
    <div class="disclose" id="job-1" inert><div><div class="job-detail">
      <dl class="job-lines t-ui"><dt>Next run</dt><dd>Today 19:00</dd><dt>Last run</dt><dd>Sun 16 Nov · OK</dd></dl>
      <div class="prompt-actions"><button type="button" class="btn ghost t-ui">Pause</button><button type="button" class="btn danger t-ui">Delete</button></div>
    </div></div></div>
  </div>
  <div class="agent"><div class="agent-head t-ui"><span class="agent-top"><span class="agent-glyph" data-loader="working"></span><span class="agent-goal t-body ellipsis">A running card</span><span class="agent-meta t-ui">2m 14s</span></span><span class="agent-line ellipsis">Progress is elapsed time, never a step count</span></div></div>
</div>
```
- `.agent*` is the generic card (the name is historical). The head decides what the card is: `button.agent-head` acts or discloses · `a.agent-head` navigates · `div.agent-head` is plain information (no hover, no press).
- The glyph is optional: leave out `.agent-glyph` and both lines start at the card's edge. Line 2 is optional too.
- The title is one line (`.ellipsis`). A title that must be read whole (a question): `class="agent-goal t-body open"` instead of `ellipsis`; it wraps and the glyph stays on its first line. A line 2 that must wrap (a summary): `<span class="agent-line"><span class="open">…</span></span>`.
- Inside `.job-detail`: `dl.job-lines.t-ui` (label / value, 96px muted label column), or free text as `<p class="t-ui muted">`, then optional `.prompt-actions`.
- Time rail (a dated list): `.agents.rail` + `.agent.on` + `<span class="rail-dot"></span><span class="rail-time t-ui">19:00</span>` after the card's content. None on phones.

**Empty, failed, loading**
```html
<div class="agent state-card empty-state"><div class="state-text"><p class="state-title t-body">No tasks yet</p><p class="state-note t-ui">Ask Hermes to schedule a task.</p></div><div class="state-actions"><button type="button" class="btn primary t-ui">Schedule a task</button><button type="button" class="btn ghost t-ui">History</button></div></div>
<p class="state-note t-ui">No files in this project yet.</p>
<p class="state-note t-ui failed">Couldn’t load the files.<button type="button" class="btn ghost t-ui inline">Try again</button></p>
<div class="agent skel-card"><span class="skel-line"><span class="skel-bar"></span></span><span class="skel-line"><span class="skel-bar"></span></span></div>
```
- Empty state: title 500, muted sentence 4 below, buttons 16 below, centred, one grid card wide (full width on phones). Loading = the real shapes at real size (bars 12 tall, breathing), shown only after 150ms and for at least 400ms. Never a spinner.

**Prose** (articles, long copy, an agent's reply) · serif, no container. Blocks 16 apart, headings and bold 600 at the same size, links `--accent` with a 1px underline, quote with a 2px rule, tables in `.t-ui` with row hairlines (wide ones scroll inside `.tw`).
```html
<div class="reply t-reply md">
  <p>Here are <strong>two calmer directions</strong>; see the <a href="#">comparison</a> and <code>--s6</code>.</p>
  <h3>What changed</h3>
  <ul><li>One accent instead of three</li><li>No gradient behind the hero</li></ul>
  <blockquote>Hierarchy comes from type and spacing, not boxes.</blockquote>
  <div class="tw"><table class="t-ui"><tr><th>Option</th><th>Hero</th></tr><tr><td>A</td><td>Serif, centred</td></tr></table></div>
  <div class="codeblock"><div class="codeblock-head"><span class="t-ui">css</span><div class="msg-actions"><button type="button" class="btn ghost t-ui icon" aria-label="Copy" data-copy=".hero { }"><i data-icon="copy"></i></button></div></div><pre class="t-code"><code>.hero { }</code></pre></div>
</div>
```
- Sans text inside `.md` (`.t-ui`, `.t-body`): set `strong` back to weight 500 (Inter ships 400 and 500 only). Code: `--bg-surface`, no syntax colours.
- **Claim pill** (kit addition: the status of a fact in research or an article, the only coloured label in the system): right after the sentence, before its citations.
```html
<li>Only 4 of 13 apps put an FAQ on the page. <span class="claim verified t-meta">Verified</span><sup><a href="#src8">8</a></sup></li>
<!-- <span class="claim unverified t-meta">Unverified</span> · <span class="claim contested t-meta">Contested</span> · <span class="claim fast t-meta">Fast</span> -->
```
  A tinted chip: 12/16 `.t-meta`, weight 500, padding 0 4, `--r-sm` corners, 4 after the sentence. The word in its colour on a 14% wash of it: Verified `--done`, Unverified `--caution` on `--caution-wash`, Contested `--danger`, Fast `--fg-muted`. One word, sentence case. Never for other statuses (Running, Failed): those stay plain words.

**Conversation** (chat with an agent) · blocks `.item` 32 apart (`.g1` = 12 for consecutive steps); a new block gets `.enter`.
```html
<div class="item"><div class="user-wrap">
  <div class="user t-body"><div class="user-text">Make the landing page calmer.</div></div>
  <div class="msg-actions"><time class="msg-time t-meta muted">Today 14:05</time><button type="button" class="btn ghost t-ui icon" aria-label="Copy" data-copy="…"><i data-icon="copy"></i></button></div>
</div></div>
<div class="item"><div class="step">
  <button type="button" class="step-head t-ui" aria-expanded="false" aria-controls="s-1"><span class="chev"><i data-icon="chevron-right"></i></span><span class="ellipsis">Read the page’s styles · 2m 14s</span></button>
  <div class="disclose step-body" id="s-1" inert><div><p class="step-text t-ui">Detail text.</p></div></div>
</div></div>
<div class="item g1"><div class="step"><div class="step-head t-ui static"><span class="chev-gap"></span><span class="ellipsis" data-shimmer>Searching the web</span></div></div></div>
<div class="item"><div class="reply-wrap"><div class="reply t-reply md"><p>The reply, in the serif voice.</p></div>
  <div class="msg-actions"><button type="button" class="btn ghost t-ui icon" aria-label="Copy" data-copy="…"><i data-icon="copy"></i></button></div></div></div>
```
- User bubble: right-aligned `--bg-surface`, `--r`, padding 12 / 16, fits its text up to 85%; over 12 lines it folds (`.user-text.folded` + `button.btn.ghost.t-ui.user-fold` "Show more"). Status inside the bubble: `<div class="t-ui user-status">Queued</div>`; failed: `.danger` + `.btn.ghost.inline` actions, their boxes touching (`--btn-gap` 0), no `·`; queued: `Queued` + a `.btn.danger.inline` Cancel. Pictures above the bubble: `div.user-files > button.media.media-lg > img`.
- Step row = everything that is not the reply: 24 tall, muted, detail indented 26 (`p.step-text.t-ui` or `pre.step-code.t-code`, max 240 tall). Failed = `.step-head.danger`. Consecutive steps fold into one group row "label · 2m 14s".
- A question from the agent is an inline card, never a modal:
```html
<div class="prompt" role="group" aria-label="Question">
  <div class="prompt-title t-reply">Which direction should I build first?</div>
  <div class="choice-list" role="radiogroup">
    <button type="button" class="choice t-body on" role="radio" aria-checked="true"><span class="choice-key t-ui">A</span><span class="choice-label">Serif and centred</span><span class="choice-tag t-ui">Recommended</span></button>
    <button type="button" class="choice t-body" role="radio" aria-checked="false"><span class="choice-key t-ui">B</span><span class="choice-label">Sans and left-aligned</span></button>
    <div class="prompt-actions"><button type="button" class="btn primary t-ui">Confirm</button></div>
  </div>
</div>
```
- File chip: `<a class="file-link t-ui" href="…"><i data-icon="file"></i><span class="ellipsis">brief.pdf</span></a>` (32 tall, 1px border). Image: `button.media > img` (`--r`, max 240).

**Viewer** (a picture, video, sound, PDF, web page or text file, full window) · fixed over everything (`--z-viewer`), `--bg`, a 48 bar (name muted, then icon buttons Download and Close), content inside padding 48 / 24 / 24, centred.
```html
<div class="viewer" role="dialog" aria-modal="true" tabindex="-1" aria-label="sidebar.png">
  <div class="viewer-bar"><span class="t-ui ellipsis">sidebar.png</span>
    <a class="btn ghost t-ui icon" href="sidebar.png" download aria-label="Download"><i data-icon="download"></i></a>
    <button type="button" class="btn ghost t-ui icon" aria-label="Close"><i data-icon="x-lg"></i></button></div>
  <img src="sidebar.png" alt="" />                              <!-- fits the box, --r -->
  <!-- or one of:  <video src="clip.mp4" data-player></video>          the player (below), as wide as the picture
                   <audio src="note.m4a" data-player></audio>          the player as a 768 card with the waveform
                   <iframe src="brief.pdf" title="brief.pdf"></iframe>   a PDF or a web page: fills the box, --bg-raised + 1px --border, --r
                   <p class="viewer-note t-ui">Couldn’t play this video. Download it to watch.</p>   failed or no preview -->
</div>
```
- Text and documents: `class="viewer doc"`, then `<div class="viewer-page t-ui">` (768 wide, padding 24, `--bg-raised`, hairline; `.viewer-page.md` for rendered Markdown, `pre.viewer-page.viewer-text.t-code` for plain text); the page scrolls under the fixed bar.
- Opens with no animation (it is a new view: the old one is gone at once). The page behind gets `inert`; Esc and Close shut it; focus returns to the thing that opened it; ← → may step to the neighbours (the player's scrub bar keeps ← → for itself while it has focus). A click on the empty backdrop closes a picture. Closing removes the player, which stops it.
- **Player** (every video and sound, in the viewer or anywhere else; never the browser's own `controls`): write `<video src="…" data-player></video>` or `<audio src="…" data-player></audio>` and call `Atelier.wire()`, or call `Atelier.player(el)` yourself (returns `{ el, media, toggle, destroy }`). It builds:
```html
<div class="player video">                                     <!-- .player.audio for a sound: no stage, the row is the card -->
  <div class="player-stage"><video src="clip.mp4" playsinline preload="metadata"></video></div>
  <div class="player-bar">
    <button type="button" class="btn ghost t-ui icon player-play" aria-label="Play"><i data-icon="play"></i></button>
    <div class="player-seek" role="slider" tabindex="0" aria-label="Seek" aria-valuetext="0:12 of 1:04">
      <span class="player-track"><span class="player-done"></span></span><span class="player-knob"></span></div>
    <span class="player-time t-meta" aria-hidden="true"><span>0:12</span> / <span>1:04</span></span>
    <button type="button" class="btn ghost t-ui icon player-mute" aria-label="Mute"><i data-icon="volume"></i></button>
    <div class="player-vol" role="slider" tabindex="0" aria-label="Volume" aria-valuetext="100%">
      <span class="player-track"><span class="player-done"></span></span><span class="player-knob"></span></div>
    <button type="button" class="btn ghost t-ui icon player-full" aria-label="Full screen"><i data-icon="full-screen"></i></button>
  </div>
</div>
```
  - One row of 32 controls (36 on touch): Play / Pause in `--fg` (the main control, like Send; icon and label swap at once), the scrub bar (fills the room, `--s2` either side), time / length in `.t-meta` muted with tabular figures, Mute / Unmute, a 72 volume bar, Full screen (video only; hidden where the browser cannot). The volume bar is left out on touch (the phone's buttons) and when it would leave the scrub bar under 216 (3 × `--rail-w`); `.player.narrow`.
  - Scrub bar: a 4 high rail in `--bg-selected` filling with `--fg` as it plays; the volume bar fills with `--fg-muted` (the quieter one). A sound draws its **waveform** instead (like a voice note): 2 px bars 2 apart, 24 high at most, `--fg-muted`, turning `--fg` as it plays; the kit reads the loudness from the file in the browser (same origin, up to 16 MB) or from `data-peaks="0.2,0.8,…"` (0–1 numbers, any count); until then the bars are a flat 2 px line. A 12 `--fg` knob fades in on hover, keyboard focus and drag (always shown on touch).
  - Video: on the page as wide as its picture (at least 320, at most the box), `--r`, `--bg-surface` until the first frame; the row `--s2` under it, as wide as the video; the pair is centred and a big video shrinks to fit. Click the video = play / pause, double-click = full screen (the whole player goes full screen on `--bg` with padding 24; the row stays). iPhone: full screen is the system's own player (the only way it allows).
  - Sound: a 768 card (`--bg-raised`, 1px `--border`, `--r`, padding 7 → 48 tall; 52 on touch) holding the row.
  - Keys: Tab reaches each control. Scrub bar: ← → 5 s, ↑ ↓ too, Page Up / Down 30 s, Home / End. Volume: ← → 10 %, Home = silent, End = full. Anywhere in the player: Space or K play / pause (Space on a focused button presses that button), M mute, F full screen.
  - States: loading = time `0:00 / 0:00`, the rail empty, the video box `--bg-surface` · playing (Pause shown) · paused · ended (Play shown; Play starts again from the top) · muted (`mute` icon, volume bar empty) · failed = the player turns into the `.viewer-note` line ("Couldn’t play this video. Download it to watch." / "Couldn’t play this sound. Download it to listen.") and fires a bubbling `playerfail` event. Never autoplays with sound. The playhead is redrawn every frame only while playing; nothing runs while paused.
- Video, sound (the player) and iframe are a kit addition (part 7 of `atelier.css`, `Atelier.player` in `atelier.js`); Atelier itself shows pictures and its own PDF pages.

**Composer** (the message box) · `--bg-raised`, 1px `--border`, `--r-input` 12, padding 8; grows to 8 lines then scrolls.
```html
<div class="composer-stack">
  <div class="composer">
    <div class="composer-field">
      <textarea class="field area t-body" rows="1" placeholder="Reply…" aria-label="Message"></textarea>
      <button type="button" class="btn ghost t-ui icon send" aria-label="Send"><i data-icon="enter"></i></button>
    </div>
  </div>
  <div class="composer-row">
    <button type="button" class="btn ghost t-ui icon attach" aria-label="Attach files"><i data-icon="paperclip"></i></button>
    <button type="button" class="btn ghost t-ui pick"><span class="ellipsis">Opus 5.5</span><i data-icon="chevron-down"></i></button>
    <span class="grow"></span><span class="t-meta muted">62%</span>
  </div>
</div>
```
- Docked under a conversation: wrap it in `div.composer-wrap` after `.scroller` (section 8). Attachments: `div.thumbs` inside `.composer` before the field (images 96 × 96, files as chips, ✕ = `button.thumb-x`).

**Feedback**
```html
<div class="banner t-ui"><span class="dot"></span> Reconnecting…</div>      <!-- one centred line on --bg-surface, ≥ 36 tall; pushes the page down -->
<script>Atelier.toast('Saved to Downloads'); Atelier.toast('Couldn’t save', true)</script>
```
- Toast: inverted, text only, one at a time, 3s (failure 5s), bottom centre. Only for a result the screen would not show otherwise. Errors that belong to a place are written in that place (`.danger` text).

**Phone tab bar** (apps with 2–5 destinations; replaces the sidebar ≤767px) · 56 tall, icon only, the current tab on a 56 × 36 pill that slides.
```html
<nav class="tabbar" aria-label="Main" style="--tab-i:0;--tabs:3"><span class="tab-glide" aria-hidden="true"></span>
  <button type="button" class="tab" aria-label="Chats" aria-current="page"><span class="tab-pill"><i data-icon="chats"></i></span></button>
  <button type="button" class="tab" aria-label="Projects"><span class="tab-pill"><i data-icon="folder"></i></span></button>
  <button type="button" class="tab" aria-label="Tasks"><span class="tab-pill"><i data-icon="tasks"></i></span></button>
</nav>
```
- The root gets `class="app has-tabs"`; on tap: `Atelier.tab(bar, index)` and move `aria-current`. It shows only ≤767px; keep it in the markup always.

**`Atelier.*` at a glance**: `wire(scope?)` · `icon(name)` → svg string · `loader(state, tone?)` → markup · `logo(pct?)` · `toast(text, failed?)` · `menu(trigger, pop, { align })` / `closeMenu()` · `disclose(body, open)` · `swap(el, text)` (a label changes words; a lone number rolls) · `shimmer(el, text?, on?)` · `highlight(box)` · `flip(box, mutate)` · `fadeIn(el)` (a view you switched to) · `rise(el)` (a block added after first paint; unhides it) · `exit(el, { lift, keep })` → promise (a block leaving, then removed or hidden) · `tab(bar, i)` · `chip(row, chip)` · `write(el, text)` (streamed text) · `copy(btn, text)` · `token(name)`, `tokenPx(name)`, `tokenMs(name)`.

## 8. Pages

Everything lives in ONE centred column, `--column-w` 768, inside the shell below. The window's top bar is the only thing at the window's edges. No full-width bands, no second column of content, no hero image unless the owner supplies one.

**A. Site, landing page, article, docs, settings** (no sidebar)
```html
<div class="app"><div class="pane"><main class="main">
  <header class="header"><div class="header-in">
    <a class="title t-ui" href="#top">Product name</a>
    <span class="pg-grow"></span>
    <a class="btn ghost t-ui pg-wide-only" href="#pricing">Pricing</a>
    <a class="btn ghost t-ui" href="#docs">Docs</a>
  </div></header>
  <div class="scroller"><div class="col" id="top">
    <section class="pg-hero">
      <h1 class="t-display">One calm sentence that says what it is</h1>
      <p class="t-body">One muted sentence that says who it is for.</p>
      <div class="pg-actions"><a class="btn primary t-ui" href="#start">Get started</a><a class="btn ghost t-ui" href="#how">How it works</a></div>
    </section>
    <section class="pg-sec" id="how">
      <h2 class="t-body">Section heading</h2>
      <p class="t-ui">One muted sentence under it.</p>
      <div class="cards">…cards (section 7)…</div>
    </section>
    <section class="pg-sec">
      <h2 class="t-body">Longer copy</h2>
      <div class="t-reply md"><p>Paragraphs, lists, quotes and tables in the serif voice.</p></div>
    </section>
    <footer class="pg-foot t-meta"><span>© 2026 Name</span><a class="btn ghost t-meta" href="#">Privacy</a></footer>
  </div></div>
</main></div></div>
```
`page.css` for it (copy as is; tokens only):
```css
.header::before { background: linear-gradient(var(--bg) calc(100% - var(--s3)), transparent); } /* links sit in the bar: solid behind them, then the fade */
.pg-grow { flex: 1; }
.pg-hero { display: flex; flex-direction: column; align-items: center; padding-top: var(--s7); text-align: center; }
.pg-hero > h1 { text-wrap: balance; }
.pg-hero > p { margin-top: var(--s3); color: var(--fg-muted); text-wrap: balance; }
.pg-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--s2); margin-top: var(--s6); }
.pg-sec { padding-top: var(--s7); }
.pg-sec > h2 { font-weight: 500; }
.pg-sec > h2 + p { margin-top: var(--s1); color: var(--fg-muted); }
.pg-sec > h2 ~ :is(.cards, .agents, .md, .tw, form, dl, img, .codeblock) { margin-top: var(--s4); }
.pg-sub { padding: var(--s5) 0 var(--s2); color: var(--fg-muted); font-weight: 400; }             /* h3.t-meta: a small label above a group */
.pg-form { display: flex; flex-direction: column; gap: var(--s3); max-width: var(--login-w); }
.pg-form > .btn { align-self: flex-start; }
.pg-form-msg { min-height: var(--lh-ui); color: var(--fg-muted); }                                 /* always there, so nothing jumps; add .danger for an error */
.pg-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s2) var(--s4); margin-top: var(--s7); padding-top: var(--s5); border-top: var(--line) solid var(--border); color: var(--fg-muted); }
.pg-img { border-radius: var(--r); background: var(--bg-surface); }
@media (max-width: 767px) { .pg-wide-only { display: none; } }
```

| you need | use |
|---|---|
| the page's title (one per page) | `h1.t-display`, centred, balanced |
| a sentence under the title | `p.t-body`, muted, 12 below |
| the main action | ONE `.btn.primary` per screenful: the hero's main action; a form's submit further down may be primary too (never two in sight together). Everything else `.btn.ghost`; an action inside a sentence `.btn.ghost.inline` (no blue text-link buttons; blue is for links in text) |
| a section | `section.pg-sec`: `h2.t-body` (500) + one muted `p.t-ui`; sections 48 apart |
| a small label above a group | `h3.pg-sub.t-meta`, or `h2.group-h.t-meta` above rows |
| features, products, links, plans | `.cards > .agent`: title + ONE muted line; an 18px icon only if the set has the right one |
| things with details, FAQ, steps | `.agents > .agent` with a disclosure head; a FAQ: wrapping title, no line 2, the answer as `p.t-ui.muted` in `.job-detail` |
| a list of items, files, links | `.row` list under a `.group-h` |
| facts, specs, prices, key / value | `dl.job-lines.t-ui`, or a `table.t-ui` in `.md > .tw` |
| paragraphs, an article, a quote | `div.t-reply.md` (testimonial = its `blockquote`) |
| a form | `form.pg-form` (below): `input.field.t-body` 12 apart, placeholder + `aria-label`, the button under them, one reserved message line |
| a picture, a screenshot | `img.pg-img`, full column width at most; no shadow, no frame |
| a number, a status, a tag | plain text: `.t-ui` or `.t-meta`, muted, joined with " · ". No badges, no pills, no big stats, no status colours (`.danger` only for a failure: "Not running"). One exception: the status of a claim in an article is a claim pill (section 7, Prose) |
| tags or facts of one item | `dl.job-lines.t-ui`: `<dt>Tags</dt><dd>calm · serif · landing page</dd>`; a filter by tag is a menu of `menuitemcheckbox` rows |
| progress of a long job (an upload) | the working label + the number: `<span data-shimmer>Uploading…</span> <span class="t-ui muted"><span>2</span> of 5 · <span>56%</span></span>`, each number in its own span, changed with `Atelier.swap(span, '57%')` (one number per span rolls); a failure in place as `.danger` text, or `Atelier.toast(text, true)` when it has no place. No progress bar |
| numbered steps (how to do something) | `dl.job-lines.t-ui` with `<dt>1</dt><dd>Open WhatsApp…</dd>`, or an `ol` inside `.md` |
| a picture, video, PDF or page opened big | the viewer (section 7) |
| a video or a sound anywhere (a voice note, a clip on a page) | the player: `<video data-player>` / `<audio data-player>` (section 7, Viewer). Never the browser's `controls` |
| a notice | `.banner.t-ui` at the top, or `p.state-note.t-ui` in place |
| navigation | 1–3 ghost links in the bar (hide extras on phones with `.pg-wide-only`); more than that needs skeleton B |
| the brand | the name as `a.title.t-ui` in the bar. The ring-and-letter mark is per product and comes from the owner |

A form on such a page (sign-up, contact):
```html
<form class="pg-form" novalidate>
  <input class="field t-body" type="email" placeholder="you@example.com" aria-label="Email address" />
  <button type="submit" class="btn primary t-ui"><span class="label-swap"><span>Join the waitlist</span><span aria-hidden="true">Joining…</span></span></button>
  <p class="t-ui pg-form-msg" aria-live="polite"></p>
</form>
```
- Pending: `disabled` + `aria-busy="true"` on the button and move `aria-hidden` to the other label (the button keeps its width), for at least 400ms. Error: the message line gets `.danger` and says what is wrong and what to do. Success: say it in the same line; no toast, no modal.

**B. App, tool, dashboard** (sidebar; tab bar on phones)
```html
<div class="app has-tabs">
  <aside class="sidebar" aria-label="Navigation">
    <div class="sidebar-top"><span class="sel-hl" aria-hidden="true"></span>
      <a class="btn ghost t-ui side-nav" href="#" aria-current="page"><i data-icon="chats"></i>Chats</a>
      <a class="btn ghost t-ui side-nav" href="#"><i data-icon="folder"></i>Projects</a>
    </div>
    <nav class="sidebar-list" aria-label="Recent"><span class="sel-hl" aria-hidden="true"></span>…rows (section 7)…</nav>
    <div class="sidebar-foot"><button type="button" class="btn ghost brand-btn" aria-label="Account"><span data-logo></span></button></div>
  </aside>
  <div class="pane"><main class="main">
    <header class="header"><div class="header-in"><button type="button" class="title t-ui">Page or item name</button></div></header>
    <div class="scroller"><div class="col">…content…</div></div>
    <!-- optional dock: <div class="composer-wrap">…composer…</div> -->
  </main></div>
  <nav class="tabbar" aria-label="Main">…tabs (section 7)…</nav>
</div>
```
- Sidebar 240, paper, 1px right border, hidden ≤767px (the tab bar takes over). The bar is 48 tall and floats: content scrolls under it. `.col` = the 768 column with padding 72 / 24 / 32.
- **List page** (Tasks, Projects): no bar title. Inside `.scroller`:
  ```html
  <div class="greeting-box tasks-box list-head"><h1 class="greeting t-display">Projects</h1></div>
  <div class="col page-lists"><div class="jobs">
    <section><h2 class="group-h t-meta">Today · 2 of 4 done</h2><div class="agents">…cards…</div></section>
  </div></div>
  ```
  The label is optional (then the cards go straight into `.col.page-lists`, as `.agents` or `.cards`); either way the first card sits 60 under the title.
- **Start page**: a big serif greeting + a 3-line composer, the pair vertically centred, 40 between them (`--title-gap`).
- **Detail page**: the bar's left holds only the name (`button.title.t-ui`, renames in place); in a parent: `button.title.crumb.t-ui` + `span.crumb-sep.t-ui` "/" + the name.
- **Viewer** (file, image, video, page): section 7. Full window on `--bg`, a 48 bar (name muted, Download, Close), Esc closes, focus returns to the opener. Several pictures on the page: ← / → (and a sideways swipe on touch, at fit zoom) step through them in place, no wrap, no new controls; the neighbours are preloaded. Video and sound play in the kit's player (`data-player`), never with the browser's controls.

**C. One centred task** (sign-in, confirm, 404): `div.onboard > div.onboard-col` from section 7, alone in `<body>`.

The shell scrolls inside `.scroller` (the page itself never scrolls). In-page links (`href="#id"`) work. A print-style document that must scroll as a whole: `html, body { height: auto }` and no `.app`.

## 9. Phone and touch

- **Phone details**: the tab bar sits `--tabbar-foot` (home-indicator inset + 8) up from the edge; the logo is 28 (`--logo`); on touch every menu's rows read 16 (`--fs-field`), one menu look everywhere.
- **Bottom sheet** (Atelier `Sheet.tsx`; phones only, e.g. a step group's steps): what expands in place on desktop opens as a sheet on a phone. `.sheet-wrap` (fixed, `--z-sheet`) holds `.sheet-scrim` (`--scrim`: warm black 32% light / black 56% dark, fades in) and `.sheet` at the bottom edge: `--bg-raised`, `--r-input` top corners, content-sized up to `--sheet-max-h` (visible height less 48), `env(safe-area-inset-bottom)` under it. Inside: `.sheet-grip` (36 × 4 pill, `--bg-selected`), `.sheet-head` (48: `.sheet-title` t-body 500 `--fg`, centred, no close button), `.sheet-body` (gutter sides, scrolls, `overscroll-behavior: contain`; content at `--fs-body`). Slides up via `@starting-style` (`--dur-in`, `--ease-soft`), out on close (`--dur`). Closes on a scrim tap, Esc, system back, or a drag down (1:1, `.dragging` = no transition; past 25% of its height or a flick closes, less springs back). `role="dialog"` `aria-modal`, `aria-labelledby` the title, focus in and back to the opener, the page behind `inert`.

- ≤767px: no sidebar; `nav.tabbar` with icon-only tabs (20px, muted; current `--fg` on a 56 × 36 `--bg-surface` pill that slides), 56 tall + safe area, `--bg`, no line. A detail page has no tab bar: a boxed Back button (control height, `--bg-raised`, 1px border, `chevron-left`) top left.
- `pointer: coarse`: **one control size**: buttons, menu rows, header title = 36. Smaller controls get an invisible 44 hit area (`::after { inset: var(--hit) }`), never a bigger box; neighbours' areas meet at the seam, never overlap. Sidebar and main list rows 44; step rows stay 24; cards keep 8 gaps.
- Risky pairs sit further apart on touch: Allow / Deny and Cancel / Send 12, a menu's Cancel / Delete 8.
- Side margin 16 (the input box keeps 24). A list page's big title (`.greeting-box.list-head`) sits in the middle of the free space above its list: 80 above, 80 below.
- Never focus a field automatically on touch (the keyboard must not pop up). Return makes a new line; the Send button sends.
- `touch-action: manipulation` everywhere; no tap highlight; safe-area insets on the tab bar, sidebar foot and dock.

## 10. Copy

- Sentence case, short, verbs: "New chat", "Sign in", "Copy", "Try again". One verb per action across the app.
- Failure = what failed, then what to do: "Couldn’t delete the chat. You’re offline." Empty = what is missing + the next step.
- Pending = one word + `…` (the single character): "Sending…", "Saving…".
- Confirm names the thing: Delete “Title”? → Cancel / Delete.
- Times: "Today 14:05", "Tomorrow 09:00", "Sun 19:00", "in 12 min"; durations "2m 14s". Meta joins with " · ".
- Placeholders are conversational. Icon-only buttons have an `aria-label`. Typographic quotes and apostrophes (“ ” ’).

## 11. Before you say done

- [ ] `atelier.css` and `atelier.js` untouched; the kit folder is in the project, nothing loads from design.andraz.co.
- [ ] No raw values in your CSS or inline styles: every colour, size, radius, time is a token; every text has one `.t-*` class.
- [ ] Built from the classes above; anything new is composed from tokens and named to the owner.
- [ ] One primary button at most; no emoji, tooltip, uppercase label, badge, extra shadow, new colour, new font weight or size.
- [ ] Sans never above weight 500; serif only for `.t-display` and `.t-reply`.
- [ ] Hover, pressed, focus-visible, disabled, pending, empty, failed and loading states exist where the thing can be in them.
- [ ] State changes animate with the tokens; nothing moves on first paint; reduced motion still works.
- [ ] Looked at in light, dark and 390px wide: no sideways scroll, text fields 16px on touch, finger targets ≥ 44 through hit areas.
- [ ] Measured, not eyeballed: gaps and sizes read with `getBoundingClientRect` match the tokens.
- [ ] Icons: only the set in section 4, through `data-icon`. A missing icon means no icon.
