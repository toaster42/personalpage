"""Check the static portfolio offline, using only Python's standard library."""

import re
import sys
from collections import Counter
from email.utils import format_datetime, parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from posixpath import normpath
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://toaster42.github.io/personalpage/"
NOTES = SITE + "notes/"
FEED = NOTES + "feed.xml"
SITEMAP_NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
PRIVATE = re.compile(
    r"(?:github\.com/|raw\.githubusercontent\.com/|github\.com:)"
    r"toaster42/(?:labassistant|flashalignrt|dorky)(?![\w-])", re.I
)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.canonicals = []
        self.feed_url = None
        self.dates = []
        self.articles = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(reversed(attrs))  # HTML keeps the first occurrence of an attribute.
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "link" and "canonical" in re.split(r"[\t\n\f\r ]+", (attrs.get("rel") or "").lower()):
            href = attrs.get("href")
            self.canonicals.append(href)
            if href is not None:
                attrs["href"] = href.strip()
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


def check_article_canonicals(articles):
    for url in sorted(articles):
        path = url[len(SITE):]
        page = pages.get(path) if url.startswith(SITE) else None
        if page is None:
            errors.append(f"{url}: cannot check the article canonical, missing HTML page")
        elif len(page.canonicals) != 1:
            errors.append(f"{path}: expected exactly one canonical declaration for {url}, found {len(page.canonicals)}")
        elif not (canonical := (page.canonicals[0] or "").strip()):
            errors.append(f"{path}: empty canonical URL, expected {url}")
        elif canonical != url:
            errors.append(f"{path}: canonical URL mismatch, expected {url}")


def check_sitemap(articles):
    try:
        text = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
        if PRIVATE.search(unquote(text)):
            errors.append("sitemap.xml: private repository URL")
        root = ElementTree.fromstring(text)
    except (OSError, UnicodeError, ElementTree.ParseError) as error:
        errors.append(f"sitemap.xml: cannot read sitemap: {error}")
        return

    entries = root.findall(f"{SITEMAP_NS}url")
    if root.tag != f"{SITEMAP_NS}urlset" or not entries:
        errors.append("sitemap.xml: expected a namespaced urlset with at least one url entry")
        return

    counts = Counter()
    for number, entry in enumerate(entries, 1):
        locations = entry.findall(f"{SITEMAP_NS}loc")
        if len(locations) != 1 or len(locations[0]) or not (location := (locations[0].text or "").strip()):
            errors.append(f"sitemap.xml: url entry {number} must contain exactly one nonempty loc")
        else:
            counts[location] += 1

    article_paths = {normpath(unquote(urlsplit(url).path)): url for url in articles}
    for number, loc in enumerate(root.iterfind(".//{*}loc"), 1):
        location = (loc.text or "").strip()
        if not location:
            continue
        try:
            path = normpath(unquote(urlsplit(urljoin(SITE + "sitemap.xml", location)).path))
        except ValueError:
            errors.append(f"sitemap.xml: invalid URL in loc {number}")
            continue
        links.append(("sitemap.xml", location))
        expected = article_paths.get(path)
        if expected is not None and location != expected:
            errors.append(f"sitemap.xml: alternate article location in loc {number}, expected {expected}")

    for url in sorted(articles):
        if counts[url] != 1:
            reason = "missing article location" if counts[url] == 0 else "duplicate article location"
            errors.append(f"sitemap.xml: {reason} for {url} (found {counts[url]}, expected 1)")


def check_feed(articles):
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

    index = pages["notes/index.html"]
    if not index.canonicals or index.canonicals[-1] != NOTES:
        errors.append("Notes index canonical URL differs from the RSS channel link")
    indexed = [url for url in (urljoin(NOTES, href) for href in index.links) if url in articles]
    items = channel.findall("item")
    urls = [item.findtext("link") for item in items]
    if not items or urls != indexed or len(set(urls)) != len(urls) or set(urls) != articles:
        errors.append("RSS and index must list each Finder article once, in the same order")
        for url in sorted(articles.difference(urls)):
            errors.append(f"RSS feed: missing Finder article link {url}")
        return
    previous = None
    dates = []
    for item, url in zip(items, urls):
        page = pages.get(url[len(SITE):])
        if not url.startswith(NOTES) or not page or item.findtext("guid") != url:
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
    if path == "sitemap.xml" or ".git" in file.parts or file.suffix not in {".html", ".js", ".css", ".svg", ".md", ".xml", ".txt", ".json"}:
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
    elif path == "robots.txt":
        links.extend((path, url) for url in re.findall(r"(?im)^sitemap:\s*(\S+)", text))

articles = set(pages["index.html"].articles)
check_article_canonicals(articles)
check_sitemap(articles)
check_feed(articles)
for source, href in links:
    try:
        reference = urlsplit(href)
        url = urljoin(SITE + source, href)
    except ValueError:
        errors.append(f"{source}: invalid link URL")
        continue
    display_href = href.partition("?")[0]
    if not url.startswith(SITE):
        if not reference.netloc and not reference.scheme:
            errors.append(f"{source}: link leaves the project directory: {display_href}")
        continue
    target = urlsplit(url[len(SITE):])
    path = unquote(target.path)
    if not path or path.endswith("/"):
        path += "index.html"
    if not (ROOT / path).is_file():
        errors.append(f"{source}: missing file: {display_href}")
    elif target.fragment and path in pages and unquote(target.fragment) not in pages[path].ids:
        errors.append(f"{source}: missing fragment: {display_href}")

if errors:
    sys.exit("\n".join(errors))
print(f"Checked {len(pages)} pages and RSS. No broken internal links or private repository URLs.")
