# Todoist · Capture a task quickly

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md)

**快速记录待办** — 暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L597) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L194)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Todoist · DESIGN.md](../../docs/gallery/todoist-design.png)](../../docs/gallery/todoist-design.png) | [![Todoist · DESIGN.md + UX.md](../../docs/gallery/todoist-design-ux.png)](../../docs/gallery/todoist-design-ux.png) |

Check conditions before acting. Show the result beside the same requirements. 先核对操作条件，执行后可回看相同条件。

**Try · 试一试**　`Remove date` → `No due date`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-todoist)

<!-- gallery:end -->

## Visual evidence

A single tactile red action stands out on warm neutral surfaces and pastel tiles.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L508) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L569)

## Proposed interaction

Focus the task name first. Offer date and project as optional chips, with a preview of interpreted dates.

## Trade-off

A required multi-field form interrupts quick capture.

## Acceptance case

Remove an inferred date before saving and verify the unmodified title survives.
