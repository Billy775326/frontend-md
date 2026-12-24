# Warp · Reuse a terminal command

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md)

**历史命令复用** — 暖灰终端按命令分块，历史记录先填入编辑区，检查当前路径后再运行。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/warp/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-warp) · [Run locally · 离线试用](../../examples/gallery/README.md)

A terminal user needs to verify the current working directory before reusing a test command.

**Same action · 同一步操作**　`Recall command` → `Awaiting review`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Warp · DESIGN.md](../../docs/gallery/warp-design.png)](../../docs/gallery/warp-design.png) | [![Warp · DESIGN.md + UX.md](../../docs/gallery/warp-design-ux.png)](../../docs/gallery/warp-design-ux.png) |

Show a working-directory diff beside the recalled command. Keep the current path visible while the user edits, with execution separate. 把历史路径和当前路径并列核对，调回命令后只进入编辑，不执行。

### Try it · 试一试

**给参与者的任务**　想借用上次的测试命令。上次的通过结果属于哪个目录？现在执行会作用在哪里？

**试走路径**　找回命令，比对目录，清空提示行，确认没有新执行记录。

`Recall command` → `Compare folders` → `Hide folder diff` → `Clear prompt`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare folders` → `Directory changed`　·　Undo / 返回　`Hide folder diff`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L333) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L217) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L283) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L181)

</details>

<!-- gallery:end -->

## Visual evidence

Warm charcoal and clean sans labels distinguish terminal context from dense command output.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md?plain=1#L417)

## Proposed interaction

Keep command and output in a block. Copy a prior command into an editable prompt showing the current directory.

## Trade-off

Executing immediately from history could affect a different directory.

## Acceptance case

Recall a command after changing directories. It remains unexecuted and shows the current path.
