# Zapier · Test an automation step

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md)

**自动化步骤验证** — 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — No way to test a single step · 运行全部无法隔离单步影响

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Zapier · No way to test a single step](../../docs/gallery/zapier-before.png) | ![Zapier · Change source field](../../docs/gallery/zapier-ui.png) | ![Zapier · Retest required](../../docs/gallery/zapier-ux.png) |

**Try · 试一试**　`Change source field` → `Retest required`

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

Warm cream sections and coffee-colored text make a sequence easy to divide into readable steps.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L418)

## Proposed interaction

Show a sample input, mapping and test result in the selected step. Mark dependent previews stale after upstream edits.

## Trade-off

One run-all action makes side effects difficult to isolate.

## Acceptance case

Change an upstream field and verify affected steps require a fresh test before activation.
