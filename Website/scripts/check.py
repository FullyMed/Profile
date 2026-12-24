"""Checks the site against the rules in CLAUDE.md. Needs only Python, no packages.

    python scripts/check.py

Run it before committing. GitHub runs it too, on every push that touches Website/
(.github/workflows/check.yml in the repo root). It changes nothing: it prints each
problem it finds and exits with 1, or prints "All good" and exits with 0.
"""

import json
import re
import sys
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://maxfelix.netlify.app/"
# file: (html lang, og:locale, address)
LANGUAGES = {
    "index.html": ("en", "en_US", SITE),
    "index-zh.html": ("zh-Hant", "zh_TW", SITE + "index-zh.html"),
    "index-id.html": ("id", "id_ID", SITE + "index-id.html"),
    "index-ja.html": ("ja", "ja_JP", SITE + "index-ja.html"),
    "index-ko.html": ("ko", "ko_KR", SITE + "index-ko.html"),
}
UTILITY = ["404.html", "privacy.html", "terms.html"]
VOID = {"meta", "link", "img", "br", "input", "source", "hr"}
# Attributes that hold translated text, or that differ on purpose from page to page
TRANSLATED = {"alt", "content", "placeholder", "aria-label", "lang", "aria-current", "value",
              "data-sending", "data-error", "data-success", "data-captcha"}
# The Chinese page offers the Chinese résumé first
RESUME = {"href", "download", "aria-pressed"}
DASHES = {"\u2014": "em dash", "\u2013": "en dash"}

problems = []


def problem(where, what):
    problems.append(f"{where}: {what}")


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


class Page(HTMLParser):
    """Lists every element with its attributes, and notices tags that are not closed properly."""

    def __init__(self, name):
        super().__init__()
        self.name, self.elements, self.open = name, [], []
        self.feed(read(name))
        if self.open:
            problem(name, f"<{self.open[-1]}> is never closed")

    def handle_starttag(self, tag, attrs):
        self.elements.append((self.getpos()[0], tag, dict(attrs)))
        if tag not in VOID:
            self.open.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.elements.append((self.getpos()[0], tag, dict(attrs)))

    def handle_endtag(self, tag):
        if not self.open or self.open[-1] != tag:
            problem(self.name, f"line {self.getpos()[0]}: </{tag}> closes nothing")
        else:
            self.open.pop()

    def meta(self, key):
        return [a.get("content", "") for _, t, a in self.elements if t == "meta" and key in (a.get("name"), a.get("property"))]

    def links(self, rel):
        return [a for _, t, a in self.elements if t == "link" and a.get("rel") == rel]


def check_page(page):
    name, text = page.name, read(page.name)
    ids = [a["id"] for _, _, a in page.elements if "id" in a]
    for i in sorted({i for i in ids if ids.count(i) > 1}):
        problem(name, f'id "{i}" is used more than once')

    for line, tag, a in page.elements:
        if tag == "img" and "alt" not in a:
            problem(name, f"line {line}: image without alt")
        if a.get("target") == "_blank" and "noopener" not in a.get("rel", ""):
            problem(name, f"line {line}: new-tab link without rel=noopener")
        targets = [a[k] for k in ("href", "src") if a.get(k)]
        targets += [part.split()[0] for part in a.get("srcset", "").split(",") if part.strip()]
        for target in targets:
            if re.match(r"[a-z]+:", target):
                continue
            path, _, anchor = target.partition("#")
            path = unquote(path).lstrip("/") or ("index.html" if target.startswith("/") else name)
            if not (ROOT / path).is_file():
                problem(name, f"line {line}: {target} does not exist")
            elif anchor and path.endswith(".html") and f'id="{anchor}"' not in read(path):
                problem(name, f"line {line}: nothing on {path} has the id {anchor}")

    title = unescape(re.search(r"<title>(.*?)</title>", text, re.S).group(1))
    description = page.meta("description")[0]
    if len(title) >= 60:
        problem(name, f"title is {len(title)} characters, keep it under 60")
    if len(description) >= 155:
        problem(name, f"description is {len(description)} characters, keep it under 155")
    for key, wanted in (("og:title", title), ("twitter:title", title), ("og:description", description), ("twitter:description", description)):
        if page.meta(key) != [wanted]:
            problem(name, f"{key} differs from the page's own title or description")
    return title, description


