# Al Jazeera · Follow a developing story

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md)

**突发事件跟进** — 橙色栏目条标出直播更新，阅读旧消息时先提示条数，主动加载后再插入。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/aljazeera/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-aljazeera) · [Run locally · 离线试用](../../examples/gallery/README.md)

A commuter reading an earlier dispatch wants to see what happened next without losing the update they were reading.

**Same action · 同一步操作**　`Show 3 updates` → `10:45`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Al Jazeera · DESIGN.md](../../docs/gallery/aljazeera-design.png)](../../docs/gallery/aljazeera-design.png) | [![Al Jazeera · DESIGN.md + UX.md](../../docs/gallery/aljazeera-design-ux.png)](../../docs/gallery/aljazeera-design-ux.png) |

Let a reader mark the current bulletin before loading updates. Keep the earlier headline directly reachable as newer entries arrive. 先记住 10:30 的报道，再加载积压消息，仍可在原文旁找到阅读标记。

### Try it · 试一试

**给参与者的任务**　先读十点半的报道，再补看后来的三条消息。回来后从哪条继续？

**试走路径**　标记十点半消息，载入三条更新，找回标记并收起新增内容。

`Mark 10:30` → `Show 3 updates` → `Hide new entries`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Mark 10:30` → `Marked · 10:30`　·　Undo / 返回　`Remove marker`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L845) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L16) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L18) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L10)

</details>

<!-- gallery:end -->

## Visual evidence

Dense Roboto headlines sit on white with a single orange section marker.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L397) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L469)

## Proposed interaction

Separate verified updates by timestamp. Offer a new-updates control above the current reading position.

## Trade-off

Prepending live paragraphs automatically can displace the reader mid-sentence.

## Acceptance case

Receive three updates while reading an older entry. They appear above it only on request.
