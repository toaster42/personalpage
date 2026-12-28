"""Offline checks for the featured project presentation and its public inputs."""

import json
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1]
SVG = "{http://www.w3.org/2000/svg}"
PER_ASSET = 8 * 1024
TOTAL_ASSETS = 24 * 1024
FEATURED = {
    "cinchrt": {
        "name": "CinchRT",
        "group": "applications",
        "caption": "On-device coding",
        "summary": "The local LiteRT workflow supports inline diff previews and human approval gates.",
        "badge": "Public · Active Dev",
        "destination": "https://github.com/toaster42/CinchRT",
        "readme": "on-device LiteRT coding with inline diff previews and human approval gates",
    },
    "glidepad": {
        "name": "GlidePad",
        "group": "applications",
        "caption": "Wi-Fi and Bluetooth",
        "summary": "The trackpad supports local Wi-Fi UDP or native Bluetooth HID, with minimum-jerk touch smoothing.",
        "badge": "Public · Active",
        "destination": "https://github.com/toaster42/GlidePad",
        "readme": "local Wi-Fi UDP or native Bluetooth HID with minimum-jerk touch smoothing",
    },
    "dorky": {
        "name": "Dorky",
        "group": "research",
        "caption": "Vulkan inference research",
        "summary": (
            "The Dory 2.0 4B Vulkan port was followed by a desktop deadline study on a Ryzen 7 7735HS "
            "with a Radeon 680M iGPU. The Pixel Fold sweep is a separate experiment."
        ),
        "badge": "Private Repo · Research",
        "destination": "./notes/dorky.html",
        "readme": (
            "Dory 2.0 4B Vulkan inference, a desktop deadline study, a separate Pixel Fold sweep and conversation history"
        ),
    },
}
SVG_ATTRIBUTES = {
    "svg": {"width", "height", "viewBox"},
    "rect": {"x", "y", "width", "height", "rx", "fill", "stroke", "stroke-width"},
    "circle": {"cx", "cy", "r", "fill", "stroke", "stroke-width"},
    "path": {"d", "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"},
}


def artwork_path(key):
    return f"./assets/project-cards/{key}.svg"


class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cards = {}
        self.card = None
        self.text = None

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        classes = (attrs.get("class") or "").split()
        if "featured-project" in classes:
            key = attrs.get("data-project")
            if self.card is not None or tag != "button" or key not in FEATURED or key in self.cards:
                raise ValueError("Unexpected featured card")
            if attrs.get("aria-haspopup") != "dialog" or "disabled" in attrs or "tabindex" in attrs:
                raise ValueError("Unexpected featured card activation")
            self.card = {"group": attrs.get("data-group"), "images": [], "name": "", "caption": ""}
            self.cards[key] = self.card
        elif self.card is not None:
            if tag in {"a", "button", "input", "select", "textarea"} or "tabindex" in attrs or "hidden" in attrs:
                raise ValueError("Unexpected nested featured card control")
            if tag == "img":
                self.card["images"].append((attrs.get("src"), attrs.get("alt")))
            elif "featured-project-name" in classes:
                self.text = "name"
            elif "featured-project-caption" in classes:
                self.text = "caption"

    def handle_endtag(self, tag):
        if tag in {"span", "small"}:
            self.text = None
        elif tag == "button":
            self.card = None

    def handle_data(self, text):
        if self.card is not None and self.text:
            self.card[self.text] += text


def validate_cards(html):
    parser = Cards()
    parser.feed(html)
    parser.close()
    if parser.cards.keys() != FEATURED.keys():
        raise ValueError("Missing featured card")
    for key, expected in FEATURED.items():
        card = parser.cards[key]
        if any(card[field] != expected[field] for field in ("group", "name", "caption")):
            raise ValueError(f"Unexpected card content for {key}")
        if card["images"] != [(artwork_path(key), "")]:
            raise ValueError(f"Expected one local decorative card image for {key}")


def validate_dialogs(script):
    match = re.search(r"^const FEATURED_PROJECTS = (\{[\s\S]*?^\});$", script, re.M)
    if not match:
        raise ValueError("Missing featured dialog presentation")
    data = json.loads(match[1])
    if not isinstance(data, dict) or data.keys() != FEATURED.keys():
        raise ValueError("Unexpected featured dialog projects")
    for key, expected in FEATURED.items():
        if data[key] != {
            "image": artwork_path(key), "caption": expected["caption"], "summary": expected["summary"],
        }:
            raise ValueError(f"Unsupported featured dialog content for {key}")
        project = re.search(rf"^  {key}: \{{([\s\S]*?)^  \}},$", script, re.M)
        if project is None:
            raise ValueError(f"Missing original project data for {key}")
        badges = re.findall(r"(?m)^\s*visibility: '([^']+)'", project[1])
        if badges != [expected["badge"]]:
            raise ValueError(f"Unexpected visibility for {key}")
        links = re.findall(r"""href:\s*(['"])([^'"]+)\1""", project[1])
        if [href for _, href in links] != [expected["destination"]]:
            raise ValueError(f"Unexpected project destination for {key}")


