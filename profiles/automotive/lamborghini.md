# Lamborghini · Preview exterior finishes

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md)

**车身涂装预览** — 暗色展台切换涂装时固定光照与视角，色板旁保留名称。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/automotive/lamborghini/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-lamborghini) · [Run locally · 离线试用](../../examples/gallery/README.md)

A buyer needs to isolate paint color from lighting or angle changes.

**Same action · 同一步操作**　`Glacier blue` → `Blue selected`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Lamborghini · DESIGN.md](../../docs/gallery/lamborghini-design.png)](../../docs/gallery/lamborghini-design.png) | [![Lamborghini · DESIGN.md + UX.md](../../docs/gallery/lamborghini-design-ux.png)](../../docs/gallery/lamborghini-design-ux.png) |

Put both finishes under the same studio light for comparison. Leave the selection and camera independent of comparison mode. 在同一机位并排看两种车漆，切换选择不会改变光照或取景。

### Try it · 试一试

**给参与者的任务**　在同一角度和光照下看两种涂装。结束对照后车身最终选的是哪一种？

**试走路径**　选冰川蓝，打开同角度对照，返回金色检查光照条件。

`Glacier blue` → `Compare paints` → `Solar gold` → `Single car`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare paints` → `Fixed lighting`　·　Undo / 返回　`Single car`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1045) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L48) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L74) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L37)

</details>

<!-- gallery:end -->

## Visual evidence

A near-black stage isolates illuminated body surfaces and contours.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md?plain=1#L158) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md?plain=1#L97)

## Proposed interaction

Keep viewing angle and lighting fixed while swapping labeled finishes. Offer a text list alongside swatches.

## Trade-off

Moving the camera with every color change confounds finish and reflection.

## Acceptance case

Switch between two finishes and back. The original angle, zoom and selected label return.
