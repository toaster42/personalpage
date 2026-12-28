# Technical Spec: SPEC-001 — Research article sitemap validation

- **Linked PRD**: [SPEC-001](SPEC-001-sitemap-validation.md)
- **Target Project**: `.`
- **Status**: `draft`
- **Stack Profile**: Static HTML and XML. Factory detected Python and the CI commands in `.github/workflows/check.yml`. No package installation, build, lint service or type checker is required.
- **Worker context**: [Glossary](../knowledge/GLOSSARY.md), [Factory roadmap](../knowledge/ROADMAP.md) and [publication checklist](../../ROADMAP.md#research-notes-checklist). No project ADR applies.

## 1. Architecture Overview

Keep a single offline checker. Compare two independent inventories after parsing all site files. Finder supplies the expected article URLs and the sitemap supplies observed locations with multiplicity intact. Reuse parsed pages and the existing feed cross-check. Keep the comparison independent of filesystem traversal order and of RSS validation failures.

## 2. Interfaces, Data Models & Contracts

- **CLI** — Preserve `python3 scripts/check_site.py` with no arguments. Success exits zero. Validation errors exit nonzero with stable messages identifying the input, problem and affected URL when available. Missing or malformed sitemap XML must give an actionable diagnostic without a traceback.
- **Published set** — Resolve homepage `a[data-note]` links against the existing `SITE` base. At the intake revision this yields Dory, FlashAlignRT and ToasterOS. Derive the set on every invocation. Do not hard-code these names, scan all HTML as published or rely on the feed to enumerate omissions.
- **Article declarations** — Retain every canonical link declaration including ones without an href. Recognize canonical as a case-insensitive HTML rel token. Require exactly one per published page and compare its trimmed value to the resolved absolute URL. Keep RSS link, GUID and index checks intact.
- **Sitemap** — Read the existing namespaced `urlset/url/loc` structure. Each URL entry needs one nonblank location. Trim surrounding XML whitespace. Count exact absolute article URLs before any deduplication. Preserve the generic link checks on every location, including the homepage and notes index.
- **Aliases** — Use the article path to recognize conflicting locations even when the exact URL is also present. Relative references can resolve to the same file. A different scheme, host, query or fragment can retain the same path. None qualifies as the canonical value. Keep the comparison local and deterministic. Leave unrelated pages subject to their existing checks. No new coverage rules for the homepage or notes index.

## 3. File Ownership Partitioning

One small local task. No parallel edits or changes to CI, HTML, RSS, XML, published documentation, dependencies or deployment settings.

| Wave | Task ID | Title | Owned Paths | Depends On |
|---|---|---|---|---|
| 1 | T-01 | Validate article locations and cover regressions | `scripts/check_site.py`, `scripts/test_check_site.py` | None |

## 4. Verification & Test Strategy

Use Python `unittest` with isolated temporary site fixtures and the same Python interpreter as the test runner. Exercise the CLI with a known-good fixture first. Keep dates and inputs fixed. Change one condition per negative case, checking both nonzero status and the relevant diagnostic. Leave the real site untouched.

| Criteria | Required evidence |
|---|---|
| AC-1 | Valid current site and reordered sitemap pass. A synthetic new Finder article present in HTML, index and RSS passes with one matching location and fails without it. Reject duplicate entries, absent file, invalid XML, empty location and two locations in one URL entry. |
| AC-2 | Reject absent, missing-href, empty, repeated identical and conflicting canonical declarations. Check both orders of conflicting values to catch last-value masking. |
| AC-3 | Reject a canonical pointing to another article, a mismatched RSS link or GUID, and relative, foreign-host, query and fragment sitemap variants. Include an extra alias beside the valid URL. |
| AC-4 | Independently break feed discovery, metadata, item coverage, dates, index order, a local link, a fragment, an asset, the robots sitemap reference and a private repository check. Keep each failure observable with a valid article sitemap. |
| AC-5 | Run `python -B -m unittest discover -s scripts -p "test_check_site.py"` twice. Both runs must discover and pass the tests. Confirm stable inputs and no residual fixture files. |
| AC-6 | Run the existing CI commands below against the unchanged checkout content. Review the implementation diff against the intake commit and verify the two-path limit, standard library only and no network operations. |

### Existing offline checks

Use the installed Python 3 executable (`python` on the intake host) for the final command. These checks require no downloads.

```text
node --check genie.js
node --check script.js
node --check terminal/start.js
node --check terminal/linux.js
node scripts/check_terminal.cjs
python3 scripts/check_site.py
```

## 5. Risks & Rollback Plan

Sets can hide duplicates and generic URL resolution can mask aliases. Include explicit regression cases for both. Keep all fixture edits outside the checkout. If qualification fails, retain the diagnostics and revert only the implementation changes in the isolated worktree. No publishing or rollback of live content is involved.
