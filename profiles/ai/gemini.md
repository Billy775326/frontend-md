# Gemini · Compose with attachments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md)

**带附件提问** — 悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Files are hidden away from the question · 附件失败原因藏在侧栏

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Gemini · Files are hidden away from the question](../../docs/gallery/gemini-before.png) | ![Gemini · Remove chart.png](../../docs/gallery/gemini-ui.png) | ![Gemini · Ready to send](../../docs/gallery/gemini-ux.png) |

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
