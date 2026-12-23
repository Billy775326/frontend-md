# frontend-md

[134 task-specific UX.md files](ux/README.md) · [简体中文](docs/README.zh-CN.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki) · [Getting started](https://github.com/Billy775326/frontend-md/wiki/Getting-Started) · [Find by UX question](https://github.com/Billy775326/frontend-md/wiki/UX-Questions) · [Workflow gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [Six design decisions](FRONTEND.md) · [UX.md](UX.md)

**A design decision guide for AI-assisted frontend development.** Start with a user goal, preserve the product’s visual language, choose how the interaction works and check that people can finish and recover.

Each of the [134 journeys](ux/README.md) pairs a visual reference with a user decision, a multi-step exercise, a way back and a proposed usability check. The two screenshots capture the same action on the same fictional records. Start with [five examples](FRONTEND.md#five-user-journeys) or [browse by category](https://github.com/Billy775326/frontend-md/wiki/Gallery#user-content-categories). In the Wiki, select either thumbnail to expand both screenshots in place. The examples are design proposals awaiting participant feedback.

**Where should an edit action go?** Put a frequent [status change](profiles/productivity/monday.md) in its cell. Show the amount and exceptions before a [purchase approval](profiles/productivity/sap.md). In a comparison table, give the space to data and move infrequent edits into detail. The same operation can need different controls.

## Enterprise workflows

[Browse by role](enterprise/README.md) · [Wiki comparisons](https://github.com/Billy775326/frontend-md/wiki/Enterprise) · [Administrator access](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

Use the [shared index](https://github.com/Billy775326/frontend-md/wiki/Gallery-Index) to find a workflow. Open `enterprise/index.html` after extraction to filter by reference project, role, process and design language. Switch between English and Chinese without losing your draft. Compare [lot allocation](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms) with [barcode picking](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scan), or try [bulk leave approval](https://github.com/Billy775326/frontend-md/wiki/Enterprise-days). Both modes use the same fictional records. Project names identify references. Inputs stay local and reset on reload.

## Choose a UX.md

Use the root [UX.md](UX.md) for shared interaction rules. Choose one [task specification](ux/README.md) and pair it with the DESIGN.md linked at its top. Adapt its acceptance case to your product.

Even within [AI](ux/README.md#ai), [Claude](ux/ai/claude/UX.md) lets the author read an edit in context before accepting it. [Gemini](ux/ai/gemini/UX.md) retries a failed upload independently. [Midjourney](ux/ai/midjourney/UX.md) keeps reference and candidate crops at the same scale.

## Browse by task

The [catalog](profiles/README.md) covers all 134 visual references in the pinned collection. Each profile cites the source, proposes an interaction, explains a trade-off and gives a testable scenario. Each has a [full-page comparison](https://github.com/Billy775326/frontend-md/wiki/Gallery) and a [local interactive example](examples/gallery/README.md). The two monitoring layouts below also have a longer workflow with editing and recovery.

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![IBM · DESIGN.md](docs/gallery/ibm-design.png)](docs/gallery/ibm-design.png) | [![IBM · DESIGN.md + UX.md](docs/gallery/ibm-design-ux.png)](docs/gallery/ibm-design-ux.png) |

Both images show task #2 after selecting **Search visibility**. The second page shows how many questions remain and why editing is locked. In the second, choose **Show remaining questions** to compare unfinished work. Filter by Orion and check that clearing a failed search restores the rows. Select a screenshot to inspect it or switch versions offline.

| Collection | Profiles | Example task |
| --- | ---: | --- |
| [AI & LLM Platforms](profiles/README.md#ai) | 23 | [Perplexity](profiles/ai/perplexity.md) · Check answer citations |
| [Developer Tools & IDEs](profiles/README.md#developer-tools) | 18 | [Raycast](profiles/developer-tools/raycast.md) · Launch a keyboard command |
| [Backend, Database & DevOps](profiles/README.md#infrastructure) | 18 | [Supabase](profiles/infrastructure/supabase.md) · Edit a database row |
| [Productivity & SaaS](profiles/README.md#productivity) | 16 | [Slack](profiles/productivity/slack.md) · Reply inside a channel thread |
| [Design & Creative Tools](profiles/README.md#creative) | 8 | [Figma](profiles/creative/figma.md) · Review spatial annotations |
| [Fintech & Crypto](profiles/README.md#finance) | 13 | [Stripe](profiles/finance/stripe.md) · Investigate webhook delivery |
| [E-commerce & Retail](profiles/README.md#commerce) | 7 | [Airbnb](profiles/commerce/airbnb.md) · Shortlist accommodation |
| [Media & Consumer Tech](profiles/README.md#media) | 19 | [IBM](profiles/media/ibm.md) · Compare monitoring runs |
| [Enterprise & Consulting](profiles/README.md#enterprise) | 3 | [McKinsey](profiles/enterprise/mckinsey.md) · Inspect a research exhibit |
| [Automotive](profiles/README.md#automotive) | 7 | [BMW](profiles/automotive/bmw.md) · Compare vehicle trims |
| [Retro Web](profiles/README.md#retro) | 2 | [Dell (1996)](profiles/retro/dell-1996.md) · Navigate an archival catalogue |

## Same records, two workflows

| Compare run totals | Review plans in sequence |
| --- | --- |
| [![Flat comparison table with one task link per row](docs/table.png)](profiles/media/ibm.md) | [![Compact queue with a persistent inspector](docs/split.png)](profiles/productivity/linear.app.md) |
| [IBM-inspired table](profiles/media/ibm.md) keeps counts aligned. Select the name for detail. | [Linear-inspired queue](profiles/productivity/linear.app.md) keeps one plan open while the selection changes. |

The task name already opens the run. A duplicate entry link would take space from the information people compare. Rename and Move to trash belong to the inspected task in this example. If frequent inline changes are the main job, test an inline editor. Use the CRUD appendix to check coverage after choosing the interaction.

## Use in a project

1. Read the existing DESIGN.md, shared components and adjacent flows. Copy [UX.md](UX.md) to the project root or merge relevant rules into existing guidance. Preserve local work.
2. Complete the [workflow worksheet](templates/ui.md) for the page. Link the visual reference, name the decision a person needs to make and map each action to an object and place. See the [filled example](docs/ui.md).
3. Merge the [agent instructions](templates/AGENTS.md) into the project's AGENTS.md. Check the main path and a recovery in a real browser.

Example request for a coding agent

> Read DESIGN.md, UX.md and docs/ui.md. Trace how an operator finds a failed run and returns to the same filtered list. Explain which actions stay visible and why. Reuse existing components, implement the flow and verify it by keyboard and on a narrow screen.

### Turn a design choice into a test

Suppose a list opens each task in a side panel. Edit the title of task A, leave it unsaved and select task B. What should happen to the draft?

- If the panel keeps drafts, B must open with its own title. Return to A and check that the draft is still there.
- If the panel asks before discarding edits, cancel the switch. Check that A stays selected and the title is still editable.

Choose the behavior in the worksheet before implementation. Repeat the switch with the keyboard and check which task has focus.

## Try the example

Download and extract the repository. Open [examples/gallery/index.html](examples/gallery/index.html) to search all 134 examples and compare the layouts. Open [examples/queue/index.html](examples/queue/index.html) from disk. No build or server is required. Change layouts, search for Mobile, inspect a record, simulate a failed save and restore a removed task. Reload resets all sample data.

## Verification

Use Node.js 22 or newer and npm from the repository root. The example has no build step. Browser tests require Chromium and its system libraries.

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

For Wiki changes, follow the [Wiki editing guide](docs/wiki/README.md). Run `npm run wiki:check` with the Wiki checked out alongside this repository to compare the generated pages with the local Wiki.

Run `npm run check` for local links, bilingual coverage and profile structure. Run `npm run enterprise:sources` online to verify enterprise file hashes and cited identifiers. Use `npm run enterprise:check` for the enterprise examples, or `npm test` for all browser suites. [Gallery checks](tests/gallery.mjs) compare all 134 pairs on desktop and mobile. [Task paths](tests/routes.mjs) and [custom workflows](tests/journeys.mjs) exercise sequences, state retention and recovery at additional widths. The [monitoring tests](tests/queue.mjs) cover the management example. Server guarantees and user preferences require separate verification.

To compare against the original collection, replace the example path with a local Git checkout of [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) containing commit `990a5dc`. The check reads Git objects and leaves both working trees untouched.

```sh
npm run check:sources -- ../awesome-design-md
```

## Repository guide

| Path | Purpose |
| --- | --- |
| [FRONTEND.md](FRONTEND.md) | Make six decisions from evidence through acceptance. |
| [UX.md](UX.md) | Reuse interaction rules independently of the catalog. |
| [profiles/](profiles/README.md) | Select by task across 11 categories. |
| [templates/](templates) | Adapt workflow notes and agent instructions to a product. |
| [examples/](examples/queue) and [tests/](tests) | Explore the gallery, the monitoring workflow and their checks. |
| [DESIGN.md](DESIGN.md) and [docs/](docs/spec.md) | Understand the sample design and project boundaries. |

[Contributing](AGENTS.md) · [Changes](CHANGELOG.md)

## License and acknowledgments

Original work is available under the [MIT License](LICENSE) © 2026 Billy775326. Thanks to [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) and its contributors for the visual references. See [third-party notices](THIRD_PARTY_NOTICES.md) for the pinned source, original copyright and full MIT terms. The proposed workflows are independent of the referenced brands.
