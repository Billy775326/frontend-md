# Renault · Build a compatible option set

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md)

**选装组合配置** — 黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/automotive/renault/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-renault) · [Run locally · 离线试用](../../examples/gallery/README.md)

A configurator user needs to understand what the touring package would replace before committing.

**Same action · 同一步操作**　`Choose touring` → `Replace sport wheels?`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Renault · DESIGN.md](../../docs/gallery/renault-design.png)](../../docs/gallery/renault-design.png) | [![Renault · DESIGN.md + UX.md](../../docs/gallery/renault-design-ux.png)](../../docs/gallery/renault-design-ux.png) |

Show the conflicting wheel sets before the replacement prompt. Mark the installed set explicitly and let cancellation preserve it. 在确认前对齐两套餐件轮径，明确哪一项会被替换，取消后仍显示原厂运动轮。

### Try it · 试一试

**给参与者的任务**　想试旅行套件，但暂不更换现有轮组。取消这次尝试后车上装的是哪套？

**试走路径**　选择旅行套件，比较轮组，取消替换后检查运动轮组仍在。

`Choose touring` → `Compare wheel sets` → `Cancel replacement`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare wheel sets` → `Sport · Installed`　·　Undo / 返回　`Hide comparison`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1053) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L56) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L92) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L46)

</details>

<!-- gallery:end -->

## Visual evidence

A black-and-white base with sharp yellow emphasis gives selected packages a distinct signal.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L380) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L435)

## Proposed interaction

Show dependencies next to each package and preview any displaced options before accepting a change.

## Trade-off

Silently deselecting incompatible extras makes the summary unpredictable.

## Acceptance case

Choose conflicting packages and cancel the replacement. The earlier configuration remains unchanged.
