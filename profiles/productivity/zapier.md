# Zapier · Test an automation step

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md)

**自动化步骤验证** — 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L605) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L192)

[Task UX.md · 专属规范](../../ux/productivity/zapier/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L237)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Zapier · DESIGN.md](../../docs/gallery/zapier-design.png)](../../docs/gallery/zapier-design.png) | [![Zapier · DESIGN.md + UX.md](../../docs/gallery/zapier-design-ux.png)](../../docs/gallery/zapier-design-ux.png) |

**UX.md**　`Trace dependencies` → `Email → Map`　·　Undo / 返回　`Hide dependency path`

Follow the source field through the mapping before notifying. Mark stale downstream steps and suspend notification until the new mapping passes. 沿来源字段查看受影响步骤，改字段后旧测试失效，通知等待重测。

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
