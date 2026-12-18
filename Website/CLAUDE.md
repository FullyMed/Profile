# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repository.

**Keep this file and [README.md](README.md) up to date.** Whenever a change adds, removes, or
restructures anything described below (a section, a language file, a CSP host, the deploy
config, a new asset), update both files in the same change - don't let them drift from the code.

## What this is

A static, multi-language personal portfolio site for Maximilliano Felix (傅忠明), deployed on
Netlify. There is no build step, no framework, and no package manager - every page is a
self-contained HTML file styled with the Tailwind Play CDN.

## Writing style

No em dashes (Unicode U+2014) anywhere in this project - not in page copy, not in `CLAUDE.md`/
`README.md`, not in code comments. Use a hyphen, a comma, or rephrase the sentence instead. The
user had every em dash in the project removed on 2026-09-29; don't reintroduce them in new
content or edits.

Since 2026-12-18 this also covers the résumés, en dashes, and spaced hyphens used as dashes, in
anything a visitor or employer reads. Write date ranges with a word ("May 2025 to Present",
2025年5月至今, "sampai"; 〜 in Japanese and ~ in Korean) and use " | " between a name and a title or
company. Run the Humanizer and Stop Slop skills on every new or edited piece of copy, résumés
included.

All site copy (the 5 language pages, `privacy.html`, `terms.html`, `404.html`) and `README.md`
got a plain-writing pass on 2026-10-15 using the Humanizer and Stop Slop skills. New or edited
copy should match it:

- First person, plain and specific. "I build web and mobile apps", not "Building digital
  products". Name the real thing (FoodPanda orders, ARC applications, 218 games) instead of
  abstractions ("operations", "solutions", "competencies").
- Avoid the usual AI tells: "showcase", "comprehensive overview", "career journey",
  "bridging cultures", "passionate", "leverage", "ensuring...", "-ing" tails that add fake depth,
  "not X, it's Y" contrasts, forced groups of three, filler adverbs ("fully", "seamlessly"),
  and stacked buzzwords in one sentence.
- Don't invent facts to add color (reply times, stats, motives, achievements). Use only what's
  already on the site, in the résumés, or what the user says.
- Translations are written natively in each language, not translated word for word from
  English, and follow the same rules (no "全面展現", "Gambaran lengkap", "総合的にご紹介" style
  filler).
- The Privacy Policy and Terms use "I", not "we" - it's a one-person site.
- The tagline (hero, footer and the preview image) is "Computer Science Student & Web Developer", written natively per language
  (資訊工程學系學生・網頁開發者, Mahasiswa Ilmu Komputer & Pengembang Web, 情報工学専攻の学生・Web開発者,
  컴퓨터공학 전공생 · 웹 개발자). The user approved it on 2026-12-04 in place of "Builder, Educator &
  Cross-Cultural Communicator"; ask before changing it again. Page titles use it too, shortened on
  the English ("CS Student & Web Developer") and Indonesian pages to stay under 60 characters.

## Git workflow

**The user commits and pushes themselves.** Never run `git commit` or `git push`, open PRs, or
offer to commit ("want me to commit this?") unless the user explicitly asks in that turn. Leave
finished changes in the working tree and summarize what changed so they can review and commit.
Pushing to `main` auto-deploys to Netlify (see "Deployment"), so deploys are the user's call too.

## Open items (as of 2026-12-18)

Done on the user's word, 2026-12-18: the contact form was tested on the live site with email alerts
on, and Google indexing is finished for all language pages. These are left. Raise them with the user
at the start of a new session; when one is done, remove it here and in the README's "Open items"
section.

1. **Old `meeting` form.** The user wants it deleted from Netlify (Forms, then meeting). Checked
   2026-12-18: 0 submissions, on no live page. The Netlify connector can't delete one form; don't use
   its "disable forms" switch, which would also stop the contact form.
2. **Certifications row removed (2026-12-04).** The "Certifications coming soon" placeholder was
   taken out of the About facts card on all 5 pages. Add the row back only when the user has a
   real certification to list. Don't invent certifications.
