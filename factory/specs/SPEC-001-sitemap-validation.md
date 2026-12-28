# SPEC-001: Validate research article coverage in the sitemap

- **Status**: `draft`
- **Target Project**: `.`
- **Owner / Requester**: PersonalPage maintainer
- **Created**: 2026-12-27
- **Track**: minor_patch
- **Target version**: v0.1.1 (Factory planning only)
- **Baseline**: `origin/master` at `cb6836cfe08ce791f333d2250038aed6826fef4f`
- **Technical spec**: [Verification and ownership](SPEC-001-sitemap-validation-tech-spec.md)

## 1. Problem Statement

The offline checker follows existing sitemap links. It can pass when an article is omitted or listed twice. Its HTML parser also retains only the last canonical declaration, which can conceal a conflicting earlier value.

## 2. Target Users & Context

PersonalPage maintainers run the Python checker locally and in the existing static-site CI job. The first local Factory qualification needs a small, deterministic change with a clear pass or fail result.

## 3. Scope

### In Scope

Extend `scripts/check_site.py` and add `scripts/test_check_site.py` for offline regression tests. Keep the current command and exit convention.

### Domain scenarios and design decisions

Use the [glossary](../knowledge/GLOSSARY.md) and [existing research notes checklist](../../ROADMAP.md#research-notes-checklist). Finder defines publication. The feed and index corroborate the inventory. The sitemap cannot define its own expected contents. For example, removing only Dory’s location must fail even though the other four locations still resolve. Reordering them has no effect.

### Public Docs & Project Page Impact

- **None — internal change only.** Leave README, site pages, metadata, feeds and navigation unchanged.

### Roadmap Alignment Check

- **Roadmap File**: `factory/knowledge/ROADMAP.md`
- **Matches Existing Roadmap Item?**: No. The site has link checks and a manual sitemap checklist. Automated article completeness is a separate maintenance patch.
- **Classification**: minor_patch
- **Roadmap Spec Number Adjustment**: First feature slot moves from SPEC-001 to SPEC-002. No existing spec is renumbered.

### Non-Goals (Explicitly Out of Scope)

No sitemap generation, automatic repairs, last-modified policy, crawl, broad SEO audit, new configuration, CI workflow edits or content changes. No push, PR, merge, release or deployment.

## 4. Functional Requirements & User Stories

1. As a maintainer, I need omissions and collisions to fail locally before publication, with enough detail to locate the affected article.
2. As a reviewer, I need repeatable evidence that the new checks catch malformed inputs while the existing site and earlier safeguards behave as before.

## 5. Acceptance Criteria (Testable)

- **AC-1**: For every distinct published research article, require exactly one matching `url/loc` in the root sitemap, independent of order. Missing, empty or unreadable sitemap data, omitted articles and repeated locations fail with a nonzero exit and a useful diagnostic. Keep ordinary checks on other locations.
- **AC-2**: Each published article must declare exactly one nonempty HTML canonical URL. Reject missing, blank, repeated identical and conflicting declarations in either order. Report the affected article and reason.
- **AC-3**: The canonical must match the absolute Finder URL, RSS link, RSS GUID and sitemap location exactly. Reject mismatches, cross-article collisions and alternate locations for an article, including relative, foreign-host, query or fragment variants. A second variant alongside a correct location must also fail.
- **AC-4**: Preserve RSS metadata, discovery, coverage, order and date checks, index agreement, internal links, fragments, assets, robots references and private repository detection. An independent failure in each check family still exits nonzero.
- **AC-5**: Add deterministic standard-library regression tests covering the positive and negative cases in the technical spec. Assert exit status and relevant diagnostics. Two consecutive runs must pass without changing repository inputs.
- **AC-6**: The unchanged site passes the existing validation commands. Limit implementation changes to the checker and its test module. Use no new dependencies, network access, published content edits or generated site files.

## 6. Security, Privacy & Operational Requirements

Use local input only. Never fetch locations or expand external resources. Run mutations against disposable fixtures. Report offending files and expected article URLs without printing page bodies or sensitive inputs.

## 7. Open Questions & Decisions

No unresolved scope questions. Use the existing publication inventory and URL convention. Keep the site’s unversioned release process.

## 8. Gate 1 Approval

Draft for a future direct local launch. The authenticated parent must verify the operator instruction and workspace before recording any decision. This document grants no authority.

- **Approval mode**: Pending direct launch (intended Dark)
- **Authority source**: Pending authenticated parent
- **Delivery scope**: Local only
- **Approved By**: Pending
- **Approved At**: Pending
- **Run ID**: Unassigned
