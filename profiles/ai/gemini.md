# Gemini · Compose with attachments

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md)

**带附件提问** — 悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

## Visual evidence

A white rail and floating prompt pill sit against a warm ground with a soft blue glow.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L316) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L375)

## Proposed interaction

Keep file chips and individual upload progress attached to the prompt. Explain which pending file blocks sending.

## Trade-off

Hiding uploads in the rail would separate them from the question they qualify.

## Acceptance case

Attach two files, fail one and remove it. The other file and typed question remain ready.
