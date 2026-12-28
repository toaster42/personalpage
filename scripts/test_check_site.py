"""Offline CLI regression tests for the static site checker."""

import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


OWNER = "toaster42"
SITE = f"https://{OWNER}.github.io/personalpage/"
NOTES = SITE + "notes/"
FEED = NOTES + "feed.xml"
DISCOVERY = f'<link rel="alternate" type="application/rss+xml" href="{FEED}">'
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ARTICLES = ("first", "second")
DATES = {
    "first": ("2025-01-03", "Fri, 03 Jan 2025 12:00:00 GMT"),
    "second": ("2025-01-02", "Thu, 02 Jan 2025 12:00:00 GMT"),
    "third": ("2025-01-01", "Wed, 01 Jan 2025 12:00:00 GMT"),
}


def url(article):
    return f"{NOTES}{article}.html"


def canonical(href):
    return f'<link rel="canonical" href="{href}">'


class CheckSiteTest(unittest.TestCase):
    def setUp(self):
        fixture = tempfile.TemporaryDirectory()
        self.addCleanup(fixture.cleanup)
        self.root = Path(fixture.name)
        (self.root / "scripts").mkdir()
        self.checker = self.root / "scripts/check_site.py"
        shutil.copyfile(Path(__file__).with_name("check_site.py"), self.checker)
        self.write("assets/icon.svg", '<svg xmlns="http://www.w3.org/2000/svg"/>')
        self.write("robots.txt", f"Sitemap: {SITE}sitemap.xml\n")
        self.publish(ARTICLES)
        self.locations = [SITE, NOTES, *map(url, ARTICLES)]
        self.write_sitemap(self.locations)

    def write(self, path, text):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(text, encoding="utf-8")

    def replace(self, path, before, after):
        text = (self.root / path).read_text(encoding="utf-8")
        self.assertIn(before, text)
        self.write(path, text.replace(before, after, 1))

    def write_article(self, article, declarations):
        date, _ = DATES[article]
        self.write(f"notes/{article}.html", f"""<!doctype html>
<html><head>{DISCOVERY}{declarations}</head>
<body><time id="article" datetime="{date}">{date}</time></body></html>
""")

    def publish(self, articles):
        finder = "".join(f'<a href="{url(article)}" data-note>{article}</a>' for article in articles)
        self.write("index.html", f"""<!doctype html>
<html><head>{DISCOVERY}</head><body>{finder}
<a href="notes/">Notes</a><a href="notes/first.html#article">First</a>
<img src="assets/icon.svg" alt=""></body></html>
""")
        self.write_index(articles)
        for article in articles:
            self.write_article(article, canonical(url(article)))
        self.write_feed(articles)

    def write_index(self, articles):
        entries = []
        for article in articles:
            date, _ = DATES[article]
            entries.append(f'<a href="{url(article)}">{article}</a><time datetime="{date}">{date}</time>')
        self.write("notes/index.html", f"""<!doctype html>
<html><head>{DISCOVERY}{canonical(NOTES)}</head><body>{"".join(entries)}</body></html>
""")

    def write_feed(self, articles):
        items = []
        for article in articles:
            _, stamp = DATES[article]
            items.append(f"""<item><title>{article}</title><description>Summary</description>
<link>{url(article)}</link><guid>{url(article)}</guid><pubDate>{stamp}</pubDate></item>""")
        self.write("notes/feed.xml", f"""<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel><title>Research</title><description>Notes</description><link>{NOTES}</link>
<atom:link rel="self" type="application/rss+xml" href="{FEED}"/>{"".join(items)}</channel></rss>
""")

    def write_sitemap_entries(self, entries):
        self.write("sitemap.xml", f'<urlset xmlns="{SITEMAP_NS}">{"".join(entries)}</urlset>')

    def write_sitemap(self, locations):
        self.write_sitemap_entries(f"<url><loc>{location}</loc></url>" for location in locations)

    def run_checker(self):
        return subprocess.run(
            [sys.executable, "-B", str(self.checker)],
            cwd=self.root, capture_output=True, text=True, encoding="utf-8", timeout=15,
        )

    def assert_passes(self):
        result = self.run_checker()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("No broken internal links", result.stdout)

    def assert_fails(self, *diagnostics):
        result = self.run_checker()
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertNotIn("Traceback", result.stderr)
        for diagnostic in diagnostics:
            self.assertIn(diagnostic, result.stderr)
        return result.stderr

    def test_valid_site_and_reordered_sitemap(self):
        self.assert_passes()
        self.write_sitemap(f" \n{location}\t " for location in reversed(self.locations))
        self.assert_passes()

    def test_finder_article_adds_sitemap_requirement(self):
        self.publish((*ARTICLES, "third"))
        self.write_sitemap([*self.locations, url("third")])
        self.assert_passes()
        self.write_sitemap(self.locations)
        self.assert_fails(f"sitemap.xml: missing article location for {url('third')}")

    def test_unpublished_html_does_not_require_sitemap_location_or_canonical(self):
        self.write_article("third", "")
        self.assert_passes()

    def test_duplicate_article_location(self):
        self.write_sitemap([*self.locations, url("first")])
        self.assert_fails(f"sitemap.xml: duplicate article location for {url('first')}")

    def test_missing_sitemap_file(self):
        (self.root / "sitemap.xml").unlink()
        self.assert_fails("sitemap.xml: cannot read sitemap")

    def test_unreadable_sitemap_file(self):
        (self.root / "sitemap.xml").write_bytes(b"\xff")
        self.assert_fails("sitemap.xml: cannot read sitemap")

    def test_invalid_sitemap_xml(self):
        self.write("sitemap.xml", "<urlset>")
        self.assert_fails("sitemap.xml: cannot read sitemap")

    def test_empty_sitemap(self):
        self.write_sitemap([])
        self.assert_fails("sitemap.xml: expected a namespaced urlset")

    def test_url_entries_require_one_nonempty_location(self):
        valid = [f"<url><loc>{location}</loc></url>" for location in self.locations]
        for entry in ("<url/>", "<url><loc>  </loc></url>",
                      f"<url><loc>{NOTES}</loc><loc>{NOTES}</loc></url>",
                      f"<url><loc>{NOTES}<unexpected/>suffix</loc></url>"):
            with self.subTest(entry=entry):
                self.write_sitemap_entries([*valid, entry])
                self.assert_fails("sitemap.xml: url entry 5 must contain exactly one nonempty loc")

    def test_sitemap_still_checks_unrelated_locations(self):
        self.write_sitemap([*self.locations, SITE + "missing.html"])
        self.assert_fails(f"sitemap.xml: missing file: {SITE}missing.html")

    def test_canonical_is_a_case_insensitive_rel_token_with_trimmed_url(self):
        self.write_article("first", f'<link rel="author CaNoNiCaL" href="  {url("first")}  ">')
        self.assert_passes()

    def test_article_canonical_is_required_and_nonempty(self):
        for declaration, reason in (
            ("", f"expected exactly one canonical declaration for {url('first')}, found 0"),
            ('<link rel="canonical">', "empty canonical URL"),
            (canonical(""), "empty canonical URL"),
            (canonical("  "), "empty canonical URL"),
        ):
            with self.subTest(declaration=declaration):
                self.write_article("first", declaration)
                self.assert_fails(f"notes/first.html: {reason}", url("first"))

    def test_duplicate_canonical_declarations_in_either_order(self):
        good = canonical(url("first"))
        other = canonical(url("second"))
        for declarations in (good + good, good + other, other + good):
            with self.subTest(declarations=declarations):
                self.write_article("first", declarations)
                self.assert_fails(f"expected exactly one canonical declaration for {url('first')}, found 2")

    def test_article_canonical_cannot_point_to_another_article(self):
        for declaration in (canonical(url("second")),
                            f'<link rel="canonical" href="{url("second")}" href="{url("first")}">'):
            with self.subTest(declaration=declaration):
                self.write_article("first", declaration)
                self.assert_fails(f"notes/first.html: canonical URL mismatch, expected {url('first')}")

    def test_article_canonical_rejects_invalid_and_noncanonical_urls(self):
        for href in ("first.html", url("first") + "?view=1", "https://[invalid/notes/first.html"):
            with self.subTest(href=href):
                self.write_article("first", canonical(href))
                self.assert_fails(f"notes/first.html: canonical URL mismatch, expected {url('first')}")

    def test_sitemap_article_variants_fail_with_or_without_matching_location(self):
        expected = url("first")
        variants = (
            "notes/first.html", expected.replace("https:", "http:"),
            expected.replace("toaster42.github.io", "example.org"),
            NOTES + "../notes/first.html", NOTES + "%66irst.html",
            expected + "?view=1", expected + "#article",
        )
        for variant in variants:
            for include_canonical in (False, True):
                with self.subTest(variant=variant, include_canonical=include_canonical):
                    locations = [location for location in self.locations if include_canonical or location != expected]
                    self.write_sitemap([*locations, variant])
                    self.assert_fails(
                        f"sitemap.xml: alternate article location in loc {len(locations) + 1}, expected {expected}"
                    )
        self.write_sitemap([*self.locations, expected + "?token=fixture-only#missing"])
        diagnostics = self.assert_fails("sitemap.xml: alternate article location", "sitemap.xml: missing fragment")
        self.assertNotIn("fixture-only", diagnostics)

    def test_article_and_sitemap_checks_run_when_feed_is_invalid(self):
        self.write("notes/feed.xml", "<rss>")
        self.write_article("first", "")
        self.write_sitemap([location for location in self.locations if location != url("first")])
        self.assert_fails("Cannot read RSS feed", "notes/first.html: expected exactly one canonical",
                          f"sitemap.xml: missing article location for {url('first')}")

    def test_rss_link_must_match_finder_article(self):
        self.replace("notes/feed.xml", f"<link>{url('first')}</link>", f"<link>{url('first')}?view=1</link>")
        self.assert_fails(f"RSS feed: missing Finder article link {url('first')}")

    def test_rss_guid_must_match_finder_article(self):
        self.replace("notes/feed.xml", f"<guid>{url('first')}</guid>", f"<guid>{url('second')}</guid>")
        self.assert_fails(f"{url('first')}: expected the article canonical URL as link and GUID")

    def test_rss_item_coverage(self):
        self.write_feed(("second",))
        self.assert_fails("RSS and index must list each Finder article once", url("first"))

    def test_index_order(self):
        self.write_index(tuple(reversed(ARTICLES)))
        self.assert_fails("RSS and index must list each Finder article once, in the same order")

    def test_rss_newest_first_order(self):
        articles = tuple(reversed(ARTICLES))
        self.write_feed(articles)
        self.write_index(articles)
        self.assert_fails(f"{url('first')}: check first publication date and newest-first order")

    def test_rss_publication_date_matches_article(self):
        self.replace("notes/feed.xml", DATES["first"][1], "Sat, 04 Jan 2025 12:00:00 GMT")
        self.assert_fails(f"{url('first')}: check first publication date and newest-first order")

    def test_older_validation_failures_remain_visible(self):
        cases = (
            ("index.html", DISCOVERY, "", "index.html: missing RSS discovery link"),
            ("notes/feed.xml", "<title>Research</title>", "<title/>", "Missing RSS channel metadata"),
            ("notes/feed.xml", DATES["first"][1], "invalid", "invalid RSS publication date, expected GMT"),
            ("notes/index.html", DATES["first"][0], "2025-01-04", "Index publication and update dates differ"),
            ("index.html", 'href="notes/"', 'href="missing.html"', "index.html: missing file: missing.html"),
            ("index.html", "#article", "#missing", "index.html: missing fragment: notes/first.html#missing"),
            ("index.html", "assets/icon.svg", "assets/missing.svg", "index.html: missing file: assets/missing.svg"),
            ("robots.txt", "sitemap.xml", "missing.xml", f"robots.txt: missing file: {SITE}missing.xml"),
            ("index.html", "</body>", f"<!-- https://github.com/{OWNER}/dorky --></body>",
             "index.html: private repository URL"),
        )
        for path, before, after, diagnostic in cases:
            with self.subTest(path=path, diagnostic=diagnostic):
                original = (self.root / path).read_text(encoding="utf-8")
                self.replace(path, before, after)
                try:
                    self.assert_fails(diagnostic)
                finally:
                    self.write(path, original)


if __name__ == "__main__":
    unittest.main()
