# Linear · Review successive monitoring plans

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md?plain=1#L349) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md?plain=1#L409)

**连续审阅监测计划**　深灰列表配常驻详情，连续审阅时切换选中项，过滤后同步更新计划。

## Design fit

The [Linear visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/linear.app/DESIGN.md) describes dark surfaces, thin dividers and restrained lavender emphasis. The reference covers marketing pages. The split view and its keyboard behavior are decisions for this example.

Keep the selected plan beside a compact task list.

**Trade-off** — A wide comparison grid would reduce the room for reading a plan. For side-by-side run comparisons, choose the table profile instead. A dark theme alone does not justify a split view.

## Keep triage continuous

Move between the two selected plans without leaving the split view. Recalculate remaining questions from the active result and retain the mobile scope.

Arrow navigation should follow visible tasks by ID. If filtering removes the current match, clear its plan and choose the next visible task explicitly. Restore the row on return from detail on a phone.

**交互取舍**　在常驻详情中核对剩余问题，切换任务时更新对应计划和题数，保留移动端范围。

## Acceptance

Move between two tasks without dismissing a layer. Filter the current task away and verify that the previous plan and its actions disappear. Repeat at narrow width and confirm focus returns.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#linear.app`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Mobile support answers** and check for **#3 · Complete**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Inspect question plan**. Look for **Orion · 8 pending**.
3. Use **Hide plan** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-linear-app) · [Profile](../../../profiles/productivity/linear.app.md) · [All UX specs](../../README.md#productivity)
