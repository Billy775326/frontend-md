# Todoist · Capture a task quickly

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md)

**快速记录待办** — 暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Metadata blocks quick capture · 填写附加信息打断记录

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Todoist · Metadata blocks quick capture](../../docs/gallery/todoist-before.png) | ![Todoist · Remove date](../../docs/gallery/todoist-ui.png) | ![Todoist · No due date](../../docs/gallery/todoist-ux.png) |

**Try · 试一试**　`Remove date` → `No due date`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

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
