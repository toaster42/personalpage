"""Check the static portfolio offline, using only Python's standard library."""

import re
import sys
from email.utils import format_datetime, parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://toaster42.github.io/personalpage/"
NOTES = SITE + "notes/"
FEED = NOTES + "feed.xml"
PRIVATE = re.compile(
    r"(?:github\.com/|raw\.githubusercontent\.com/|github\.com:)"
    r"toaster42/(?:labassistant|flashalignrt|dorky)(?![\w-])", re.I
)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.canonical = None
        self.feed_url = None
        self.dates = []
        self.articles = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        if tag == "link" and attrs.get("rel") == "alternate" and attrs.get("type") == "application/rss+xml":
            self.feed_url = attrs.get("href")
        if tag == "time" and attrs.get("datetime"):
            self.dates.append(attrs["datetime"])
        if tag == "a" and "data-note" in attrs:
            self.articles.append(urljoin(SITE, attrs.get("href", "")))
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.links.append(attrs[key])
        if attrs.get("property") in ("og:image", "og:url") or attrs.get("name") == "twitter:image":
            self.links.append(attrs["content"])


def check_feed():
    """Keep the static RSS snapshot in sync with the articles visible in Finder."""
    try:
        root = ElementTree.parse(ROOT / "notes/feed.xml").getroot()
    except (OSError, ElementTree.ParseError) as error:
        errors.append(f"Cannot read RSS feed: {error}")
        return
    channel = root.find("channel")
    if root.tag != "rss" or root.get("version") != "2.0" or channel is None:
        errors.append("Expected an RSS 2.0 channel")
        return
    if channel.findtext("link") != NOTES or not channel.findtext("title") or not channel.findtext("description"):
        errors.append("Missing RSS channel metadata or incorrect notes URL")
    self_link = channel.find("{http://www.w3.org/2005/Atom}link[@rel='self']")
    if self_link is None or self_link.get("href") != FEED or self_link.get("type") != "application/rss+xml":
        errors.append("Incorrect RSS self link")

    articles = pages["index.html"].articles
    index = pages["notes/index.html"]
    if index.canonical != NOTES:
        errors.append("Notes index canonical URL differs from the RSS channel link")
    indexed = [url for url in (urljoin(NOTES, href) for href in index.links) if url in articles]
    items = channel.findall("item")
    urls = [item.findtext("link") for item in items]
    if not items or urls != indexed or len(set(urls)) != len(urls) or set(urls) != set(articles):
        errors.append("RSS and index must list each Finder article once, in the same order")
        return
    previous = None
    dates = []
    for item, url in zip(items, urls):
        page = pages.get(url[len(SITE):])
        if not url.startswith(NOTES) or not page or page.canonical != url or item.findtext("guid") != url:
            errors.append(f"{url}: expected the article canonical URL as link and GUID")
            continue
        if not item.findtext("title") or not item.findtext("description"):
            errors.append(f"{url}: missing RSS title or summary")
        dates.extend(page.dates)
        raw = item.findtext("pubDate", "")
        try:
            stamp = parsedate_to_datetime(raw)
            if not stamp.tzinfo or format_datetime(stamp, usegmt=True) != raw:
                raise ValueError
        except (TypeError, ValueError, OverflowError):
            errors.append(f"{url}: invalid RSS publication date, expected GMT")
            continue
        if not page.dates or stamp.date().isoformat() != page.dates[0] or (previous and stamp > previous):
            errors.append(f"{url}: check first publication date and newest-first order")
        previous = stamp
    if dates != index.dates:
        errors.append("Index publication and update dates differ from article dates")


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
        pages[path] = page
        if (path == "index.html" or path.startswith("notes/")) and urljoin(SITE + path, page.feed_url or "") != FEED:
            errors.append(f"{path}: missing RSS discovery link")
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

check_feed()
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
    elif target.fragment and path in pages and unquote(target.fragment) not in pages[path].ids:
        errors.append(f"{source}: missing fragment: {href}")

if errors:
    sys.exit("\n".join(errors))
print(f"Checked {len(pages)} pages and RSS. No broken internal links or private repository URLs.")
