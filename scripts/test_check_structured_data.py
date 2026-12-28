"""Validate the homepage's published structured data offline."""

import json
import unittest
from copy import deepcopy
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CONTEXT = "https://schema.org"
HOME = "https://toaster42.github.io/personalpage/"
PERSON = {
    "@type": "Person",
    "name": "Mike Troester",
    "url": HOME,
    "sameAs": ["https://github.com/toaster42"],
}
PROJECTS = {
    "0G Factory": "https://github.com/toaster42/0g-factory",
    "CinchRT": "https://github.com/toaster42/CinchRT",
    "GlidePad": "https://github.com/toaster42/GlidePad",
    "Light Patterns": "https://github.com/toaster42/Light-Patterns",
    "ToasterOS": "https://github.com/toaster42/ToasterOS",
}
PROJECT_FIELDS = {"@type", "name", "codeRepository"}
HEAD_CONTAINERS = {"noscript", "script", "style", "template", "title"}
HEAD_TAGS = HEAD_CONTAINERS | {"base", "link", "meta"}


class Homepage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.past_head = False
        self.head_containers = []
        self.canonicals = []
        self.og_urls = []
        self.blocks = []
        self.block = None

    def handle_starttag(self, tag, attributes):
        attrs = dict(reversed(attributes))
        if tag == "head" and not self.in_head and not self.past_head:
            self.in_head = True
            return
        directly_in_head = self.in_head and not self.head_containers
        if directly_in_head and tag not in HEAD_TAGS:
            self.leave_head()
            directly_in_head = False
        elif not self.in_head and tag != "html":
            self.leave_head()
        if self.in_head and tag in HEAD_CONTAINERS:
            self.head_containers.append(tag)
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split():
            self.canonicals.append(attrs.get("href") if directly_in_head else None)
        elif tag == "meta" and (attrs.get("property") or "").lower() == "og:url":
            self.og_urls.append(attrs.get("content") if directly_in_head else None)
        elif tag == "script" and (attrs.get("type") or "").strip().lower() == "application/ld+json":
            if not directly_in_head or "src" in attrs:
                raise ValueError("JSON-LD must be inline directly in the homepage head")
            self.block = []

    def handle_startendtag(self, tag, attributes):
        # The slash does not close non-void HTML elements.
        self.handle_starttag(tag, attributes)

    def handle_data(self, data):
        if self.block is not None:
            self.block.append(data)
        elif not self.past_head and not self.head_containers and data.strip(" \t\n\f\r"):
            self.leave_head()

    def handle_endtag(self, tag):
        if tag == "script" and self.block is not None:
            self.blocks.append("".join(self.block))
            self.block = None
        if self.head_containers:
            if self.head_containers[-1] == tag:
                self.head_containers.pop()
        elif tag == "head":
            self.leave_head()

    def leave_head(self):
        self.in_head = False
        self.past_head = True


def unique_fields(pairs):
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError("JSON-LD contains a duplicate key")
    return fields


def reject_constant(_constant):
    raise ValueError("JSON-LD contains a nonstandard constant")


def validate_homepage(html):
    page = Homepage()
    page.feed(html)
    page.close()
    if page.block is not None:
        raise ValueError("JSON-LD script is unclosed")
    if len(page.blocks) != 1:
        raise ValueError("Expected exactly one JSON-LD script")
    if page.canonicals != [HOME]:
        raise ValueError("Expected one canonical homepage URL")
    if page.og_urls != [HOME]:
        raise ValueError("Expected one Open Graph homepage URL")

    try:
        data = json.loads(page.blocks[0], object_pairs_hook=unique_fields, parse_constant=reject_constant)
    except json.JSONDecodeError:
        raise ValueError("Invalid JSON-LD syntax") from None
    if not isinstance(data, dict) or data.keys() != {"@context", "@graph"}:
        raise ValueError("Unexpected JSON-LD document fields")
    if data["@context"] != CONTEXT:
        raise ValueError("Unexpected JSON-LD context")
    graph = data["@graph"]
    if not isinstance(graph, list) or any(not isinstance(node, dict) for node in graph):
        raise ValueError("Expected a graph of JSON-LD objects")

    people = [node for node in graph if node.get("@type") == "Person"]
    projects = [node for node in graph if node.get("@type") == "SoftwareSourceCode"]
    if len(people) + len(projects) != len(graph):
        raise ValueError("Unexpected JSON-LD node type")
    if len(people) != 1:
        raise ValueError("Expected exactly one Person node")
    person = people[0]
    if person.keys() != PERSON.keys():
        raise ValueError("Unexpected Person fields")
    if person["url"] != HOME:
        raise ValueError("Person URL must match the canonical homepage URL")
    if person != PERSON:
        raise ValueError("Person values must match the published maintainer identity")

    seen = set()
    for project in projects:
        if project.keys() != PROJECT_FIELDS:
            raise ValueError("Unexpected SoftwareSourceCode fields")
        name = project["name"]
        if not isinstance(name, str) or name not in PROJECTS:
            raise ValueError("Unapproved SoftwareSourceCode project")
        if project["codeRepository"] != PROJECTS[name]:
            raise ValueError(f"Unapproved codeRepository for {name}")
        if name in seen:
            raise ValueError(f"Duplicate SoftwareSourceCode project {name}")
        seen.add(name)
    if seen != PROJECTS.keys():
        raise ValueError("Incomplete SoftwareSourceCode project inventory")


