# Svelte · Learn through a live example

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md?plain=1#L387) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/svelte/DESIGN.md?plain=1#L446)

**交互式编程教程**　衬线正文穿插可运行示例，每道练习单独重置，保留其他试验。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#svelte`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Reset counter** and check for **Count · 0**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview default greeting**. Look for **Starter · Good morning**.
3. Use **Recover my greeting** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-svelte) · [Profile](../../../profiles/developer-tools/svelte.md) · [All UX specs](../../README.md#developer-tools)
