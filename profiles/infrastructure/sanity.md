# Sanity · Preview editorial changes

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md)

**内容发布前预览** — 深色面板标注预览修订，迟到响应不得覆盖新内容。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/sanity/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-sanity) · [Run locally · 离线试用](../../examples/gallery/README.md)

An editor waiting for two previews needs to know which revision is safe to review.

**Same action · 同一步操作**　`Receive late preview` → `Older response ignored`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Sanity · DESIGN.md](../../docs/gallery/sanity-design.png)](../../docs/gallery/sanity-design.png) | [![Sanity · DESIGN.md + UX.md](../../docs/gallery/sanity-design-ux.png)](../../docs/gallery/sanity-design-ux.png) |

Expose request order alongside the preview revision. When a stale response arrives, record the discard and retain the newer article. 用请求记录核对返回顺序，迟到的旧预览标记为已丢弃，正文仍绑定新修订。

### Try it · 试一试

**给参与者的任务**　早先的预览比新预览更晚返回。编辑现在应审阅哪一版，依据是什么？

**试走路径**　模拟旧预览迟到，查看请求记录，重放并确认新版标题不回退。

`Receive late preview` → `Trace requests` → `Replay`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Trace requests` → `v18 → displayed`　·　Undo / 返回　`Close trace`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L453) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L175) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L232) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L135)

</details>

<!-- gallery:end -->

## Visual evidence

A structured near-black working surface leaves room for visually independent content.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L210) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L98)

## Proposed interaction

Pair editable fields with a preview. Mark the revision rendered in the preview and indicate pending changes.

## Trade-off

An unlabeled live preview can make unsaved edits appear published.

## Acceptance case

Delay preview rendering and type twice. An older response cannot replace the newest revision.
