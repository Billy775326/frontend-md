# Superhuman · Process an inbox

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md)

**收件箱快速处理** — 浅色阅读面保留当前邮件，快捷归档后即使列表为空也能撤销。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Toolbars compete with subject lines · 操作条挤占邮件主题空间

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Superhuman · Toolbars compete with subject lines](../../docs/gallery/superhuman-before.png) | ![Superhuman · Archive](../../docs/gallery/superhuman-ui.png) | ![Superhuman · No invoices left](../../docs/gallery/superhuman-ux.png) |

**Try · 试一试**　`Archive` → `No invoices left`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

<!-- gallery:end -->

## Visual evidence

A violet introductory surface gives way to a quiet white reading area with restrained tabs.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md?plain=1#L291) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md?plain=1#L335)

## Proposed interaction

Keep the active message readable while offering keyboard archive and an immediate undo near the count.

## Trade-off

Persistent action strips on every message interrupt scanning sender and subject.

## Acceptance case

Archive the last filtered message and undo from the empty state. Restore the original selection.
