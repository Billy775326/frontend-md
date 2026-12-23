# Project boundaries

UX.md supplies portable questions and checks. A profile connects a visual reference with a specific user task. The adopting project decides which interactions belong in its workflow. A profile can change without changing the shared rules. Keep the standalone rules free of tool or framework requirements.

The monitoring demonstration uses a static HTML page. Its controller owns the in-memory task array, selection and drafts. Both renderers read the same state. Only a successful form submission or confirmed move and its restore mutate records. Stable IDs keep actions tied to their targets. No private examples, analytics, remote calls or persistent user data are needed.

A single script keeps the monitoring demonstration runnable from disk. Add a service boundary only if an example needs real persistence or concurrency. Review changes against the [workflow](ui.md) and [browser assertions](../tests/queue.mjs). Automated checks establish specific behaviors. Claims about speed or ease of use require separate observation.

## Catalog and sources

[FRONTEND.md](../FRONTEND.md) explains how to choose a pattern. The 11 category folders under profiles contain one Markdown file per upstream directory. File stems preserve exact upstream keys, including linear.app, squareup and ysl. The original IBM and Linear paths are compatibility links. English and Chinese catalogs index the same decisions. Keep their links, task summaries and category counts in sync.

The pinned upstream revision and source license are recorded in [third-party notices](../THIRD_PARTY_NOTICES.md). The visual references describe observed design language. Placement decisions and acceptance cases belong to this project. The offline check validates the index and structure. A separate source comparison checks coverage against a local upstream checkout without contacting a service.

## Workflow gallery

The [gallery](../examples/gallery/README.md) shares a catalog and native controls across 11 scenario files. A profile ID identifies one task, a palette and the same fictional records in both versions. The DESIGN.md version uses a conventional page with supporting material after the work area. The DESIGN.md + UX.md version uses a contextual layout with task-dependent tools. The [page data](../examples/gallery/pages.js) owns the section, brief and reference entries. The [workspace](../examples/gallery/workspace.js) composes them around a task renderer. The gallery owns navigation, selection, display mode, filters and in-memory input values. Switching versions retains the task step, selection and drafts. Focus mode hides the reference area until the reader exits or switches versions. Choosing a different profile or resetting clears drafts. Switching threads within a profile retains drafts by field identity.

The gallery renders authors' static markup and synthetic fixtures locally. It never executes example commands, contacts providers or makes real payments. Screenshots come from the same page visitors can open offline. [Profile generation](../scripts/gallery-docs.mjs) reads scenario definitions through the browser, derives rule anchors from UX.md and writes only the marked block in each profile plus local staging files for Wiki review. [Browser verification](../tests/gallery.mjs) checks both pages, including the primary action, reference navigation, keyboard return and reset. Capture writes one screenshot of each page at the same initial state. The Wiki uses linked PNGs, two-column category comparisons and stacked detail pages. A single path cannot demonstrate all the acceptance cases in the catalog.
