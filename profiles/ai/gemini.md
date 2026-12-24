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

Resolve the failed chip inside the composer. Retry only the chart or remove it while leaving the report and the prompt intact. 在失败的附件上单独重试，也可选择移除。两条路径都保留已上传的报告和问题。

### Try it · 试一试

**给参与者的任务**　先弄清没有图表时能提交哪些材料，再设法把图表也带上。报告和问题还需要重填吗？

**试走路径**　移除失败图表，检查报告仍在，再恢复附件并只重试图表。

`Remove chart.png` → `Restore failed attachment` → `Retry chart.png`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Retry chart.png` → `chart.png · Ready`　·　Undo / 返回　`Undo retry`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L61) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L41) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L82) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L48)

</details>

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
