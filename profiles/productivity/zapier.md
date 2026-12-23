# Zapier · Test an automation step

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md)

**自动化步骤验证** — 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L605) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L204)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Zapier · DESIGN.md](../../docs/gallery/zapier-design.png)](../../docs/gallery/zapier-design.png) | [![Zapier · DESIGN.md + UX.md](../../docs/gallery/zapier-design-ux.png)](../../docs/gallery/zapier-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Change source field` → `Retest required`

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-zapier)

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