def document():
    return {
        "@context": CONTEXT,
        "@graph": [
            deepcopy(PERSON),
            *({"@type": "SoftwareSourceCode", "name": name, "codeRepository": url}
              for name, url in PROJECTS.items()),
        ],
    }


def json_ld(payload, attributes=""):
    return f'<script type="application/ld+json"{attributes}>{payload}</script>'


def homepage(head="", *, body="", canonical=HOME, og_url=HOME):
    canonical_tag = "" if canonical is None else f'<link rel="canonical" href="{canonical}">'
    og_tag = "" if og_url is None else f'<meta property="og:url" content="{og_url}">'
    return f"<!doctype html><html><head>{canonical_tag}{og_tag}{head}</head><body>{body}</body></html>"


def page_with(data):
    return homepage(json_ld(json.dumps(data)))


class CheckStructuredData(unittest.TestCase):
    def assert_invalid(self, html, reason):
        with self.assertRaisesRegex(ValueError, reason) as failure:
            validate_homepage(html)
        self.assertNotIn("fixture-confidential", str(failure.exception))

    def test_homepage_and_reordered_graph(self):
        validate_homepage((ROOT / "index.html").read_text(encoding="utf-8"))
        data = document()
        data["@graph"].reverse()
        validate_homepage(page_with(data))
        validate_homepage(homepage('<script>void 0</script>' + json_ld(json.dumps(data))))

    def test_requires_one_closed_inline_script_in_the_head(self):
        payload = json.dumps(document())
        script = json_ld(payload)
        cases = (
            (homepage(), "exactly one JSON-LD script"),
            (homepage(script + script), "exactly one JSON-LD script"),
            (homepage(json_ld(payload, ' src="https://example.invalid/fixture-confidential"')), "inline"),
            (homepage(body=script), "homepage head"),
            (homepage(body=f"<head>{script}</head>"), "homepage head"),
            (homepage() + '<script type="application/ld+json">', "homepage head"),
            (homepage('<script type="application/ld+json">' + payload), "script is unclosed"),
            (homepage(f"<template>{script}</template>"), "homepage head"),
            (homepage(f"<noscript>{script}</noscript>"), "homepage head"),
            (homepage(f"<div>{script}</div>"), "homepage head"),
            (homepage(f"<div></div>{script}"), "homepage head"),
            (homepage("unexpected text" + script), "homepage head"),
            (homepage("&#x41;" + script), "homepage head"),
            (homepage("<template/>" + script), "homepage head"),
            (homepage("<noscript/>" + script), "homepage head"),
            (homepage(script).replace("<head>", "<div></div><head>"), "homepage head"),
        )
        for html, reason in cases:
            with self.subTest(reason=reason):
                self.assert_invalid(html, reason)

    def test_requires_strict_json(self):
        good = json.dumps(document())
        cases = (
            ("", "Invalid JSON-LD syntax"),
            ('{"fixture-confidential": }', "Invalid JSON-LD syntax"),
            (good.replace('{"@context":', '{"@context": "fixture-confidential", "@context":', 1),
             "duplicate key"),
            (good.replace('"name":', '"name": "fixture-confidential", "name":', 1), "duplicate key"),
            (good.replace('"Mike Troester"', "NaN", 1), "nonstandard constant"),
            (good.replace('"Mike Troester"', "Infinity", 1), "nonstandard constant"),
        )
        for payload, reason in cases:
            with self.subTest(reason=reason):
                self.assert_invalid(homepage(json_ld(payload)), reason)

    def test_limits_document_and_graph_shape(self):
        cases = (
            ([], "document fields"),
            ({**document(), "extra": "fixture-confidential"}, "document fields"),
            ({**document(), "@context": "https://example.invalid/fixture-confidential"}, "JSON-LD context"),
            ({**document(), "@graph": {}}, "graph of JSON-LD objects"),
            ({**document(), "@graph": ["fixture-confidential"]}, "graph of JSON-LD objects"),
            ({**document(), "@graph": [*document()["@graph"], {"@type": "fixture-confidential"}]},
             "JSON-LD node type"),
        )
        for data, reason in cases:
            with self.subTest(reason=reason):
                self.assert_invalid(page_with(data), reason)

    def test_requires_one_person_with_approved_fields_and_values(self):
        for person in ([], [PERSON, PERSON]):
            with self.subTest(person_count=len(person)):
                data = document()
                data["@graph"][:1] = person
                self.assert_invalid(page_with(data), "exactly one Person node")

        cases = (
            ({key: value for key, value in PERSON.items() if key != "name"}, "Person fields"),
            ({key: value for key, value in PERSON.items() if key != "sameAs"}, "Person fields"),
            ({**PERSON, "email": "fixture-confidential"}, "Person fields"),
            ({**PERSON, "name": "fixture-confidential"}, "published maintainer identity"),
            ({**PERSON, "sameAs": [*PERSON["sameAs"], "fixture-confidential"]}, "published maintainer identity"),
        )
        for person, reason in cases:
            with self.subTest(reason=reason):
                data = document()
                data["@graph"][0] = person
                self.assert_invalid(page_with(data), reason)

    def test_three_homepage_urls_must_match_exactly(self):
        for url in ("/personalpage/", "https://example.invalid/fixture-confidential",
                    HOME + "?fixture-confidential", HOME + "#fixture-confidential"):
            with self.subTest(field="Person URL", url=url):
                data = document()
                data["@graph"][0]["url"] = url
                self.assert_invalid(page_with(data), "Person URL must match")
            for field, reason in (("canonical", "canonical homepage URL"), ("og_url", "Open Graph homepage URL")):
                with self.subTest(field=field, url=url):
                    self.assert_invalid(homepage(json_ld(json.dumps(document())), **{field: url}), reason)

    def test_requires_one_canonical_and_one_open_graph_url(self):
        script = json_ld(json.dumps(document()))
        cases = (
            (homepage(script, canonical=None), "canonical homepage URL"),
            (homepage(script, og_url=None), "Open Graph homepage URL"),
            (homepage(script + f'<link rel="canonical" href="{HOME}">'), "canonical homepage URL"),
            (homepage(script + f'<meta property="og:url" content="{HOME}">'), "Open Graph homepage URL"),
        )
        for html, reason in cases:
            with self.subTest(reason=reason):
                self.assert_invalid(html, reason)

    def test_requires_exact_public_project_fields_and_repository_urls(self):
        project = document()["@graph"][1]
        repo = project["codeRepository"]
        cases = (
            ({key: value for key, value in project.items() if key != "name"}, "SoftwareSourceCode fields"),
            ({key: value for key, value in project.items() if key != "codeRepository"}, "SoftwareSourceCode fields"),
            ({**project, "description": "fixture-confidential"}, "SoftwareSourceCode fields"),
            ({**project, "name": "fixture-confidential"}, "Unapproved SoftwareSourceCode project"),
        )
        for value, reason in cases:
            with self.subTest(reason=reason):
                data = document()
                data["@graph"][1] = value
                self.assert_invalid(page_with(data), reason)

        for url in (PROJECTS["CinchRT"], "https://example.invalid/fixture-confidential",
                    "/fixture-confidential", repo.replace("https:", "http:"), repo + "/",
                    repo + "/tree/fixture-confidential", repo + "?fixture-confidential", repo + "#fixture-confidential"):
            with self.subTest(url=url):
                data = document()
                data["@graph"][1]["codeRepository"] = url
                self.assert_invalid(page_with(data), "Unapproved codeRepository for 0G Factory")

    def test_requires_every_public_project_exactly_once(self):
        for extra, reason in (
            ([], "Incomplete SoftwareSourceCode project inventory"),
            ([document()["@graph"][2]], "Duplicate SoftwareSourceCode project"),
            ([{"@type": "SoftwareSourceCode", "name": "fixture-confidential",
               "codeRepository": "https://example.invalid/fixture-confidential"}], "Unapproved SoftwareSourceCode project"),
        ):
            with self.subTest(reason=reason):
                data = document()
                data["@graph"][1:2] = extra
                self.assert_invalid(page_with(data), reason)


if __name__ == "__main__":
    unittest.main()
