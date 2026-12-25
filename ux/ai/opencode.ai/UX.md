# OpenCode AI · Compare terminal commands

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md?plain=1#L311) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md?plain=1#L363)

**给参与者的任务**　同事只需要可粘贴的一行命令。指出哪些文字应保留，以及 JSON 在这里控制什么。

## 终端命令查阅 · User decision

A terminal novice wants to paste an inspection command without its prompt or the sample output.

**体验目标**　等宽手册按参数对齐，展开终端示例后只复制命令，排除提示符和输出。

## Journey · 操作路径

**试走路径**　查看格式参数，只保留命令一行，恢复记录，核对输出没有混入命令。

`Explain --format` → `Show command only` → `Show transcript`

After **Show command only** look for `1 line` · After **Show transcript** look for `Single JSON object`.

## Transfer and evaluation · 迁移与验证

With a multiline migration script keep continuations intact. Inspect the pasted text for stray prompts and output lines.

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Keep the copy target inside each monospace command example. Separate commands that require inspecting previous output before the next step.

只复制可执行行，依赖上一步结果的命令分段确认。

## Design preservation · 视觉保护

Warm paper and monospaced text echo a manual. A dark terminal sample and bracket markers signal a change of context.

Align flags with descriptions. Expand examples under each command and copy only executable text.

**Trade-off** — Copying the whole transcript would include prompts and prior output.

## Select just the invocation

Separate executable text from the prompt and output. Let a reader inspect the argument in place without changing the command selection.

Keep prompt, command and output as distinct text nodes. On copy failure select the raw command for manual copying. Let arguments scroll within the terminal and place the option explanation below it.

**交互取舍**　命令行下就地查看参数用途，切到纯命令时排除提示符和返回结果。

## Acceptance

Expand a multiline sample and paste the copied value into plain text. It contains neither shell prompts nor output.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#opencode.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Show command only** and check for **Ready to copy**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Explain --format**. Look for **Single JSON object**.
3. Use **Hide argument help** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-opencode-ai) · [Profile](../../../profiles/ai/opencode.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
