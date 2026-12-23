# UX.md

[简体中文](docs/README.zh-CN.md) · [English rules](UX.md) · [中文规范](docs/UX.zh-CN.md)

Design interactions around the task someone is doing. Pair your existing DESIGN.md with a short workflow decision and a browser check. The rules work with any front-end stack or coding agent.

## Same records, two workflows

| Compare run totals | Review plans in sequence |
| --- | --- |
| [![Flat comparison table with one task link per row](docs/table.png)](profiles/ibm.md) | [![Compact queue with a persistent inspector](docs/split.png)](profiles/linear.md) |
| [IBM-inspired table](profiles/ibm.md) keeps counts aligned. Select the name for detail. | [Linear-inspired queue](profiles/linear.md) keeps one plan open while the selection changes. |

The task name already opens the run. A duplicate entry link would take space from the information people compare. Rename and Move to trash belong to the inspected task in this example. If frequent inline changes are the main job, test an inline editor. Use the CRUD appendix to check coverage after choosing the interaction.

## Use in a project

1. Read the existing DESIGN.md, shared components and adjacent flows. Copy [UX.md](UX.md) to the project root or merge relevant rules into existing guidance. Preserve local work.
2. Complete the [workflow worksheet](templates/ui.md) for the page. Link the visual reference, name the decision a person needs to make and map each action to an object and place. See the [filled example](docs/ui.md).
3. Merge the [agent instructions](templates/AGENTS.md) into the project's AGENTS.md. Check the main path and a recovery in a real browser.

Example request for a coding agent

> Read DESIGN.md, UX.md and docs/ui.md. Trace how an operator finds a failed run and returns to the same filtered list. Explain which actions stay visible and why. Reuse existing components, implement the flow and verify it by keyboard and on a narrow screen.

## Try the example

Download the repository and open [examples/queue/index.html](examples/queue/index.html) from disk. No build or server is required. Change layouts, search for Mobile, inspect a record, simulate a failed save and restore a removed task. Reload resets all sample data.

For contributors, use Node.js 22 or newer with npm at the repository root. The browser checks need Playwright Chromium and its system libraries.

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

Run `npm run check` for local links and bilingual rule structure alone. The full suite also runs [browser scenarios](tests/queue.mjs). The example uses synthetic data and cannot establish server protections or usability outcomes.

[Design](DESIGN.md) · [Architecture](docs/spec.md) · [Contributing](AGENTS.md) · [Changes](CHANGELOG.md)

## Acknowledgments and license

Thanks to [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) for the DESIGN.md collection that inspired the paired examples. The profiles link to the visual references. The interaction proposals and sample workflows are independent work. This project is unaffiliated with the referenced brands.

[MIT license](LICENSE) © 2026 Billy775326.
