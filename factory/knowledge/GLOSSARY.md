# PersonalPage terminology

| Term | Meaning | Scenario | Decision / ADR | Acceptance criterion |
|---|---|---|---|---|
| Published research article | A distinct article URL resolved from a Finder `a[data-note]` on the homepage, consistent with the existing feed check. | A Finder article missing from the sitemap must fail. The notes index and a file outside Finder do not create article coverage requirements. | [SPEC-001](../specs/SPEC-001-sitemap-validation.md), existing Finder inventory | AC-1 |
| Article canonical URL | The exact absolute URL shared by Finder, the article’s sole canonical declaration, RSS link and GUID, and sitemap location. | Two identical canonical declarations fail. A query variant of the same path also fails, even if the exact URL is present. | [SPEC-001](../specs/SPEC-001-sitemap-validation.md), URL identity | AC-2, AC-3 |
