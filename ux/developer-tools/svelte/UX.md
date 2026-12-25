# Svelte · Learn through a live example

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md?plain=1#L387) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md?plain=1#L446)

**给参与者的任务**　把计数示例恢复到起点，但保留自己写的问候语。你能说明两段练习各自处于什么状态吗？

## 交互式编程教程 · User decision

A learner wants to reset the counter example without resetting a separate greeting experiment.

**体验目标**　衬线正文穿插可运行示例，每道练习单独重置，保留其他试验。

## Journey · 操作路径

**试走路径**　恢复计数器初值，预览问候语默认值，再找回自己的问候语和计数。

`Reset counter` → `Preview default greeting` → `Recover my greeting` → `Restore local edits`

After **Preview default greeting** look for `Starter · Good morning`.

## Transfer and evaluation · 迁移与验证

For a notebook reset cells by ID. Compare the untouched cell byte for byte before and after reset.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Give each inline code lesson its own reset alongside the output. Shared imports require a list of affected exercises before reset.

单题就地重置，共享依赖先列影响题目。

## Design preservation · 视觉保护

Serif prose, sans controls and burnt-orange links distinguish instruction from interaction.

Place each runnable example after the relevant paragraph. Keep reset local to that exercise.

**Trade-off** — A single reset for the lesson would erase unrelated experiments.

## Scope reset to one lesson

Allow the greeting exercise to load its own starting value without touching the counter. Reverse that action to recover the learner’s text.

Keep reset inside its exercise and announce which value changed. A parser error should preserve the learner’s text and leave neighboring editors usable.

**交互取舍**　问候语单独预览初始值，再切回自己的内容，重置计数器不影响该练习。

## Acceptance

Edit two examples and reset the first. The second still contains the learner's changes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#svelte`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reset counter** and check for **Count · 0**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview default greeting**. Look for **Starter · Good morning**.
3. Use **Recover my greeting** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-svelte) · [Profile](../../../profiles/developer-tools/svelte.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
