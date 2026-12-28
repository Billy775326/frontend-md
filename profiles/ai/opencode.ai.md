# OpenCode AI · Compare terminal commands

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md)

**终端命令查阅** — 等宽手册按参数对齐，展开终端示例后只复制命令，排除提示符和输出。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/opencode.ai/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-opencode-ai) · [Run locally · 离线试用](../../examples/gallery/README.md)

A terminal novice wants to paste an inspection command without its prompt or the sample output.

**Same action · 同一步操作**　`Show command only` → `Ready to copy`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![OpenCode AI · DESIGN.md](../../docs/gallery/opencode.ai-design.png)](../../docs/gallery/opencode.ai-design.png) | [![OpenCode AI · DESIGN.md + UX.md](../../docs/gallery/opencode.ai-design-ux.png)](../../docs/gallery/opencode.ai-design-ux.png) |

Separate executable text from the prompt and output. Let a reader inspect the argument in place without changing the command selection. 命令行下就地查看参数用途，切到纯命令时排除提示符和返回结果。

### Try it · 试一试

**给参与者的任务**　同事只需要可粘贴的一行命令。指出哪些文字应保留，以及 JSON 在这里控制什么。

**试走路径**　查看格式参数，只保留命令一行，恢复记录，核对输出没有混入命令。

`Explain --format` → `Show command only` → `Show transcript`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Explain --format` → `Single JSON object`　·　Undo / 返回　`Hide argument help`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L133) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/opencode.ai.js#L23) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L245) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L146)

</details>

<!-- gallery:end -->

## Visual evidence

Warm paper and monospaced text echo a manual. A dark terminal sample and bracket markers signal a change of context.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md?plain=1#L311) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md?plain=1#L363)

## Proposed interaction

Align flags with descriptions. Expand examples under each command and copy only executable text.

## Trade-off

Copying the whole transcript would include prompts and prior output.

## Acceptance case

Expand a multiline sample and paste the copied value into plain text. It contains neither shell prompts nor output.
