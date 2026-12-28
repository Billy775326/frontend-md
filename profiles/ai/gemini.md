# Gemini · Compose with attachments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md)

**带附件提问** — 悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/gemini/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-gemini) · [Run locally · 离线试用](../../examples/gallery/README.md)

A researcher can proceed with the report alone but needs to distinguish omitting a chart from fixing its upload.

**Same action · 同一步操作**　`Remove chart.png` → `Ready to send`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Gemini · DESIGN.md](../../docs/gallery/gemini-design.png)](../../docs/gallery/gemini-design.png) | [![Gemini · DESIGN.md + UX.md](../../docs/gallery/gemini-design-ux.png)](../../docs/gallery/gemini-design-ux.png) |

Show what the attached files can answer. Retry the chart in place or send just the report and add the missing evidence to a revision. 先看附件能回答什么。可单独补传图表，也可先用报告生成摘要，再带着原问题补齐数据。

### Try it · 试一试

**给参与者的任务**　团队马上要开会。先发一版能确认的试点进展，再补上四月至六月的骑行量变化。你能确认每一版用了哪些文件吗？

**试走路径**　移除失败图表，查看现有材料能回答什么，再恢复图表并只重试这一份。

`Remove chart.png` → `Check sources` → `Undo removal` → `Retry chart.png`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check sources` → `What the answer can cover`　·　Undo / 返回　`Hide source check`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L61) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/gemini.js#L65) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L82) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L48)

</details>

<!-- gallery:end -->

## Visual evidence

A white rail and floating prompt pill sit against a warm ground with a soft blue glow.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L316) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L375)

## Proposed interaction

Keep the question and its files together. Let the researcher inspect coverage, recover one file and check the sources behind the answer.

## Trade-off

A retry for the whole message repeats the report upload. Silently omitting the chart lets a partial answer look complete.

## Acceptance case

Send only the report and verify that the answer contains no ride figures. Add the chart to the same question and check the 50% increase against the two cited sources.
