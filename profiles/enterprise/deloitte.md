# Deloitte · Find an industry specialist

[All profiles](../README.md#enterprise) · [中文选型](../../docs/catalog.zh-CN.md#enterprise) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md)

**行业顾问匹配** — 深色导航逐层选择行业与地区，咨询表沿用已选服务，返回保留筛选。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/enterprise/deloitte/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-deloitte) · [Run locally · 离线试用](../../examples/gallery/README.md)

An energy client wants to route an inquiry to the right regional team without re-entering the service.

**Same action · 同一步操作**　`Start inquiry` → `Inquiry draft`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Deloitte · DESIGN.md](../../docs/gallery/deloitte-design.png)](../../docs/gallery/deloitte-design.png) | [![Deloitte · DESIGN.md + UX.md](../../docs/gallery/deloitte-design-ux.png)](../../docs/gallery/deloitte-design-ux.png) |

Carry the selected service path into the inquiry. Let the visitor reopen the routing summary without clearing the topic draft. 咨询草稿中可回看行业、地区和服务的分派路径，不覆盖已填主题。

### Try it · 试一试

**给参与者的任务**　北部能源客户想咨询运营业务。开始填表再返回，哪些条件决定它会转给谁？

**试走路径**　确认路由，开始咨询，返回匹配页复核行业、地区和服务。

`Check routing` → `Start inquiry` → `Back to matches`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check routing` → `Energy → North`　·　Undo / 返回　`Close routing`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L989) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/enterprise.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/enterprise.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/enterprise.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

Charcoal navigation, image overlays and a restrained sans ladder separate service areas.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md?plain=1#L370) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md?plain=1#L442)

## Proposed interaction

Narrow by industry, service and region. Keep the chosen practice visible when opening an inquiry form.

## Trade-off

A global inquiry form makes people repeat the context they already selected.

## Acceptance case

Choose a regional practice and return from the form. The same filters and practice remain selected.
