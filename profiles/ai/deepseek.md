# DeepSeek · Submit a first question

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md)

**首次提问** — 浅蓝背景突出单一输入框，中文选词不触发发送，失败保留问题。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Shortcuts push the prompt down · 入口过多挤压提问区

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![DeepSeek · Shortcuts push the prompt down](../../docs/gallery/deepseek-before.png) | ![DeepSeek · Send question](../../docs/gallery/deepseek-ui.png) | ![DeepSeek · Offline](../../docs/gallery/deepseek-ux.png) |

**Try · 试一试**　`Send question` → `Offline`

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-deepseek)

<!-- gallery:end -->

## Visual evidence

The translucent composer dominates a pale sky. Thin headings leave cobalt to signal submission.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L444) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L505)

## Proposed interaction

Expose one editable prompt and a visible Send action. Keep a failed question in place with a retry explanation.

## Trade-off

A launcher full of templates would displace the first input on a phone.

## Acceptance case

With a Chinese input method, confirm a candidate without submitting. Then send once and simulate a failure.