3. **Commit messages are all "New".** Suggestion only (the user commits themselves): short
   descriptive messages would make history easier to search and undo.

Dropped by the user on 2026-12-18, don't raise again: the LinkedIn preview check, deleting the unused
`Images/Profile_Picture.jpg`, and the Three Frogs demo link (still restore it if asked).

## Content decisions (confirmed with the user, 2026-09-29)

- **Location is Taichung, Taiwan everywhere** - About copy, contact info and footer. Surabaya only appears where it's historically accurate (the 3 Frogs job and the
  Three Frogs project).
- **Prambanan Batik is a catalog and review site, not a shop** (confirmed 2026-12-05 from its
  code). Buying happens on Shopee/Tokopedia through "Buy on" buttons that log the click; there is
  no cart, order form or payment. The résumés said otherwise until 2026-12-05. Don't describe it
  as e-commerce on the site or in the CVs.
- **No newsletter.** The footer newsletter signup was removed (it had no backend); the footer is
  brand + three link columns (Quick Links, Connect With Me, Legal). Don't re-add a signup without
  a real mailing-list backend.
- **"Cookies" footer link points to `privacy.html#cookies`** (the Privacy Policy's Cookies
  section), not a separate cookie policy page.
- **Tailwind stays on the Play CDN.** Its "should not be used in production" console warning is
  known and accepted - it's a warning, not an error. Don't precompile Tailwind unless asked.
  On the 5 language pages it loads `async` since 2026-12-15 (see "Initial page load").

## Design (redesigned 2026-10-17, colour added 2026-10-19, confirmed with the user)

