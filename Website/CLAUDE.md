# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repository.

**Keep this file and [README.md](README.md) up to date.** Whenever a change adds, removes, or
restructures anything described below (a section, a language file, a CSP host, the deploy
config, a new asset), update both files in the same change - don't let them drift from the code.

## What this is

A static, multi-language personal portfolio site for Maximilliano Felix (傅忠明), deployed on
Netlify. There is no build step, no framework, and no package manager. Every page is plain HTML that
shares one stylesheet (`css/site.css`) and, on the 5 language pages, plain JavaScript modules in
`js/`. Three.js is self-hosted in `vendor/`.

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

## Open items (as of 2027-01-02)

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
4. **"Netlify" as the site name in Google (2027-01-02).** After the `alternateName` change is live, the
   user asks Google to recrawl the homepage in Search Console. If "Netlify" is still there some weeks
   later, the next step is a custom domain.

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
- **No Tailwind, Google Fonts or icon CDN** (since the 2026-12-21 redesign). Styles, fonts, icons and
  Three.js are all served from this folder. Don't bring a CDN back without asking.

## Design (dark 3D redesign, 2026-12-21, approved by the user)

The user asked for a futuristic, premium look: dark page, iridescent purple-blue light, frosted glass
panels, very large headlines and lots of space, and nothing that looks like a generic AI template.
They approved the hero first, then asked for the whole site in that design with **the content left
as it was**. It replaced the light "calm & refined" design of 2026-10-17. Older dislikes still
hold: no squashed (condensed) type, no stark empty pages, no gradient buttons or gradient text, no
blurred colour blobs.

**The idea:** 明, the last character of the user's Chinese name, means bright and is 日 (sun) beside 月
(moon). It stands in the hero as two pieces of glass in front of an eclipse-like light. The `.caption`
under the hero says so. That caption is the only sentence the redesign added (5 languages).

- **One dark theme.** There is no light mode and no theme toggle.
- **Type:** Mona Sans (variable, self-hosted), headlines at weight 650+ and slightly **wide**
  (`font-stretch` 108 to 112%). 傅忠明 uses a three-character Noto Sans TC. Other CJK text uses system
  fonts through `--cjk`, which changes by page language.
- **Colour:** `--bg`, `--light`, `--ink`, `--ink-2` on `:root`. The chosen project swaps `--bg` and
  `--light` for the whole page (`:root[data-project='p-...']`), and both are registered with `@property` so
  they fade. Body text was measured at 10.8:1 or better on all seven grounds.
- **Panels:** `.panel` is frosted glass. The `lite` tier swaps the blur for a near-solid fill.
- **Header:** name, section links, language menu (`#lang-dropdown`, the only language switcher).
  Under 760px the links move to `#mobile-menu`.
- **Projects (the interactive picker):** `#picks` lists the 7 projects as big text buttons. Choosing one
  shows its `section.project`, changes the page colours and builds that project's glass shape in
  `.slot[data-slot=work]`. The script turns the list into ARIA tabs (arrow keys, Home, End). The filter
  pills hide picks of other categories. `#p-talent` style links open that project. Without JavaScript all
  7 projects show in a row.
- **Experience:** one panel of `details.job` rows (first open, newest first) and the résumé card.
  Infinity Training wording comes from the user's proof-of-internship letter: keep "helped prepare"; in
  Chinese 協助撰寫, 文件歸檔 and 無限管理顧問有限公司.
- **About, Skills, Contact:** portrait with the light behind it, a facts list, skill chips by group,
  the message form with contact details beside it, and the glass 明 again at the end. There is no
  meeting form and no map (removed 2026-12-04).
- **Motion:** the hero camera flies between 日 and 月 into Projects, then rolls slowly as you scroll.
  Glass, light and particles react to the pointer. The name scrambles through Latin and Chinese
  characters once on load and on hover (`[data-scramble]`). The two hero buttons are magnetic
  (`[data-magnetic]`, spring). Everything else follows Emil Kowalski's rules: `--ease-out`, under
  300ms, only transform/opacity/colour, no `transition: all`, press feedback on buttons, hover effects
  behind `(hover: hover) and (pointer: fine)`.
- **Reduced motion:** no flight, scramble, magnetic pull or drifting. The scene is a still picture that
  is only redrawn on scroll or when another project is chosen.
- **Spacing variables:** `--flight` is the empty stretch before Projects where the camera flies (0 with
  reduced motion or without 3D). `--section` is the space above each section; `scroll-margin-top` uses it
  so that section links stop just above the heading.
- **Phone address bar:** `main.js` copies `--bg` into `<meta name="theme-color">` after each colour change.
- **Print:** the `@media print` block at the end of `site.css` prints dark text on white with all
  projects and jobs open, and leaves out the 3D scene, menus, photos and the form.

### Adding or changing a project

1. `index.html` and the 4 translations: a `.pick` button in `#picks` (`data-pick`, `data-category`) and an
   `section.project` with the same id.
