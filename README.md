<a id="frontend-md"></a>
![frontend-md · DESIGN.md + UX.md](docs/wiki/masthead.svg)

<p align="center"><a href="docs/README.zh-CN.md">中文</a> · <a href="https://github.com/Billy775326/frontend-md/wiki">Wiki</a> · <a href="#browse-by-task">Catalog</a> · <a href="https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip">Download</a> · <a href="#use-in-a-project">Setup</a></p>

**frontend-md** is a frontend design and interaction knowledge base for AI-assisted development. Explore **163 examples in 12 categories**. Each pair shows the same task with the same fictional data, first with `DESIGN.md` and then with `DESIGN.md + UX.md`.

[Choose an interaction pattern](patterns/README.md) · [Where should a sidebar toggle go?](patterns/navigation/sidebar.md) · [Try workspace navigation](https://github.com/Billy775326/frontend-md/wiki/Workspace-navigation)

## Which batch still needs attention?

Open **Search visibility** in the [IBM example](https://github.com/Billy775326/frontend-md/wiki/Example-ibm). Both views show task #2 running with 4 of 12 questions complete. The second shows **8 questions remaining**, includes a sample question and lets you filter by model.

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Task 2 is running with 4 of 12 questions complete](docs/gallery/ibm-design.png)](docs/gallery/ibm-design.png) | [![The same task shows 8 remaining and a sample question](docs/gallery/ibm-design-ux.png)](docs/gallery/ibm-design-ux.png) |