**Direction: calm & refined** (the user's pick, in the spirit of Linear / Vercel / emilkowal.ski),
built with Emil Kowalski's `emil-design-eng` and `animate` skills. It replaced a 2026-10-16
"name as a monument" design (huge condensed type, stark white) that the user found ugly - the
two things they disliked most were **huge squashed text** and **a stark, empty page**. Don't bring
either back. Earlier user choices still hold: blue accent kept, skills as grouped lists without
percentages, real screenshots of the live demos. On 2026-10-19 the user asked for **colour, not
just black and white - gradients welcome**, and for the language choice to live only in the
top-right menu (the hero's "same line in..." switch was removed).

- **Layout:** a centred `.container` (max 1280px; Tailwind's own `container` plugin is switched off
  in `tailwind.config` via `corePlugins: { container: false }` because it silently overrode this
  rule and grew to 1536px on big screens), soft off-white page (`--bg`), content in white
  rounded `.card`s (20px radius, 1px `--border`, very soft `--shadow`). Pills (999px radius) for
  buttons, chips, tags and the segmented controls.
- **Header:** sticky, translucent with `backdrop-filter` blur, gains a bottom border once scrolled
  (`.scrolled`). Avatar + name on the left, pill nav links (active one tinted blue), the language
  menu (`#lang-dropdown`, visible at **every** width - it is the only language switcher; the
  mobile menu holds just the section links), moon/sun theme button (a visually hidden
  `#theme-toggle` checkbox inside a `<label>`), mobile menu button. Under 380px wide the name
  text (`.brand-name`) hides and only the avatar shows, so the language button never overlaps it.
  From 380 to 399px the name drops to 13px for the same reason, and the avatar has `flex-shrink: 0`
  so it stays round (both 2026-12-18).
- **Hero:** name "Maximilliano Felix 傅忠明" as the real `<h1>` at a sane size (max 4.5rem,
  weight 600) with "Felix 傅忠明" in the accent blue (`.accent-text`), tagline, one sentence in the
  page's language, a solid blue primary button + outlined secondary button, three fact chips with
  coloured icons; portrait in a rounded frame on the right with a small blurred pill of social
  icons over its bottom edge. Behind it: only a faint dot grid (`.hero-bg`). The three blurred
  colour blobs (`.hero-glow`) were removed on 2026-12-04.
- **Projects:** a 2x2 grid of `.project-card.featured` cards (screenshot in an inset rounded
  frame, title + coloured category tag, description, tech chips, links) for the four projects with
  live demos, then Three Frogs as a full-width `.featured.wide` card (its screenshot is a wide
  banner, shown whole), then a "More projects" list of `.project-card.compact` rows for Taiwan
  Fare Finder and Prambanan Batik, which have no screenshot.
  Both wrappers carry `data-filter-group`; the filter script hides a whole group (heading
  included) when the filter leaves it empty.
- **Experience:** `<details class="job card">` rows (first open), newest first by start date, each
  with its own colour set by `--c` on the `<details>` (Infinity Training Corporation internship
  cyan, added 2026-12-04 from the user's proof-of-internship letter and matched to its duties on
  2026-12-18, so keep "helped prepare"; in Chinese the letter's
  own words are 協助撰寫 and 文件歸檔, and the company is 無限管理顧問有限公司; PX Mart amber, Student
  Assistant blue, ELTA emerald, Game Master violet) that tints its icon tile and bullets; date and chevron on the right; sticky résumé card
  (soft blue tint) beside them. The rows open with a CSS height transition via
  `interpolate-size: allow-keywords` + `::details-content` (progressive: older browsers just snap
  open).
- **About + Skills:** About paragraphs (first one larger, in ink) next to a facts card (`<dl>`);
  Skills is 5 cards of chips in a 3-column grid where "Languages & frameworks" (`.wide`) spans two;
  each card's heading has a coloured icon tile.
- **Contact:** message form card on the left; contact-info card on the right. The meeting form
  and the Leaflet map were removed on 2026-12-04 (user approved) to keep the section short.
  **Footer:** small and quiet - brand, link columns, copyright.
- **Type:** Geist (Google Fonts, 400-700) for everything. 傅忠明 uses Noto Sans TC loaded with
  `&text=` for just those three characters, so the name never falls back to a mismatched system
  font. Other CJK text uses system fonts through the `--font` stack.
- **Colour:** tokens on `:root`, swapped under `.dark` (lighter tints in dark mode).
  - One accent, no gradients (changed 2026-12-04 at the user's OK; the blue-violet-pink
    gradients and hero blobs read as template-like). Primary buttons are solid `#2563eb`
    (`#1d4ed8` on hover) in both themes for white-text contrast. `--accent` colours "Felix
    傅忠明", the bar under each section heading and project-card borders on hover. The résumé card
    is `--accent` mixed 7% into `--card`; the footer's top line is `--border`.
  - One hue per thing via `--c` + the `.tint` / `.tag` helpers (12% tinted background, full-colour
    icon or text): `--c-blue`, `--c-violet`, `--c-emerald`, `--c-amber`, `--c-pink`, `--c-cyan`.
    Project categories: Data violet, Web cyan, Mobile amber. Contact icons: email blue, phone
    emerald, location pink.
  - Accent blue (`#2563eb` / `#60a5fa`) for links on hover, the active nav link and active
    filter/résumé pill, focus rings. `#3b82f6` stays the favicon/`theme-color`.
- **Motion (Emil's rules - keep to them):**
  - Easing tokens: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for anything entering or
    responding, `--ease-in-out` for on-screen movement. Never `ease-in`, never `transition: all`,
    only `transform`/`opacity` (plus colours) are animated.
  - Press feedback: `.btn`/`.icon-btn`/segmented buttons scale to 0.97/0.94/0.96 on `:active`
    in 160ms.
  - Popovers (`.popover`: language menu, mobile menu) open from their trigger
    (`transform-origin` top right / top center) with `scale(0.96)` + fade in 180ms, driven by a
    `data-open` attribute (not the `hidden` class) so they can animate both ways.
  - Hero: one staggered entrance (`[data-enter]`, 500ms, 60ms steps) after the loader lifts
    (`is-ready`). Sections: `[data-reveal]` fade-up of 12px, 500ms, once, 60ms stagger via `--i`.
  - Hover effects (card lift of 2px + accent border, screenshot zoom to 1.02, link arrow
    nudge) are wrapped in
    `@media (hover: hover) and (pointer: fine)` so taps on phones don't trigger them.
  - `prefers-reduced-motion`: movement is dropped, fades stay.
- **Screenshots for review:** `shots.mjs`-style headless captures at 1440 and 390 in both themes
  were checked on 2026-10-17 and again (colour pass, plus 360px phones) on 2026-10-19. The taste-skill inspector's "no shadows / no borders / square
  corners" house rules belonged to the previous design and **no longer apply**.

## File structure

The git repository root is `C:\Profile` (`FullyMed/Profile`), one level above this folder.
The site lives in the repo's `Website/` subfolder next to unrelated personal files (`Photos/`,
`Schedule/`, a top-level `README.md`/`.gitignore`). Everything below is relative to `Website/`.

- `index.html` - canonical English page. **Source of truth for structure, styling, and behavior.**
- `index-zh.html`, `index-id.html`, `index-ja.html`, `index-ko.html` - Chinese, Indonesian,
  Japanese, Korean translations. These are **structural duplicates** of `index.html`: identical
  line count, identical element `id`s, identical CSS and `<script>` blocks - only visible text
  differs.
- `404.html` - custom not-found page. Netlify auto-serves any file named `404.html` at the
  publish root for unmatched routes (no config needed in `netlify.toml`). Self-contained and
  intentionally single-language (English) with links home in each of the 5 languages - it isn't
  part of the "5 files move together" rule below and doesn't need a translated duplicate.
- `privacy.html`, `terms.html` - Privacy Policy and Terms of Use. Same "utility page" treatment
  as `404.html`: intentionally English-only, self-contained (their own minimal header/footer,
  not the full site header/nav/reveal machinery), set in the same Geist font, and they
  read the shared `theme` localStorage
  key in a tiny `<head>` script (before first paint, so dark mode doesn't flash light) so the
  dark-mode preference carries over from the main site. Linked from the footer ("Privacy Policy" /
  "Terms" / "Cookies" -> `privacy.html#cookies`) and the contact form's privacy-policy checkbox on
  all 5 language pages - those link labels are translated per page, but the two target pages
  themselves are not.
- `netlify.toml` - deploy config (`publish = "."`, no build command) and security headers
  (CSP, X-Frame-Options, HSTS, Permissions-Policy, etc.) scoped to the exact external hosts the
  site uses.
- `Images/maximilliano-felix-portrait.webp` - the portrait (591x767): hero photo, header and
  footer avatar, JSON-LD `image`, and the link-preview image. Replaced on 2026-10-24 with a photo the user supplied (dark shirt, warm
  lounge background), used as-is (no EXIF/GPS in it). The hero `<img>` carries
  `width="591" height="767"` on all 5 pages; update those if the photo changes, and re-render
  the preview image. `Profile_Picture.jpg` is the older photo the previous `.webp` was converted
  from; no page references it any more.
- Image file names are descriptive since 2026-12-15 (`Profile_Picture.webp`, `og-image.jpg` and
  `projects/boardgames.webp` etc. were renamed). `netlify.toml` redirects the old paths; keep
  those redirects, since old link previews still point at them.
- `Images/projects/*-720w.webp` - half-size copies used through `srcset` on phones. Make a new one
  (Pillow, 720px wide, quality 80) whenever a screenshot changes.
- `Images/projects/*.webp` - 1440x900 screenshots of the live demos (BoardGames Analyzer,
  Talent_AI, JourneySet, PX Mart Finder), taken with headless Edge on 2026-10-16. Retake them if
  a demo's look changes. `three-frogs-board-game-cafe.webp` (1440x557) is a screenshot the user supplied on
  2026-10-19. Taiwan Fare Finder and Prambanan Batik have no demo or screenshot. Three Frogs'
  domain (threefrogsboardgame.com) still didn't resolve on 2026-10-19, so its card has no
  "Live Demo" link - restore it if the domain comes back.
- `Images/maximilliano-felix-link-preview.jpg` - the 1200x630 link-preview image used by
  `og:image` / `twitter:image` on every page (see "SEO metadata").
- `sitemap.xml`, `robots.txt` - for search engines, at the site root (see "SEO metadata").
- `favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`,
  `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`,
  `site.webmanifest` - the favicon set (see "Favicons" below). Shared across every page; not
  part of the "5 files move together" or 404/legal-page rules since there's nothing to
  translate.
- `scripts/gen_favicon.py` - regenerates the favicon PNG/ICO set from the "MF" monogram design.
  Not part of the deployed site (no build step touches it); a standalone Pillow script to rerun
  by hand if the icon needs to change.
- `scripts/og-image.html` - the template the link-preview image is rendered from (headless Edge
  screenshot). No page links to it.
- `Maximilliano Felix_CV.pdf/.docx` and `傅忠明_CV.pdf/.docx` - English and Chinese résumés,
  switched by the "Download Resume" language toggle in the Experience section. Keep their
  experience and project lists in step with the site's Experience and Projects sections (the
  Infinity Training internship and the Talent_AI, JourneySet and Three Frogs projects were added
  to both on 2026-12-04, and Chinese is listed at basic proficiency on the site and the CVs). The `.docx` is the source; the `.pdf` is exported from it with
  Microsoft Word (`ExportAsFixedFormat`), and both are 2 pages. Section headings (`Heading1`
  style) are set to keep with the next paragraph so one can't be left alone at the foot of page 1.
  The résumés keep their own formal style ("Role | Company, City (dates)"), but follow the same
  no-dash rule. Their sentences got a plain-language pass on 2026-12-04
  (no "passionate about", "ensuring", "facilitate", "bridge cultural gaps" and the like): keep new
  bullets concrete, with a plain verb and the actual task or tool. Since 2026-12-18 the header has a
  second line linking the portfolio, GitHub and LinkedIn, the technical skills lines match the ATS versions, and the
  Chinese one has 36pt top and bottom margins so it stays at 2 pages.
  Confirmed by the user on 2026-12-18: the CV name is "Maximilliano Felix Gunawan Polandouw",
  Chinese stays "basic", and ELTA activities are both designed and led.
- `Maximilliano Felix_CV_ATS.pdf/.docx` and `傅忠明_CV_ATS.pdf/.docx` - ATS-friendly versions of
  the two résumés (added 2026-12-04), for uploading to job portals. Not linked from any page.
  Same facts as the formatted résumés, laid out for parsers: one column, no tables, text boxes or
  header/footer, standard section headings (SUMMARY / EDUCATION / WORK EXPERIENCE / PROJECTS /
  SKILLS; 個人簡介 / 教育背景 / 工作經歷 / 專案經歷 / 技能專長), each job as a title line then
  "Company | Location | Dates", each project's technologies in brackets on its title line, links
  written out as plain text, and a grouped Skills section. Both are 2 pages; the Chinese one uses
  single line spacing because Microsoft JhengHei already has generous built-in leading, and 36pt top
  and bottom margins (since 2026-12-18) so it stays at 2 pages. When exporting PDFs by script, open
  each file once before the real export: the first Chinese file Word opens can be laid out with
  the wrong font metrics and page count. When the formatted résumés change, change these too.
- `.claude/launch.json` - local static preview server (`python -m http.server 8734`).

## Critical rule: five files move together

Because the 4 translated pages are byte-for-byte structural copies of `index.html`, **any change
to markup structure, CSS, or `<script>` behavior must be applied to all 5 files**, not just
`index.html`. Only the human-readable text content should differ between them. If you only need
to change copy/wording, edit just the relevant language file(s). If you change layout, styling,
add/remove a section, or touch any `<script>` block, replicate the exact same change across all 5
- check `id`/`class`/`data-*` attributes stay identical so the shared JS keeps working on every
variant.

There is no templating system generating these from a shared source, and this is intentional and
permanent - the user has confirmed the 4 translated pages are meant to stay hand-maintained,
identical-content duplicates long-term. Don't introduce a build step, templating system, or
i18n framework to "fix" this unless explicitly asked.

One deliberate exception to "only text content differs": `<title>` and `<meta name="description">`
in `<head>` are **per-page SEO content**, each written natively in that page's language rather
than translated line-for-line from the English copy - keep them that way when editing. The same
goes for the values that follow them: the `og:`/`twitter:` title and description copy them, and
`canonical`, `og:url`, `og:locale` and the `og:locale:alternate` list differ per page (see
"SEO metadata"). The number and order of those tags stays identical across the 5 files.

`404.html`, `privacy.html`, and `terms.html` are outside this rule entirely - they're
intentionally English-only utility/legal pages, not translated duplicates. Don't create
`privacy-zh.html`-style variants of them unless explicitly asked; the footer/contact-form
_links_ to them are translated per language, but the pages themselves stay single-language.

## SEO metadata

Each of the 5 language pages has its own `<title>` and `<meta name="description">` in `<head>`,
written natively in that page's language (not a translation of the English tag word-for-word).
Keep titles under 60 characters and descriptions under 155. `404.html` has a generic English
title and description plus `<meta name="robots" content="noindex">` - it shouldn't be indexed, so
it has no canonical. `privacy.html` and `terms.html` have a canonical, and all three have the
Open Graph / Twitter tags (no hreflang, since they exist only in English). When editing on-page copy that changes what a page is actually about,
revisit its title/description too so they stay accurate.

Right after the description, every language page has two more blocks (added 2026-10-24). Absolute
URLs all use `https://maxfelix.netlify.app/`; the English page's URL is the root `/`, the others
are `/index-xx.html`.

- **Search engines:** `<link rel="canonical">` to the page's own URL, then the same six
  `<link rel="alternate" hreflang>` tags on every page (`en`, `zh-Hant`, `id`, `ja`, `ko`, and
  `x-default` pointing at the root).
- **Link previews:** `og:type`, `og:site_name`, `og:title` / `og:description` (copies of that
  page's `<title>` and meta description, HTML-escaped), `og:url` (same as canonical), `og:locale`
  (`en_US`, `zh_TW`, `id_ID`, `ja_JP`, `ko_KR`) plus the other four as `og:locale:alternate`,
  `og:image` + type/size/alt, and the `twitter:card` (`summary_large_image`) set.

- **Structured data (added 2026-12-15):** one JSON-LD block per language page with `WebSite`,
  `ProfilePage` and `Person`. The `Person` description is the page's hero paragraph (`.hero-line`)
  and `jobTitle` is its tagline. Only facts shown on the site go in here. There are no project
  pages, so there is no project schema.
- **Search Console and Bing:** the `google-site-verification` and `msvalidate.01` tags are on
  `index.html` only, so that file has three more lines than the other four. Removing a tag
  un-verifies the site there.
- **Analytics (added 2026-12-15):** Google Tag Manager container `GTM-WZS85S7D` is in the `<head>`
  of all 8 pages and loads GA4 property `G-TNDW19G2RZ`. Don't add a separate `gtag.js` snippet for
  that ID, or visits may count twice. Its hosts are in the CSP, without Google's ads hosts, and
  `privacy.html` describes it. If the tracking changes (ads, Google signals, user-provided data),
  update both. User-provided data (detecting emails, phone numbers, names and addresses) was
  turned off in the container on 2026-12-16 (version 2), and Google signals is off. Keep both off.
  Settings changed in Tag Manager only go live after they are published there.
- **Crawlers:** `robots.txt` allows everyone and names Googlebot, Bingbot, GPTBot, OAI-SearchBot,
  ChatGPT-User, PerplexityBot and ClaudeBot.

So when a page's `<title>`, description or hero paragraph changes, update its `og:`/`twitter:`
tags and JSON-LD to match, and the page's `lastmod` in `sitemap.xml`. If a language page is added or renamed, update the hreflang block on all 5
pages, the `og:locale:alternate` lists, and `sitemap.xml`.

- **Preview image:** `Images/og-image.jpg` (1200x630, about 90 KB), one image shared by all 5
  pages: name with "Felix 傅忠明" in the accent blue, tagline, URL pill, and the portrait, on the
  hero's off-white + faint dot grid. Rendered from `scripts/og-image.html` with
  headless Edge (the command is in that file's top comment), then saved as JPEG at quality 88.
  Regenerate it if the portrait, name or tagline changes.
- **`sitemap.xml`:** the 5 language pages, each with `xhtml:link` hreflang alternates, plus
  `privacy.html` and `terms.html`. Bump `<lastmod>` when a page's content changes meaningfully.
- **`robots.txt`:** allows everything and points to the sitemap. `404.html` stays out of the
  sitemap and keeps its `noindex`.

## Styling & scripts

- Tailwind is loaded via `<script src="https://cdn.tailwindcss.com/3.4.16">` with an inline
  `tailwind.config` in `<head>` (dark mode via `class`, Geist as `sans`). There is
  no compiled Tailwind build - don't introduce one without being asked. The design itself is
  mostly custom CSS on the tokens described under "Design", in the single `<style>` block in
  `<head>`; Tailwind utilities are used for small layout jobs and the `hidden`/`sr-only`/
  `opacity-0`/`invisible` toggles the scripts rely on.
- A tiny script at the top of `<head>` (before Tailwind) adds `js` to `<html>` (the reveal styles
  only hide content when it's present, so nothing stays invisible without JS) and applies the
  saved dark theme before first paint.
- `html` and `body` use `overflow-x: clip`, **not** `hidden`. `hidden` turns `<body>` into a
  scroll container and silently breaks every `position: sticky` (the header and the résumé card)
  - this happened once during the 2026-10-16 redesign.
- All behavior lives in `<script>` blocks at the end of `<body>`, in this order: dark-mode toggle
  (persisted to `localStorage`), header (adds `scrolled` once the page moves) + back-to-top +
  mobile menu (`data-open`, closes on link click, outside click or Escape),
  language dropdown (also carries the current `#section` hash over when switching language),
  scroll-reveal (`IntersectionObserver` adding `.visible` to `[data-reveal]` elements, staggered
  by their `--i` style), active nav link on scroll, project filter
  buttons, the Netlify Forms handler for the contact form, the résumé language toggle, and the
  footer year. The Leaflet map was removed on 2026-12-04. The custom cursor, the skill-bar
  animation and the hero sentence language switch were removed in redesigns.
- Every `localStorage` read/write is wrapped in `try/catch` - it throws when a browser blocks
  storage, and an uncaught throw would kill the theme toggle. Keep that for any new storage use.
- Icon-only controls carry an `aria-label` translated per language: the theme toggle, mobile menu
  button (plus `aria-expanded`), language button (plus `aria-expanded`), and back-to-top link.
  Social links are text links in the footer ("GitHub", "LinkedIn", ...). The project filter
  and résumé toggle buttons keep `aria-pressed` in sync with their `active` state.
- No `id` collisions or globals beyond what's already there - keep new script blocks
  self-scoped (IIFE) like the existing ones.

## Loading states

- **Initial page load:** `#page-loader` is a full-screen overlay (right after the skip link at
  the start of `<body>`, on the page's `--bg` colour) showing a spinning ring, styled with the
  page's own CSS. `showPage()` in `<head>` adds `is-ready` to `<html>`, which hides it and starts
  the hero entrance animation. It runs once the `async` Tailwind script has loaded
  (`tailwindLoaded()`, which also sets `tailwind.config`), with a 2.5s fallback. Keep this code in
  `<head>`: Netlify injects a blocking reCAPTCHA script into the contact form, and anything below
  the form waits for Google. Google Fonts and Remix Icon load without blocking
  (`media="print"` + `onload`, with a `<noscript>` copy). Changed on 2026-12-15 for mobile speed. Structural, identical across all 5 language pages; not used on `404.html`
  (nothing to wait for there).
- **Form submit:** the submit button (`#contact-submit`)
  holds a hidden `ri-loader-4-line` spinner (`#<prefix>-submit-spinner`, Tailwind `animate-spin`)
  and a label span (`#<prefix>-submit-label`). One shared `wireForm()` handler disables the
  button, reveals the spinner, and swaps the label to a "Sending…" string while the `fetch` is in
  flight, then restores everything in `.finally()` regardless of success/failure. Result text
  goes in `#form-response` (`.form-response`, `role="status"`); on
  failure the handler adds `.is-error`, which turns the text red via the custom CSS. The
  "Sending…", error, and success strings are localized per language - keep that pattern
  (structure identical across the 5 files, only the string literals differ) for any future
  translated/user-facing script text.

## Favicons

A blue (`#3b82f6`) rounded-square "MF" monogram, generated with Pillow (`ImageDraw` + system
Arial Bold) from a 1024px master via `scripts/gen_favicon.py`, plus a hand-authored `favicon.svg`
in the same design for modern browsers. Rerun that script to regenerate the PNG/ICO set if the
design or brand color changes. The full set:
`favicon.svg` (primary, vector), `favicon.ico` (16/32/48px, legacy fallback), `favicon-16x16.png`
/ `favicon-32x32.png` (explicit PNG fallbacks), `apple-touch-icon.png` (180px, iOS home screen),
`android-chrome-192x192.png` / `android-chrome-512x512.png` + `site.webmanifest` (Android/PWA).
All 8 root-level files, referenced by identical `<link>`/`<meta name="theme-color">` tags in
every page's `<head>` (all 5 language pages, `404.html`, `privacy.html`, `terms.html`) - add the
same tags to any new page. If the brand mark or primary color ever changes, regenerate all sizes
from a new master rather than editing individual PNGs by hand, and keep `favicon.svg` in sync
with the raster version.

## Legal pages

`privacy.html` and `terms.html` cover the contact form (Netlify Forms),
Google reCAPTCHA, and the other third-party services listed under "Content Security Policy"
below. If a future change adds a new external service, a tracking/analytics script, or changes
what the form collects, update `privacy.html`'s "What I Collect" / "Third-Party Services"
sections to match - these pages describe actual data handling and should stay accurate, not just present.
This content is not legal advice and hasn't been reviewed by a lawyer.

## Content Security Policy

`netlify.toml` locks `script-src`, `style-src`, `font-src`, `img-src`, `connect-src`, and
`frame-src` down to exactly the hosts currently in use (Google Fonts, cdnjs for Remix Icon,
Tailwind Play CDN, Google reCAPTCHA). **If you add a new external
resource - a script, stylesheet, font, image host, or API call - you must add its host to the
matching CSP directive in `netlify.toml`, or the browser will silently block it in production**
(it may still work in local preview if the CSP header isn't served). Prefer self-hosting a
library (for example under a `vendor/` folder) over expanding the CSP when practical.

## Forms (Netlify Forms)

One Netlify Forms form lives in the Contact section, submitted via the `fetch("/", …)`
`wireForm()` handler in the "Netlify Forms" `<script>` block:

- **`#contact-form`** (`name="contact"`): name, email, subject, message, privacy checkbox,
  hidden `lang`. Uses `data-netlify-recaptcha`; the handler calls `grecaptcha.reset()` after
  every submit because reCAPTCHA tokens are single-use.

It has `data-netlify="true"`, a hidden `form-name` input, and the `bot-field` honeypot.
Netlify detects forms from the static HTML at deploy time, so submissions only work when
deployed on Netlify. In local preview the POST fails and the red error message shows - that's
expected. Submissions appear in the Netlify dashboard under Forms.

The email `pattern` on the form is `[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}` (no upper bound on TLD
length, so addresses like `name@studio.photography` are accepted).

## Local preview

No build step is needed; any static file server works. The configured one:

```bash
python -m http.server 8734
```

(also wired up as the `static-preview` launch config in `.claude/launch.json`).

## Deployment

Netlify, auto-deployed from the `main` branch of `FullyMed/Profile` on GitHub. Because the site
is in the repo's `Website/` subfolder, the Netlify site's **base directory is `Website`** (set in
the Netlify UI, which is also why `netlify.toml` is picked up from this folder). With
`publish = "."` and no build command, `Website/` is served as-is. Live at https://maxfelix.netlify.app/ (Netlify's
own subdomain - no custom domain is configured).