2. `js/shapes.js`: an entry in `PROJECTS` with a shape builder, `ground` and three `film` colours.
3. `css/site.css`: the `:root[data-project='p-...']` line. Its `--bg` must equal `ground`.
4. The counts in the Projects intro sentence ("Four have live demos, ... all seven"), and both résumés.
5. Run `python scripts/check.py`. It compares steps 1 to 3 across all the files.

### The 3D scene (`js/scene.js`)

- Loaded with `import()` after the text is on screen, so it never blocks reading. `main.js` shows
  `Images/hero-still-{wide,tall}.webp` instead when WebGL is missing or lost.
- Three detail tiers, `high`, `mid`, `lite`, guessed from cores, memory, pointer and data saver. It steps
  down when frames are slow. Force one with `?tier=lite` in the address.
- `.slot[data-slot]` elements tell the scene where the glass goes in the layout, so moving a slot in the CSS
  moves the shape.
- The canvas pauses when the tab is hidden.
- If the hero glass changes, retake both stills and the link-preview image.

## File structure

The git repository root is `C:\Profile` (`FullyMed/Profile`), one level above this folder.
The site lives in the repo's `Website/` subfolder next to unrelated personal files (`Photos/`,
`Schedule/`, a top-level `README.md`/`.gitignore`). Everything below is relative to `Website/`.

- `index.html` - canonical English page. **Source of truth for structure.**
- `index-zh.html`, `index-id.html`, `index-ja.html`, `index-ko.html` - Chinese, Indonesian,
  Japanese, Korean translations. **Structural duplicates** of `index.html`: identical elements,
  `id`s, classes and `data-*` attributes. Only visible text differs.
- `css/site.css` - every style on the site, including the utility pages (`.doc`, `.lost`).
- `js/main.js` - header, headline scramble, magnetic buttons, menus, project picker and filters, résumé
  toggle, contact form, lazy loading of the 3D scene.
- `js/scene.js`, `js/shapes.js`, `js/solid.js`, `js/glyphs.js` - the 3D scene, the project shapes and
  colours, the bevelled-glass geometry helper, and the outlines of 日 and 月.
- `vendor/three.min.js` - Three.js 0.188.0 (MIT), only the parts used (about 148 KB gzipped).
  `scripts/three-entry.mjs` lists them and says how to rebuild it.
- `fonts/` - Mona Sans (Latin) and a three-character Noto Sans TC, both SIL Open Font License.
- `404.html` - custom not-found page. Netlify auto-serves any file named `404.html` at the
  publish root for unmatched routes (no config needed in `netlify.toml`). Netlify shows it at any
  address, so every path in it starts with a slash. It shows the still picture, not the 3D scene, and is
  intentionally single-language (English) with links home in each of the 5 languages - it isn't
  part of the "5 files move together" rule below and doesn't need a translated duplicate.
- `privacy.html`, `terms.html` - Privacy Policy and Terms of Use. Same "utility page" treatment as
  `404.html`: English only, own small header and footer, `css/site.css`, no 3D and no `main.js`.
  Linked from the footer ("Privacy Policy" / "Terms" / "Cookies" -> `privacy.html#cookies`) and the
  contact form's privacy checkbox on all 5 language pages. Those link labels are translated, the two
  pages are not.
- `netlify.toml` - deploy config (`publish = "."`, no build command) and security headers
  (CSP, X-Frame-Options, HSTS, Permissions-Policy, etc.) scoped to the exact external hosts the
  site uses. Its redirects also answer `/CLAUDE.md`, `/README.md` and `/scripts/*` with the 404 page
  (since 2026-12-24), because Netlify serves everything in this folder. Add new working files there.
- `Images/maximilliano-felix-portrait.webp` - the portrait (591x767): the About photo, JSON-LD
  `image`, and the link-preview image. Replaced on 2026-10-24 with a photo the user supplied (dark shirt, warm
  lounge background), used as-is (no EXIF/GPS in it). The About `<img>` carries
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
- `Images/hero-still-wide.webp`, `Images/hero-still-tall.webp` - pictures of the hero scene, used when
  3D isn't available, on `404.html` and in the link-preview template.
- `Images/maximilliano-felix-link-preview.jpg` - the 1200x630 link-preview image used by
  `og:image` / `twitter:image` on every page (see "SEO metadata").
- `sitemap.xml`, `robots.txt` - for search engines, at the site root (see "SEO metadata").
- `favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`,
  `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`,
  `site.webmanifest` - the favicon set (see "Favicons" below). Shared across every page; not
  part of the "5 files move together" or 404/legal-page rules since there's nothing to
  translate.
- `scripts/check.py` - checks the whole site for mistakes (see "Checking changes").
- `../.github/workflows/check.yml` - runs that script on GitHub.
- `scripts/gen_favicon.py` - regenerates the favicon PNG/ICO set from the "MF" monogram design.
  Not part of the deployed site (no build step touches it); a standalone Pillow script to rerun
  by hand if the icon needs to change.
- `scripts/make-glyphs.mjs`, `scripts/three-entry.mjs` - how `js/glyphs.js` and `vendor/three.min.js`
  were made. Run by hand, not part of the site.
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

