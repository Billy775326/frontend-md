# Clay · Preview data enrichment

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md)

**数据补全预览** — 彩色卡标记来源，原值与候选并排，只拒绝冲突字段。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/clay/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-clay) · [Run locally · 离线试用](../../examples/gallery/README.md)

A data steward wants to retain a trusted city while accepting new company information.

**Same action · 同一步操作**　`Keep original city` → `City preserved`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Clay · DESIGN.md](../../docs/gallery/clay-design.png)](../../docs/gallery/clay-design.png) | [![Clay · DESIGN.md + UX.md](../../docs/gallery/clay-design-ux.png)](../../docs/gallery/clay-design-ux.png) |

Separate missing values from conflicts before applying supplier data. Focus on the conflicting city without discarding the new headcount. 用冲突筛选只看两个不同的城市，保留原城市后仍可核对补齐的人数。

### Try it · 试一试

**给参与者的任务**　供应商给出了不同城市和新的团队规模。只留下可信的两项信息，说明各自来自哪里。

**试走路径**　只看冲突，保留原城市，再次审阅，核对团队规模没有被丢弃。

`Conflicts only` → `Keep original city` → `Review again`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Conflicts only` → `1 conflict`　·　Undo / 返回　`All fields`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L621) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L20) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L12) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L10)

</details>

<!-- gallery:end -->

## Visual evidence

Rounded headings, saturated feature cards and playful illustrations distinguish inputs on white.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L379) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L426)

## Proposed interaction

Give each provider a distinct source card. Show proposed additions beside original values before applying them.

## Trade-off

Automatic overwrite makes conflicting sources impossible to inspect.

## Acceptance case

Return two conflicting values for one field and keep the original without rejecting other additions.
