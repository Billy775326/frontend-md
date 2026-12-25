# Monitoring example design

The sample is a work surface for a person comparing run totals or reading plans in sequence. [Styles](examples/queue/style.css) define two local sets of variables. [Markup](examples/queue/index.html) and [behavior](examples/queue/queue.js) share the record model. Use [workflow notes](docs/ui.md) for action placement.

| Property | Comparison | Review |
| --- | --- | --- |
| Hierarchy | Four aligned fields, gray column labels | Compact list with one adjacent inspector |
| Surface and emphasis | White, flat edges, blue task names | Charcoal, 7px corners, marked current row, lavender focus |
| Critical context | Sample counts and UTC time in each row | Plan and counts remain visible while selection changes |
| Narrow layout | Labels stay with each value | Focused dialog replaces the inspector |

The system font supports English and Simplified Chinese. Use 14px metadata and 15px controls with a visible focus outline. Pair state dots with text. The example fixes color to each reference for comparison. The layout selector changes both task pattern and palette. In a product, allow theme preferences independently of the task. These are original example decisions informed by the [IBM](profiles/media/ibm.md) and [Linear](profiles/productivity/linear.app.md) references.

The two-column layout needs room for both the list and a readable plan. At 760 CSS pixels and below, stack table values or open the plan on demand. Check 760 and 761, 320 and desktop widths, long names and a dirty editor during a resize. Keep sample-only settings separate from task controls.

## Workspace navigation

The [separate workspace](examples/navigation/index.html) uses a navy brand bar, pale navigation surface, blue active edge and aligned run counts. The [styles](examples/navigation/style.css) keep a 44px toggle in the workspace heading at desktop widths. At 1056px the main table and expanded 218px navigation fit together. Compact navigation uses 72px. Below that breakpoint the menu opens a modal. Only the table scrolls horizontally. No motion is needed to identify state.

Use the [decision record](patterns/navigation/sidebar.md) and [browser checks](tests/navigation.mjs) before moving a control. The example uses fictional English records and a fixed light theme.
