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

Start at 42 and increment once. Preview both starters, click the starter counter and return to your work. Ask which value belongs in the editor and which belongs in the result. If the learner expects 42 in both, make the difference between initial and running values clearer. 初值设为 42，点击一次。预览两个起始示例，运行起始计数器并返回。请参与者说明代码和运行结果各是多少。若两处都回答 42，应加强初值与运行值的区分。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Give each inline code lesson its own reset alongside the output. Shared imports require a list of affected exercises before reset. See [lesson states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/svelte/DESIGN.md).

单题就地重置，共享依赖先列影响题目。

## Design preservation · 视觉保护

Serif prose, sans controls and burnt-orange links distinguish instruction from interaction.

Place each runnable example after the relevant paragraph. Keep reset local to that exercise.

**Trade-off** — A single reset for the lesson would erase unrelated experiments.

## Scope reset to one lesson

Allow the greeting exercise to load its own starting value without touching the counter. Reverse that action to recover the learner’s text.

Keep reset inside its exercise and announce which value changed. A parser error should preserve the learner’s text and leave neighboring editors usable.

**交互取舍**　问候语单独预览初始值，再切回自己的内容，重置计数器不影响该练习。

## Preserve each experiment · 独立保留练习

1. Edit the counter’s initial integer or the double-quoted greeting. The offline lesson interprets those two literals locally. It has no compiler and executes no user code. Refreshing starts over.
2. Add one changes the running count. Editing the initial value starts a new run. Reset counter opens a read-only zero starter with its own click count. Restore local edits recovers both the previous source and its running count, even after clicks in the starter.
3. Preview default greeting in the enhanced edition keeps the original input, including extra spaces or unfinished quotes. Return with Recover my greeting or Escape inside that exercise. Leave the counter and its active version unchanged.
4. On invalid input pause that result, show how to correct the literal and leave the neighboring exercise usable. Disable Add one only when its own value is invalid. The enhanced recovery button restores the most recent valid input and its click count, then selects the value for editing.
5. Keep the action focused after toggling a starter. Return from the lesson plan with both experiments intact. In the gallery, changing editions preserves drafts while only the enhanced edition shows the greeting starter.

### 中文操作规则

1. 可编辑计数器初始整数和双引号包裹的问候语。离线示例只在本地解析这两类字面量，不含编译器，也不会执行用户代码。刷新后重新开始。
2. 递增改变运行值，修改初值开始新一轮运行。重置计数器展示从零开始的只读代码，拥有独立点击次数。即便运行了起始示例，返回仍恢复此前的代码与运行值。
3. 增强版预览默认问候语时保留原始输入，包括额外空格和未闭合引号。使用恢复按钮或在本题按 Esc 返回，计数器与其当前版本不变。
4. 输入无效时只暂停本题预览，提示修正方式，另一题继续可用。仅计数器自身无效时禁用递增。增强版可找回最近有效输入及点击次数，然后选中该值供继续编辑。
5. 切换起始示例后保留操作焦点。从课程计划返回时保留两题进度。图库切换版本时保留草稿，仅增强版显示问候语起始预览。

[Lesson implementation · 练习实现](../../../examples/gallery/svelte.js) · [Browser checks · 浏览器验证](../../../tests/svelte.mjs)

## Acceptance

Edit two examples and reset the first. The second still contains the learner's changes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#svelte`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reset counter** and check for **Count · 0**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview default greeting**. Look for **Starter · Good morning**.
3. Use **Recover my greeting** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-svelte) · [Profile](../../../profiles/developer-tools/svelte.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
