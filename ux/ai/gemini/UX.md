# Gemini · Compose with attachments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L316) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L375)

**带附件提问**　悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gemini`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Remove chart.png** and check for **Ready to send**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Retry chart.png**. Look for **chart.png · Ready**.
3. Use **Undo retry** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gemini) · [Profile](../../../profiles/ai/gemini.md) · [All UX specs](../../README.md#ai)
