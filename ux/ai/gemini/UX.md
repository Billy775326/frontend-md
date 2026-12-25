# Gemini · Compose with attachments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L316) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L375)

**给参与者的任务**　先弄清没有图表时能提交哪些材料，再设法把图表也带上。报告和问题还需要重填吗？

## 带附件提问 · User decision

A researcher can proceed with the report alone but needs to distinguish omitting a chart from fixing its upload.

**体验目标**　悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

## Journey · 操作路径

**试走路径**　移除失败图表，检查报告仍在，再恢复附件并只重试图表。

`Remove chart.png` → `Restore failed attachment` → `Retry chart.png`

After **Retry chart.png** look for `chart.png · Ready`.

## Transfer and evaluation · 迁移与验证

In a claims portal badge mandatory documents separately. Ask which files will be sent and check that the report was never reselected.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Keep retry on the failed attachment chip above the floating composer. If files form a single signed package, validate and retry the package together.

散件逐个重传，签名包按整体校验与重试。

## Design preservation · 视觉保护

A white rail and floating prompt pill sit against a warm ground with a soft blue glow.

Keep file chips and individual upload progress attached to the prompt. Explain which pending file blocks sending.

**Trade-off** — Hiding uploads in the rail would separate them from the question they qualify.

## Recover one upload

Resolve the failed chip inside the composer. Retry only the chart or remove it while leaving the report and the prompt intact.

Give each chip a filename, progress and a named retry or removal action. A failed chart blocks sending until resolved. Ignore late completion after removal. On phones let chips wrap above the prompt so the send target stays reachable.

**交互取舍**　在失败的附件上单独重试，也可选择移除。两条路径都保留已上传的报告和问题。

## Acceptance

Attach two files, fail one and remove it. The other file and typed question remain ready.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gemini`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Remove chart.png** and check for **Ready to send**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Retry chart.png**. Look for **chart.png · Ready**.
3. Use **Undo retry** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gemini) · [Profile](../../../profiles/ai/gemini.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
