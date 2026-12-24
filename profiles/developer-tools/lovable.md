# Lovable · Turn a brief into a prototype

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md)

**需求转原型** — 暖色画布先收集简短想法，生成前确认提纲，试用样例后可找回自己的输入。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/lovable/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-lovable) · [Run locally · 离线试用](../../examples/gallery/README.md)

A first-time builder needs an example of a good brief without sacrificing a half-written idea.

**Same action · 同一步操作**　`Try a sample` → `Sample outline`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Lovable · DESIGN.md](../../docs/gallery/lovable-design.png)](../../docs/gallery/lovable-design.png) | [![Lovable · DESIGN.md + UX.md](../../docs/gallery/lovable-design-ux.png)](../../docs/gallery/lovable-design-ux.png) |

Let the author inspect the plan in a quiet reading view before generating. Keep the sample separate from the editable personal brief. 生成前单独检查提纲，示例和自己的方案使用不同清单，关闭后继续编辑原草稿。

### Try it · 试一试

**给参与者的任务**　想借一个园艺示例了解生成结果，但最后仍做自己的项目。怎样确认样例没有混进原方案？

**试走路径**　试用园艺样例并查看提纲，回到自己的需求，核对提纲随之恢复。

`Try a sample` → `Review outline` → `Return to editing` → `Back to my brief` → `Review outline`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review outline` → `1 · Reading list`　·　Undo / 返回　`Return to editing`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L245) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L76) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L96) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L63)

</details>

<!-- gallery:end -->

## Visual evidence

A warm parchment ground softens the entry into an unfamiliar creation tool.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md?plain=1#L173) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md?plain=1#L78)

## Proposed interaction

Start with a short brief and optional examples. Let a person inspect a proposed outline before generating screens.

## Trade-off

A mandatory configuration wizard demands decisions before the idea is clear.

## Acceptance case

Try a sample, return to the original brief and confirm personal edits were preserved.
