# Deloitte · Find an industry specialist

[All profiles](../README.md#enterprise) · [中文选型](../../docs/catalog.zh-CN.md#enterprise) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md)

**行业顾问匹配** — 深色导航逐层选择行业与地区，咨询表沿用已选服务，返回保留筛选。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L989) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/enterprise.js#L1)

[Task UX.md · 专属规范](../../ux/enterprise/deloitte/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/enterprise.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Deloitte · DESIGN.md](../../docs/gallery/deloitte-design.png)](../../docs/gallery/deloitte-design.png) | [![Deloitte · DESIGN.md + UX.md](../../docs/gallery/deloitte-design-ux.png)](../../docs/gallery/deloitte-design-ux.png) |

**UX.md**　`Check routing` → `Energy → North`　·　Undo / 返回　`Close routing`

Carry the selected service path into the inquiry. Let the visitor reopen the routing summary without clearing the topic draft. 咨询草稿中可回看行业、地区和服务的分派路径，不覆盖已填主题。

**Try · 试一试**　`Start inquiry` → `Inquiry draft`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-deloitte)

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
