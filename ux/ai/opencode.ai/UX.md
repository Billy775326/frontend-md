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

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Keep the copy target inside each monospace command example. Separate commands that require inspecting previous output before the next step. See the [command reference control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/opencode.ai/DESIGN.md).

只复制可执行行，依赖上一步结果的命令分段确认。示例只处理虚构命令，实际接入时需按目标终端确认续行语法。

## Design preservation · 视觉保护

Warm paper and monospaced text echo a manual. A dark terminal sample and bracket markers signal a change of context.

Align flags with descriptions. Expand examples under each command and copy only executable text.

**Trade-off** — Copying the whole transcript would include prompts and prior output.

## Select just the invocation

Separate executable text from the prompt and output. Let a reader inspect the argument in place without changing the command selection.

Keep prompt, command and output as distinct text nodes. On copy failure select the raw command for manual copying. Let arguments scroll within the terminal and place the option explanation below it.

**交互取舍**　命令行下就地查看参数用途，切到纯命令时排除提示符和返回结果。

## Copy and compare · 复制与核对

1. Choose JSON for the numeric file count or Text for a readable summary. Change line breaks independently. Use one source string for both the visible invocation and clipboard. Only transcript mode shows the prompt and output.
2. Keep the argument explanation open as the format changes. Update the example result with it. Opening or closing help preserves a selected command. Keep the line break note independent.
3. Report a copy only after the clipboard resolves. If access fails, select the command for manual copying while the user is still on Copy. Never move focus back from a newer action. Ignore late replies after a change of example.
4. In the enhanced page compare pasted plain text locally. Preserve whitespace and flag a prompt, output, extra trailing whitespace, inconsistent line breaks or different text. A match confirms equality with the sample. Nothing runs. Editing the text or changing the example clears the old result. Preserve the draft until **Clear** or reset.

1. JSON 输出文件数值，Text 输出便于阅读的摘要。换行方式独立切换。显示与复制共用同一条命令，提示符和输出仅出现在终端记录中。
2. 改格式时保留参数说明的展开状态并同步更新样例。展开或收起说明时保留命令选区。换行说明独立开合。
3. 等待剪贴板写入完成再反馈。失败时若仍停留在复制操作，则选中命令方便手动复制。用户已经移到别处时保持原焦点，切换样例后忽略迟到的回执。
4. 体验版在本地逐字核对粘贴的纯文本，保留空白，分别提示混入提示符、混入输出、末尾空白、换行差异或其他内容不符。匹配只表示与示例相同，不执行命令。输入或样例变化后清除旧结果，保留草稿，直到清空或重置。

## Acceptance

Expand a multiline sample and paste the copied value into plain text. It contains neither shell prompts nor output.

Select **Multiline** and copy in both display modes. Verify the backslash, newline and indentation survive a plain-text paste. Deny clipboard access, open the argument explanation and verify the selected command is still available. Compare a paste with an extra prompt and correct it without losing the format. Repeat on desktop and touch layouts with the [browser checks](../../../tests/opencode.mjs).

选择多行并分别在两种显示模式下复制，确认反斜杠、换行和缩进完整。拒绝剪贴板权限后打开参数说明，检查命令仍处于选中状态。粘贴带提示符的文本并修正，检查格式选择不变。在桌面和触屏上分别验证。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#opencode.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Show command only** and check for **Ready to copy**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Explain --format**. Look for **Single JSON object**.
3. Use **Hide argument help** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-opencode-ai) · [Profile](../../../profiles/ai/opencode.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