[Compare in the Wiki](https://github.com/Billy775326/frontend-md/wiki/Example-ibm#user-content-example-ibm) · [Read the design decision](ux/media/ibm/UX.md) · [Try it offline](#try-the-example)

## Try the example

[Download and extract the ZIP](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip). Open one of the files below in a browser. No build, server or account is required. Reloading resets the sample data.

**Gallery**　`examples/gallery/index.html`<br>
Search for **IBM**, open the result, select **DESIGN.md + UX.md** and choose **Show remaining questions**. Check that the running row reads **8 left**.

**Enterprise**　`enterprise/index.html`<br>
Open **Bulk leave review**, select Ivy alongside Noah and compare modes. Choose **Keep pending only** in the UX version. Check that only Noah remains selected.

**Navigation**　`examples/navigation/index.html`<br>
Filter for Atlas and write a note. Collapse the sidebar, narrow the window, dismiss the menu and widen the window again. Check the filter, note and compact preference. Only the desktop display preference can survive reload.

**Recovery**　`examples/queue/index.html`<br>
Search for **Mobile**, rename completed task #3 with **Simulate one failed save** enabled, then retry. Check the saved name and ID.

[Step-by-step guide](https://github.com/Billy775326/frontend-md/wiki/Getting-Started) · [Find a project](https://github.com/Billy775326/frontend-md/wiki/Gallery-Index) · [Browse 16 UX questions](https://github.com/Billy775326/frontend-md/wiki/UX-Questions)

## Browse by task

The [visual catalog](profiles/README.md) covers 134 references in 11 categories. The [enterprise collection](enterprise/README.md) adds 29 workflows based on public projects. Choose the decision closest to your own.

| Category | Count | Example task |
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
| [Enterprise apps & admin](enterprise/README.md) | 29 | [OrangeHRM](enterprise/days/UX.md) · Review leave requests in bulk |

### Enterprise workflows

Filter by role, project and design language in the offline gallery. Compare two tasks for the same picker, [allocating lots](enterprise/wms/UX.md) and [scanning barcodes](enterprise/scan/UX.md). For a permissions example, see how an administrator [reviews inherited roles](enterprise/admin/UX.md). Each case links the design to a [source record](enterprise/days/WORKFLOW.md) with pinned references. [Browse all enterprise comparisons](https://github.com/Billy775326/frontend-md/wiki/Enterprise).

### Same records, two workflows

A [comparison table](profiles/media/ibm.md) keeps counts aligned. A [persistent inspector](profiles/productivity/linear.app.md) keeps the plan visible while you move between records. In both layouts the task name opens the record. Rename and removal belong in its details.

<details>
<summary>Compare the two monitoring layouts</summary>

| Compare batches | Review plans |
| --- | --- |
| [![Aligned counts in the filtered list](docs/previews/compare.png)](docs/previews/compare.png) | [![Task 3 selected beside its plan](docs/previews/review.png)](docs/previews/review.png) |

[Inspect the phone layout](https://github.com/Billy775326/frontend-md/wiki/UI) · [Follow a failed save through recovery](https://github.com/Billy775326/frontend-md/wiki/UX)

</details>

## Use in a project

### Choose a UX.md

1. **Keep your visual language.** Read your project's DESIGN.md and neighboring screens. Use the [six design decisions](FRONTEND.md) to identify which details users rely on.
2. **Choose a task.** Start with the [shared rules](UX.md) and one [task-specific UX.md](ux/README.md). A frequent [status change](ux/productivity/monday/UX.md) can stay in its cell. A [purchase approval](ux/productivity/sap/UX.md) needs the amount and exceptions in view.
3. **Write the acceptance case.** Complete the [worksheet](templates/ui.md) using the [worked example](docs/ui.md). Merge relevant [agent instructions](templates/AGENTS.md) into your project. Check the [CRUD appendix](UX.md#crud) for missing operations after deciding where each action belongs.

[Review every control](FRONTEND.md#review-every-control) in both versions. Specify the appearance of each applicable state in DESIGN.md and its behavior in UX.md. Exercise the controls on desktop and mobile, including open menus and recovery.

### Turn a design choice into a test

Give your coding agent a task with an observable outcome.

> Read DESIGN.md, UX.md and the workflow notes. In the [Slack example](https://github.com/Billy775326/frontend-md/wiki/Example-slack), write an unsent reply in Launch plan, switch to Sprint notes and return. Adapt this behavior to our existing components. Verify that each thread keeps its own draft and switching closes any channel preview. Repeat with the keyboard and on a narrow screen.

The examples are design proposals. Browser tests check specified outcomes. To assess whether people understand a decision, [observe them trying the task](FRONTEND.md#evaluate-the-claim).

## Repository guide

| When you need to… | Open |
| --- | --- |
| Check the visual source or a rejected layout | [Profiles](profiles/README.md) · [Source credits](THIRD_PARTY_NOTICES.md) |
| Plan the steps, failure and return path | [Five journeys](FRONTEND.md#five-user-journeys) · [UX specifications](ux/README.md) |
| Trace a working implementation | [Gallery](examples/gallery/README.md) · [Monitoring design](DESIGN.md) · [Enterprise design](enterprise/DESIGN.md) |
| Maintain the collection | [Project boundaries](docs/spec.md) · [Wiki guide](docs/wiki/README.md) · [Contributing](AGENTS.md) · [Changes](CHANGELOG.md) |

## Verification

For contributors, run these commands at the repository root with Node.js 22 or newer and npm. Browser tests need Chromium and its system libraries.

```sh
npm ci
npm run check
npx playwright install chromium --only-shell
npm run test:pages -- shopify
```

Run only the changed page. For shared components, list all affected IDs in one command, such as `npm run test:pages -- shopify nike`. Checks share Chromium and isolate browser contexts. Append `--capture` to write just the selected screenshots in the current checkout after all selected checks pass. Reserve `npm test` for integration and release.

`npm run check` validates pattern links and unique case decisions, local documents, bilingual catalogs and generated enterprise files. `npm test` also exercises [navigation](tests/navigation.mjs), the [monitoring flow](tests/queue.mjs), [five journeys](tests/journeys.mjs), [task paths](tests/routes.mjs), [gallery](tests/gallery.mjs) and [enterprise cases](tests/enterprise.mjs).

<details>
<summary>Check Wiki parity and original sources</summary>

| Command | Prerequisite |
| --- | --- |
| `npm run wiki:check` | A sibling checkout at `../frontend-md.wiki`. See [Wiki maintenance](docs/wiki/README.md). |
| `npm run check:sources -- ../awesome-design-md` | A local [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) checkout containing `990a5dc`. Substitute your path as needed. |
| `npm run enterprise:sources` | Network access to the pinned project files for hash and identifier checks. |

</details>

## License and acknowledgments

Original work © 2026 Billy775326, released under the [MIT License](LICENSE). Thanks to [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) and its contributors for the visual references. [Third-party notices](THIRD_PARTY_NOTICES.md) include the pinned revision, original license and enterprise references. The proposed interactions are independent of the referenced projects.
