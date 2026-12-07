# Archify — Architecture Visualization and Diagnosis

- **Category:** WEB / RES
- **Status:** Reviewed; trial pending
- **Evidence:** PARTIALLY VERIFIED
- **Checked:** 2026-12-07 UTC
- **Official repository:** https://github.com/tt-a1i/archify
- **Official site:** https://archify.si/
- **Discovery:** Reddit developer discussion: https://www.reddit.com/r/webdev/comments/1w4v40e/what_are_the_best_tools_youve_discovered_over_the/

## Purpose
An agent skill and tooling project for turning system descriptions or codebases into interactive diagrams and architecture-oriented analysis.

## Potential MATUDI use
- Explain unfamiliar project structure before making changes.
- Visualize modules, dependencies, data flows, and system boundaries.
- Produce architecture artifacts for case studies and engineering documentation.

## Important limitations
- Generated diagrams are interpretations; validate every important edge against imports, runtime behavior, and source files.
- Static dependency analysis cannot fully establish runtime behavior, dynamic imports, external service behavior, or architectural intent.
- The repository exposes Apache-2.0 and MIT license files; verify which applies to each component before copying or redistributing.
- Installing agent skills through package managers may execute code or introduce prompt/instruction content. Inspect first and test in a disposable environment.

## Trial plan
1. Select a non-sensitive sample repository.
2. Record commit SHA and tool version.
3. Generate a high-level architecture diagram.
4. Manually verify components and dependencies against source.
5. Record false positives, omissions, and unsupported languages/features.
6. Do not adopt for production decisions until the output is independently reviewed.

## Verification
- **Confirmed:** public repository, documented diagram and code-analysis features, license files surfaced by GitHub.
- **Not tested:** installation, output correctness, security, performance, or use with a MATUDI repository.
