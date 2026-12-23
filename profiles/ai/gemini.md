# Gemini · Compose with attachments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md)

**带附件提问** — 悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L61) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L72)

[Task UX.md · 专属规范](../../ux/ai/gemini/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L121)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Gemini · DESIGN.md](../../docs/gallery/gemini-design.png)](../../docs/gallery/gemini-design.png) | [![Gemini · DESIGN.md + UX.md](../../docs/gallery/gemini-design-ux.png)](../../docs/gallery/gemini-design-ux.png) |

**UX.md**　`Retry chart.png` → `chart.png · Ready`　·　Undo / 返回　`Undo retry`

Resolve the failed chip inside the composer. Retry only the chart or remove it while leaving the report and the prompt intact. 在失败的附件上单独重试，也可选择移除。两条路径都保留已上传的报告和问题。

**Try · 试一试**　`Remove chart.png` → `Ready to send`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-gemini)

<!-- gallery:end -->

## Visual evidence

A white rail and floating prompt pill sit against a warm ground with a soft blue glow.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L316) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L375)

## Proposed interaction

Keep file chips and individual upload progress attached to the prompt. Explain which pending file blocks sending.

## Trade-off

Hiding uploads in the rail would separate them from the question they qualify.

## Acceptance case

Attach two files, fail one and remove it. The other file and typed question remain ready.
