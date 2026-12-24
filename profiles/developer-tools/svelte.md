# Svelte · Learn through a live example

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md)

**交互式编程教程** — 衬线正文穿插可运行示例，每道练习单独重置，保留其他试验。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/svelte/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-svelte) · [Run locally · 离线试用](../../examples/gallery/README.md)

A learner wants to reset the counter example without resetting a separate greeting experiment.

**Same action · 同一步操作**　`Reset counter` → `Count · 0`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Svelte · DESIGN.md](../../docs/gallery/svelte-design.png)](../../docs/gallery/svelte-design.png) | [![Svelte · DESIGN.md + UX.md](../../docs/gallery/svelte-design-ux.png)](../../docs/gallery/svelte-design-ux.png) |

Allow the greeting exercise to load its own starting value without touching the counter. Reverse that action to recover the learner’s text. 问候语单独预览初始值，再切回自己的内容，重置计数器不影响该练习。

### Try it · 试一试

**给参与者的任务**　把计数示例恢复到起点，但保留自己写的问候语。你能说明两段练习各自处于什么状态吗？

**试走路径**　恢复计数器初值，预览问候语默认值，再找回自己的问候语和计数。

`Reset counter` → `Preview default greeting` → `Recover my greeting` → `Restore local edits`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview default greeting` → `Starter · Good morning`　·　Undo / 返回　`Recover my greeting`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L301) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L169) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L219) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L136)

</details>

<!-- gallery:end -->

## Visual evidence

Serif prose, sans controls and burnt-orange links distinguish instruction from interaction.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md?plain=1#L387) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md?plain=1#L446)

## Proposed interaction

Place each runnable example after the relevant paragraph. Keep reset local to that exercise.

## Trade-off

A single reset for the lesson would erase unrelated experiments.

## Acceptance case

Edit two examples and reset the first. The second still contains the learner's changes.
