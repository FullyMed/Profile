# Maximilliano Felix - Portfolio

Personal portfolio site for Maximilliano Felix (傅忠明), a computer science student at Asia
University in Taichung, Taiwan.

Live site: [maxfelix.netlify.app](https://maxfelix.netlify.app/)

> Keep this README and [CLAUDE.md](CLAUDE.md) in sync. When the site's structure, sections,
> tech stack, or deployment setup changes, update both in the same commit.

## Overview

The site is one page (Home, Projects, Experience, About and Skills, Contact) in five languages,
written as plain HTML, CSS, and JavaScript with no build step or framework.

- Languages: English (`index.html`), 中文 (`index-zh.html`), Indonesia (`index-id.html`),
  日本語 (`index-ja.html`), and 한국어 (`index-ko.html`). Visitors switch languages from the
  header dropdown.
- Design: a dark page with purple-blue light, frosted glass panels and very large type. The hero is a
  3D scene of 明, the last character of my Chinese name (日 sun beside 月 moon), in glass. The camera
  flies through it as you scroll. Picking a project changes the page colours and the glass shape.
  Details are in `CLAUDE.md` ("Design").
- Sections: the hero; a project picker with filters for all seven projects; work history as
  expandable rows with an English/Chinese résumé download; About with grouped skills; and Contact
  with a message form and contact details.
- Accessibility and speed: works by keyboard, respects reduced motion, and shows its text before the 3D
  loads. Weaker devices get a lighter scene, and browsers without WebGL get a still picture. Printing gives
  a plain version with all projects and jobs written out.
- SEO: each language page has its own `<title>` and meta description, written in that language,
  a canonical URL, `hreflang` links to the other four, and structured data (JSON-LD) saying who I
  am. `sitemap.xml` and `robots.txt` sit at the site root; `robots.txt` names the search and AI
  crawlers that are welcome.
- Link previews: Open Graph and Twitter card tags on every page, so a shared link shows
  the page's title, description, and a 1200x630 preview image (`Images/maximilliano-felix-link-preview.jpg`).
- Contact form: the submit button shows a spinner and disables itself while sending, and the form asks for the
  "I'm not a robot" box before it sends anything.
- Legal: the footer and the contact form on every language page link to the
  [Privacy Policy](privacy.html) and [Terms of Use](terms.html). The footer's "Cookies" link
  opens the Cookies section of the Privacy Policy.
- Favicons: an SVG, ICO, PNG, and web-manifest icon set, all using a blue "MF" monogram.
- Copy: page text follows the plain-writing rules in `CLAUDE.md` ("Writing style").

## Tech stack

- HTML, one hand-written stylesheet, and vanilla JavaScript modules (no framework, no bundler)
- [Three.js](https://threejs.org/) for the 3D scene, trimmed to the parts used and self-hosted
- [Mona Sans](https://github.com/github/mona-sans) (plus a three-character Noto Sans TC subset for
  傅忠明), self-hosted; [Remix Icon](https://remixicon.com/) as inline SVG
- [Netlify Forms](https://docs.netlify.com/manage/forms/setup/) for the contact form
  (plus Google reCAPTCHA)
- Deployed on [Netlify](https://www.netlify.com/)

## Project structure

```
index.html            English (canonical structure/source of truth)
index-zh.html          中文
index-id.html          Indonesia
index-ja.html          日本語
index-ko.html          한국어
404.html                Custom not-found page (auto-served by Netlify)
privacy.html            Privacy Policy (English-only utility page)
terms.html              Terms of Use (English-only utility page)
netlify.toml           Deploy config + security headers (CSP, HSTS, etc.)
css/site.css           All styles
js/                    main.js (page behaviour), scene.js and helpers (3D scene)
vendor/three.min.js    Three.js, only the parts used
fonts/                 Mona Sans, Noto Sans TC subset
Images/                 Portrait, link-preview image, still pictures of the 3D scene
Images/projects/        Project screenshots (.webp), each with a 720px copy for phones
sitemap.xml, robots.txt For search engines
favicon.svg, favicon.ico, favicon-*.png,
android-chrome-*.png, apple-touch-icon.png,
site.webmanifest       Favicon / PWA icon set
scripts/check.py       Checks the site for mistakes (run before committing)
../.github/workflows/  Runs the same check on GitHub after each push
scripts/gen_favicon.py Regenerates the favicon PNG/ICO set (Pillow)
scripts/og-image.html  Template the link-preview image is rendered from
scripts/*.mjs          How js/glyphs.js and vendor/three.min.js were made
Maximilliano Felix_CV.pdf / .docx    English résumé
傅忠明_CV.pdf / .docx                  Chinese résumé
*_CV_ATS.pdf / .docx                  ATS-friendly versions of both résumés (not linked)
.claude/launch.json     Local static preview server config
```

The four translated pages are structural duplicates of `index.html`: same markup, with only the
visible text translated. All five share `css/` and `js/`.

## Running locally

No build step or dependencies - serve the folder with any static file server, e.g.:

```bash
python -m http.server 8734
```

then open `http://localhost:8734`. Add `?tier=lite`, `mid` or `high` to the address to see one level of 3D
detail.

## Checking changes

```bash
python scripts/check.py
```

It compares the five language pages and looks for broken links, mismatched SEO tags and project colours that
don't agree. It prints "All good" or a list of problems. GitHub runs it on every push too.

## Deployment

Auto-deployed by Netlify from the `main` branch, so a change goes live when it's pushed to `main`
(commits and pushes are done manually by the site owner). The site lives in the `Website/` folder of the
[FullyMed/Profile](https://github.com/FullyMed/Profile) repo, so Netlify's base directory is
`Website` (`publish = "."`, no build command). Security
headers, including a strict Content-Security-Policy scoped to the exact external hosts the site
uses, are defined in [netlify.toml](netlify.toml). The same file keeps `README.md`, `CLAUDE.md` and `scripts/`
off the public site.

## Open items

Left to do as of 2027-01-02 (details in `CLAUDE.md`, "Open items"):

- Delete the old `meeting` form from the Netlify dashboard if it is still listed.
- Get Google to show "Maximilliano Felix" instead of "Netlify" above the search result: ask for a
  recrawl in Search Console once the January 2 change is live.

## Contact

- Email: [maxfelix05@gmail.com](mailto:maxfelix05@gmail.com)
- GitHub: [github.com/FullyMed](https://github.com/FullyMed)
- LinkedIn: [Maximilliano Felix](https://www.linkedin.com/in/maximilliano-felix-gunawan-polandouw-064541316/)
