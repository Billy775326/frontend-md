# Threads · Read a reply chain

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md)

**社交回复链阅读** — 细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/threads/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-threads) · [Run locally · 离线试用](../../examples/gallery/README.md)

A participant replying to Robin wants to read older contributions without retargeting the draft.

**Same action · 同一步操作**　`Show earlier replies` → `Nora replied`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Threads · DESIGN.md](../../docs/gallery/threads-design.png)](../../docs/gallery/threads-design.png) | [![Threads · DESIGN.md + UX.md](../../docs/gallery/threads-design-ux.png)](../../docs/gallery/threads-design-ux.png) |

Attach the composer to Robin’s reply. Keep the author and the in-progress text together when older replies expand above it. 把回复框绑定 Robin，展开上方旧回复后保留收件人和草稿。

### Try it · 试一试

**给参与者的任务**　给 Robin 起草回复，再读上方更早的两条发言。现在回复对象是谁？

**试走路径**　起草给 Robin 的回复，展开前文再收起，核对草稿对象。

`Reply to Robin` → `Show earlier replies` → `Hide earlier replies`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Reply to Robin` → `Draft for Robin`　·　Undo / 返回　`Hide reply`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L957) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L164) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L201) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L119)

</details>

<!-- gallery:end -->

## Visual evidence

System typography and hairline divisions make the post the dominant element.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L370)

## Proposed interaction

Show the parent above a focused reply chain. Expand intervening replies on demand and preserve the reading anchor.

## Trade-off

Flattening all replies obscures who answered whom.

## Acceptance case

Expand a hidden branch above the current reply and verify the same parent and reply remain identifiable.
