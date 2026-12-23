# Warp · Reuse a terminal command

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md)

**历史命令复用** — 暖灰终端按命令分块，历史记录先填入编辑区，检查当前路径后再运行。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L333) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L217)

[Task UX.md · 专属规范](../../ux/developer-tools/warp/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L283)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Warp · DESIGN.md](../../docs/gallery/warp-design.png)](../../docs/gallery/warp-design.png) | [![Warp · DESIGN.md + UX.md](../../docs/gallery/warp-design-ux.png)](../../docs/gallery/warp-design-ux.png) |

**UX.md**　`Compare folders` → `Directory changed`　·　Undo / 返回　`Hide folder diff`

Show a working-directory diff beside the recalled command. Keep the current path visible while the user edits, with execution separate. 把历史路径和当前路径并列核对，调回命令后只进入编辑，不执行。

**Try · 试一试**　`Recall command` → `Awaiting review`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-warp)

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
