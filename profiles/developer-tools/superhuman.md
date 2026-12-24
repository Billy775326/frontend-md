# Superhuman · Process an inbox

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/superhuman/DESIGN.md)

**收件箱快速处理** — 浅色阅读面保留当前邮件，快捷归档后即使列表为空也能撤销。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/superhuman/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-superhuman) · [Run locally · 离线试用](../../examples/gallery/README.md)

A bookkeeper archives the last invoice and needs to know where it went before undoing.

**Same action · 同一步操作**　`Archive` → `No invoices left`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Superhuman · DESIGN.md](../../docs/gallery/superhuman-design.png)](../../docs/gallery/superhuman-design.png) | [![Superhuman · DESIGN.md + UX.md](../../docs/gallery/superhuman-design-ux.png)](../../docs/gallery/superhuman-design-ux.png) |

Expose the archived message in All mail even when the current invoice list is empty. Undo must restore its unread place. 归档后可在全部邮件中找回原信，列表清空时也保留撤销入口。

### Try it · 试一试

**给参与者的任务**　归档最后一封发票后列表空了。说明发票去了哪里，再把它放回原处。

**试走路径**　归档最后一封账单，在全部邮件确认位置，撤销并检查发件人。

`Archive` → `Check All mail` → `Undo archive`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check All mail` → `All mail · North Studio`　·　Undo / 返回　`Back to invoices`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L293) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L155) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L204) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L128)

</details>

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
