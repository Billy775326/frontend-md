# DeepSeek · Submit a first question

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md)

**首次提问** — 浅蓝背景突出单一输入框，中文选词不触发发送，失败保留问题。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L45) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L48)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![DeepSeek · DESIGN.md](../../docs/gallery/deepseek-design.png)](../../docs/gallery/deepseek-design.png) | [![DeepSeek · DESIGN.md + UX.md](../../docs/gallery/deepseek-design-ux.png)](../../docs/gallery/deepseek-design-ux.png) |

Keep context beside the conversation. Return from details without replacing the active draft. 会话旁保留相关资料，查看后回来仍能继续当前对话。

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