The 4 translated pages are structural copies of `index.html`, so **any change to the markup must be
applied to all 5 files**: a new section, element, `id`, class or `data-*` attribute. `css/` and `js/`
are shared, so styling and behaviour change in one place. If you only change wording, edit just the
relevant language file(s).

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
  `ProfilePage` and `Person`. The `Person` description is the page's hero paragraph (`.lead`)
  and `jobTitle` is its tagline. Only facts shown on the site go in here. There are no project
  pages, so there is no project schema.
- **Site name in Google (2027-01-02):** Google showed "Netlify" above the result although the homepage
  already gave "Maximilliano Felix" in `WebSite`, `og:site_name`, title and `h1`. Google picks this name
  itself. `WebSite.alternateName` now lists 傅忠明, then `maxfelix.netlify.app` as the backup Google's
  docs recommend (all lowercase). Keep both, on all 5 pages.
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

- **Preview image:** `Images/maximilliano-felix-link-preview.jpg` (1200x630, about 76 KB), one image
  for all pages: portrait, name, tagline and address over the glass 明. Rendered from
  `scripts/og-image.html` (its top comment says how) and saved as JPEG at quality 88. Regenerate it if
  the portrait, name, tagline or hero glass changes.
- **`sitemap.xml`:** the 5 language pages, each with `xhtml:link` hreflang alternates, plus
  `privacy.html` and `terms.html`. Bump `<lastmod>` when a page's content changes meaningfully.
- **`robots.txt`:** allows everything and points to the sitemap. `404.html` stays out of the
  sitemap and keeps its `noindex`.

## Styling & scripts

- One small script at the top of `<head>` adds `js` to `<html>`. Styles that hide or stack things check
  for it, so the page is complete without JavaScript.
- `html`/`body` use `overflow-x: clip`, **not** `hidden`, which would break `position: sticky`.
- `js/main.js` is a module loaded with `async` just **above** the contact form. Keep it there: Netlify
  injects a blocking reCAPTCHA script into the form, and anything below waits for Google. Code that needs
  the form, the footer or all sections goes in `whenRead()`.
- Icons are an inline SVG `.sprite` (from Remix Icon) at the top of `<body>`, used with
  `<svg class="icon"><use href="#i-..." /></svg>`. To add one, add a `<symbol>` on all 5 pages.
- Icon-only controls have an `aria-label` translated per language. Menu buttons keep `aria-expanded` in
  step, filter and résumé buttons keep `aria-pressed`. Escape closes menus and returns focus, and tabbing
  past the last link closes them too.
- The language menu keeps the current `#section` when switching.
- The site stores nothing in the browser itself (the old theme setting is gone).

## Loading states

- **Page:** no loader. Text shows at once, and the canvas fades in when the scene is ready.
- **Form submit:** the button (`#contact-submit`) disables itself, shows a spinner and swaps its label to
  the "Sending" text, then restores itself. The result goes in `#form-response` (`role="status"`), red via
  `.is-error` on failure. The four messages are per-language attributes on the form
  (`data-sending`, `data-error`, `data-captcha`, `data-success`).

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
`frame-src` down to exactly the hosts currently in use (Google reCAPTCHA, Google Tag Manager and
Analytics). Everything else comes from the site itself. **If you add a new external
resource - a script, stylesheet, font, image host, or API call - you must add its host to the
matching CSP directive in `netlify.toml`, or the browser will silently block it in production**
(it may still work in local preview if the CSP header isn't served). Prefer self-hosting a
library (for example under a `vendor/` folder) over expanding the CSP when practical.

## Forms (Netlify Forms)

One Netlify Forms form lives in the Contact section, submitted via `fetch("/")` in
`js/main.js`:

- **`#contact-form`** (`name="contact"`): name, email, subject, message, privacy checkbox,
  hidden `lang`. Uses `data-netlify-recaptcha`; the handler calls `grecaptcha.reset()` after
  every submit because reCAPTCHA tokens are single-use. If the "I'm not a robot" box isn't ticked, the
  handler shows `data-captcha` and sends nothing, because Netlify may accept such a message and drop it.
  `dressCaptcha()` asks Google for the dark widget, and the compact one where 304px doesn't fit.

It has `data-netlify="true"`, a hidden `form-name` input, and the `bot-field` honeypot.
Netlify detects forms from the static HTML at deploy time, so submissions only work when
deployed on Netlify. In local preview the POST fails and the red error message shows - that's
expected. Submissions appear in the Netlify dashboard under Forms.

The email `pattern` on the form is `[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}` (no upper bound on TLD
length, so addresses like `name@studio.photography` are accepted).

## Checking changes

Run this before every commit. It needs only Python:

```bash
python scripts/check.py
```

It checks that the 5 language pages still match, that links, images and `#anchors` exist, that titles and
descriptions agree with their preview tags and JSON-LD, that each project has the same colour in the CSS and in
`js/shapes.js`, and that no em or en dashes slipped in. It prints "All good" or a list of problems. GitHub
runs it again on each push that touches `Website/` and marks the commit with a red cross if it fails. That
does not stop Netlify from deploying.

## Local preview

No build step is needed, but the pages need a server (opened as files, the scripts won't load). Any
static one works. The configured one:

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
