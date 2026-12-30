# Contributing to frontend-md

Read README.md, UX.md and the affected profile. For the demo, read DESIGN.md and docs/ui.md before editing. The adoption snippet lives in templates/AGENTS.md.

- Keep UX.md standalone. Put product-specific decisions in profiles and workflows. Distinguish upstream facts, design hypotheses and observed results.
- Keep English and Simplified Chinese rule numbers and coverage aligned. Use fictional records for local interactions and identify real projects as references. Allow multiple distinct workflows per category, without quotas. For enterprise changes edit example.js and demo.js, then follow enterprise/README.md to refresh the shared gallery and verify Wiki parity.
- For a new profile, name the task, cite the visual reference, explain a rejected layout and give an observable acceptance case. Avoid assigning a universal interaction to a brand.
- After setup in README.md, run the relevant documentation checks for text edits. For a page change run `npm run test:pages -- <id>`. For shared code pass the affected IDs together so the checks share one browser with isolated contexts. Reserve `npm test` for integration or release. Review rendered results when changing layout. No build is needed.

## Control decisions

For each case choose a [pattern](patterns/README.md), name its scope and describe a condition that changes the choice. Keep the bilingual control section in the authored UX.md or the enterprise example.js control field. Run `npm run check` and review neighboring cases for copied assumptions. The [navigation example](patterns/navigation/sidebar.md) has an independent browser check.

Follow the [control review](FRONTEND.md#review-every-control) for both versions. Keep visual states separate from interaction rules. Exercise each control on desktop and mobile, including the contents of open surfaces, and record any untested states.

## Catalog changes

Read [FRONTEND.md](FRONTEND.md) before editing a workflow. Keep the upstream folder name as the filename under the appropriate category in profiles. Link the matching version of DESIGN.md and the exact layout and component sections. Update both catalogs and README counts. Preserve older public links on moves. Run the [source comparison](README.md#verification) when changing the reference set.

For profile changes, maintain the authored ux/<category>/<template>/UX.md and the matching module in examples/gallery/interactions with its exercise in examples/gallery/routes, or the independent module in examples/gallery/journeys. Keep the design rationale, recovery and acceptance case specific to that task. Update the matching [gallery](examples/gallery/README.md) page data and interaction. Keep both implementations usable with the same fictional records and task. For a multi-step journey, name the decision and a test that could overturn it. Compare both versions after the same action and preserve visual cues. Label the design comparison separately from user research. Add `--capture` to the scoped command to refresh the selected screenshots directly in the checkout. Run `node scripts/gallery-docs.mjs --write` for profile and Wiki updates. Inspect the diff and screenshots. Keep the Wiki staging directory local. Publish only when authorized.