def check_language(page, title, description):
    name = page.name
    lang, locale, url = LANGUAGES[name]
    if page.elements[0][2].get("lang") != lang:
        problem(name, f'<html lang> should be "{lang}"')
    if [a["href"] for a in page.links("canonical")] != [url] or page.meta("og:url") != [url]:
        problem(name, f"canonical and og:url should both be {url}")
    wanted = {**{v[0]: v[2] for v in LANGUAGES.values()}, "x-default": SITE}
    if {a["hreflang"]: a["href"] for a in page.links("alternate")} != wanted:
        problem(name, "the hreflang list is not complete")
    others = [v[1] for v in LANGUAGES.values() if v[1] != locale]
    if page.meta("og:locale") != [locale] or sorted(page.meta("og:locale:alternate")) != sorted(others):
        problem(name, "og:locale tags are wrong")

    text = read(name)
    try:
        graph = {x["@type"]: x for x in json.loads(re.search(r'ld\+json">(.*?)</script>', text, re.S).group(1))["@graph"]}
    except (AttributeError, KeyError, ValueError) as err:
        problem(name, f"structured data cannot be read ({err})")
        return
    plain = lambda cls: unescape(re.sub(r"<[^>]+>", "", re.search(rf'<p class="{cls}">(.*?)</p>', text, re.S).group(1))).strip()
    for what, has, wants in (
        ("name", graph["ProfilePage"]["name"], title),
        ("page description", graph["ProfilePage"]["description"], description),
        ("jobTitle", graph["Person"]["jobTitle"], plain("role")),
        ("person description", graph["Person"]["description"], plain("lead")),
    ):
        if has != wants:
            problem(name, f"structured data: {what} differs from the page")


def shape(page):
    """The page without its translated parts, so two languages can be compared"""
    out = []
    for line, tag, a in page.elements:
        if tag == "meta" and a.get("name") in ("google-site-verification", "msvalidate.01"):
            continue  # on the English page only
        skip = set(TRANSLATED)
        if a.get("rel") == "canonical":
            skip.add("href")
        if "_CV.pdf" in unquote(a.get("href", "")) or "data-lang" in a:
            skip |= RESUME
        # `value` is only free to differ on the hidden language field
        if "value" in a and a.get("name") != "lang":
            skip.discard("value")
        keys = sorted(a)
        out.append((line, tag, [k for k in keys if k != "aria-current"], {k: v for k, v in a.items() if k not in skip}))
    return out


def check_same_structure(pages):
    base = shape(pages["index.html"])
    for name in list(LANGUAGES)[1:]:
        other = shape(pages[name])
        for (line, *a), (line2, *b) in zip(base, other):
            if a != b:
                problem(name, f"line {line2} no longer matches index.html line {line}: <{b[0]}> {b[2]} against <{a[0]}> {a[2]}")
                break
        else:
            if len(base) != len(other):
                problem(name, f"has {len(other)} elements, index.html has {len(base)}")


def check_projects(page):
    picks = {a["data-pick"]: a["data-category"] for _, _, a in page.elements if "data-pick" in a}
    panels = {a["id"]: a.get("data-category") for _, _, a in page.elements if "project" in a.get("class", "").split()}
    grounds = dict(re.findall(r"'(p-[\w-]+)': \{ build: \w+, ground: '(#\w+)'", read("js/shapes.js")))
    css = read("css/site.css")
    colours = dict(re.findall(r":root\[data-project='(p-[\w-]+)'\] \{ --bg: (#\w+)", css))
    default = re.search(r"^:root \{\s*--bg: (#\w+)", css, re.M).group(1)
    if picks != panels:
        problem("index.html", f"project buttons and panels differ: {picks} / {panels}")
    if set(picks) != set(grounds):
        problem("js/shapes.js", f"PROJECTS does not match the page: {sorted(set(picks) ^ set(grounds))}")
    for project, ground in grounds.items():
        if colours.get(project, default) != ground:
            problem("css/site.css", f"--bg of {project} is {colours.get(project, default)}, but js/shapes.js says {ground}")


def check_rest():
    sitemap = re.findall(r"<loc>(.*?)</loc>", read("sitemap.xml"))
    wanted = [v[2] for v in LANGUAGES.values()] + [SITE + "privacy.html", SITE + "terms.html"]
    if sorted(sitemap) != sorted(wanted):
        problem("sitemap.xml", "does not list exactly the 5 language pages, privacy.html and terms.html")
    for icon in json.loads(read("site.webmanifest"))["icons"]:
        if not (ROOT / icon["src"]).is_file():
            problem("site.webmanifest", f"{icon['src']} does not exist")
    for old, new in re.findall(r'from = "(.*?)"\s+to = "(.*?)"', read("netlify.toml")):
        if not (ROOT / new.lstrip("/")).is_file():
            problem("netlify.toml", f"redirect from {old} goes to {new}, which does not exist")
    texts = [p for pattern in ("*.html", "*.md", "*.toml", "*.txt", "css/*.css", "js/*.js", "scripts/*") for p in ROOT.glob(pattern) if p.is_file()]
    for path in texts:
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for dash, label in DASHES.items():
                if dash in line:
                    problem(path.relative_to(ROOT).as_posix(), f"line {number}: {label}")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    pages = {name: Page(name) for name in [*LANGUAGES, *UTILITY]}
    for name, page in pages.items():
        title, description = check_page(page)
        if name in LANGUAGES:
            check_language(page, title, description)
    check_same_structure(pages)
    check_projects(pages["index.html"])
    check_rest()
    if problems:
        print("\n".join(problems))
        print(f"\n{len(problems)} problem(s) found")
        return 1
    print("All good")
    return 0


if __name__ == "__main__":
    sys.exit(main())