def validate_assets(assets):
    if assets.keys() != FEATURED.keys():
        raise ValueError("Missing featured artwork")
    if sum(map(len, assets.values())) > TOTAL_ASSETS or any(len(data) > PER_ASSET for data in assets.values()):
        raise ValueError("Featured artwork exceeds its byte budget")
    if len(set(assets.values())) != len(assets):
        raise ValueError("Duplicate featured artwork")
    for data in assets.values():
        if b"<!DOCTYPE" in data or b"<!ENTITY" in data or b"<?" in data:
            raise ValueError("Unexpected SVG declaration")
        try:
            svg = ElementTree.fromstring(data)
        except ElementTree.ParseError:
            raise ValueError("Invalid featured SVG markup") from None
        if svg.tag != SVG + "svg" or svg.attrib != {"width": "160", "height": "100", "viewBox": "0 0 160 100"}:
            raise ValueError("Unexpected SVG dimensions")
        if len(svg) == 0:
            raise ValueError("Empty featured artwork")
        for node in svg.iter():
            attributes = SVG_ATTRIBUTES.get(node.tag.removeprefix(SVG), set()) if node.tag.startswith(SVG) else set()
            if not attributes or set(node.attrib) - attributes or (node.text or "").strip():
                raise ValueError("Unexpected SVG content")
            if any(not re.fullmatch(r"none|#[\da-fA-F]{3}|#[\da-fA-F]{6}", node.get(name)) for name in
                   ("fill", "stroke") if name in node.attrib):
                raise ValueError("Unexpected SVG paint")


class ProjectCardRefresh(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.js = (ROOT / "script.js").read_text(encoding="utf-8")
        cls.readme = (ROOT / "README.md").read_text(encoding="utf-8")

    def assert_rejected(self, validate, content, reason):
        with self.assertRaisesRegex(ValueError, reason) as rejected:
            validate(content)
        self.assertNotIn("fixture-unpublished", str(rejected.exception))

    def test_exactly_three_featured_cards_have_matching_visible_text_and_art(self):
        validate_cards(self.html)
        cases = (
            (self.html.replace('class="item featured-project"', 'class="item"', 1), "Missing featured card"),
            (self.html.replace('data-project="cinchrt"', 'data-project="glidepad"', 1), "Unexpected featured card"),
            (self.html.replace("On-device coding", "", 1), "Unexpected card content for cinchrt"),
            (self.html.replace("On-device coding", "fixture-unpublished", 1), "Unexpected card content for cinchrt"),
            (self.html.replace("project-cards/cinchrt.svg", "project-cards/glidepad.svg", 1), "decorative card image"),
            (self.html.replace('height="100" alt=""', 'height="100" alt="fixture-unpublished"', 1), "decorative card image"),
            (self.html.replace('<small class="featured-project-caption">',
                               '<small hidden class="featured-project-caption">', 1), "nested featured card control"),
        )
        for html, reason in cases:
            with self.subTest(reason=reason):
                self.assert_rejected(validate_cards, html, reason)

    def test_dialogs_use_public_allowlist_and_existing_destinations_and_badges(self):
        validate_dialogs(self.js)
        cases = (
            (self.js.replace('"cinchrt": {', '"flashalignrt": {', 1), "Unexpected featured dialog projects"),
            (self.js.replace("The local LiteRT workflow supports inline diff previews and human approval gates.",
                             "fixture-unpublished release", 1), "Unsupported featured dialog content for cinchrt"),
            (self.js.replace("visibility: 'Public · Active Dev'", "visibility: 'fixture-unpublished'", 1),
             "Unexpected visibility for cinchrt"),
            (self.js.replace("https://github.com/toaster42/GlidePad",
                             "https://example.invalid/fixture-unpublished", 1), "Unexpected project destination for glidepad"),
            (self.js.replace("href: './notes/dorky.html' }",
                             "href: './notes/dorky.html' }, { href: './fixture-unpublished' }", 1),
             "Unexpected project destination for dorky"),
        )
        for script, reason in cases:
            with self.subTest(reason=reason):
                self.assert_rejected(validate_dialogs, script, reason)

    def test_artwork_is_small_local_static_geometry(self):
        assets = {key: (ROOT / artwork_path(key)).read_bytes() for key in FEATURED}
        validate_assets(assets)
        svg = b'<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100">'
        fixtures = (
            ({key: data for key, data in assets.items() if key != "dorky"}, "Missing featured artwork"),
            ({**assets, "dorky": assets["cinchrt"]}, "Duplicate featured artwork"),
            ({**assets, "dorky": b" " * (PER_ASSET + 1)}, "byte budget"),
            ({**assets, "dorky": b'<?xml-stylesheet href="https://example.invalid/fixture-unpublished"?>'
              + assets["dorky"]}, "Unexpected SVG declaration"),
            ({**assets, "dorky": svg + b'<image href="https://example.invalid/fixture-unpublished"/></svg>'},
             "Unexpected SVG content"),
            ({**assets, "dorky": svg + b'<rect width="90" onclick="fixture-unpublished"/></svg>'},
             "Unexpected SVG content"),
            ({**assets, "dorky": svg + b'<script>fixture-unpublished</script></svg>'},
             "Unexpected SVG content"),
            ({**assets, "dorky": svg + b'<path fill="url(https://example.invalid/fixture-unpublished)"/></svg>'},
             "Unexpected SVG paint"),
        )
        for documents, reason in fixtures:
            with self.subTest(reason=reason):
                self.assert_rejected(validate_assets, documents, reason)

    def test_readme_retains_published_project_destinations_and_milestones(self):
        for key, expected in FEATURED.items():
            with self.subTest(project=key):
                destination = expected["destination"].removeprefix("./")
                self.assertIn(f'[{expected["name"]}]({destination}) ({expected["readme"]})', self.readme)


if __name__ == "__main__":
    unittest.main()
