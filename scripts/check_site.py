"""Check the static portfolio offline, using only Python's standard library."""

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://toaster42.github.io/personalpage/"
PRIVATE = re.compile(
    r"(?:github\.com/|raw\.githubusercontent\.com/|github\.com:)"
    r"toaster42/(?:labassistant|flashalignrt|dorky)(?![\w-])", re.I
)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.links.append(attrs[key])
        if attrs.get("property") in ("og:image", "og:url") or attrs.get("name") == "twitter:image":
            self.links.append(attrs["content"])


pages = {}
links = []
errors = []
for file in ROOT.rglob("*"):
    path = file.relative_to(ROOT).as_posix()
    if ".git" in file.parts or file.suffix not in {".html", ".js", ".css", ".svg", ".md", ".xml", ".txt", ".json"}:
        continue
    text = file.read_text(encoding="utf-8")
    if PRIVATE.search(unquote(text)):
        errors.append(f"{path}: private repository URL")
    if file.suffix == ".html":
        page = Page()
        page.feed(text)
        pages[path] = page.ids
        links.extend((path, href) for href in page.links)
    elif path == "script.js":
        # Preview loads its local screenshots only when opened.
        links.extend(("index.html", f"assets/preview/{name}.png")
                     for name in re.findall(r"file: '([\w-]+)'", text))
        # Project dialog actions are resolved relative to the homepage.
        links.extend(("index.html", href) for href in re.findall(r"""\bhref:\s*['"]([^'"]+)""", text))
    elif path == "sitemap.xml":
        links.extend((path, loc.text) for loc in ElementTree.fromstring(text).iterfind(".//{*}loc"))
    elif path == "robots.txt":
        links.extend((path, url) for url in re.findall(r"(?im)^sitemap:\s*(\S+)", text))

for source, href in links:
    url = urljoin(SITE + source, href)
    if not url.startswith(SITE):
        if not urlsplit(href).netloc and not urlsplit(href).scheme:
            errors.append(f"{source}: link leaves the project directory: {href}")
        continue
    target = urlsplit(url[len(SITE):])
    path = unquote(target.path)
    if not path or path.endswith("/"):
        path += "index.html"
    if not (ROOT / path).is_file():
        errors.append(f"{source}: missing file: {href}")
    elif target.fragment and path in pages and unquote(target.fragment) not in pages[path]:
        errors.append(f"{source}: missing fragment: {href}")

if errors:
    sys.exit("\n".join(errors))
print(f"Checked {len(pages)} pages. No broken internal links or private repository URLs.")
