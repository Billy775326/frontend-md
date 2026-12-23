# Warp · Reuse a terminal command

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md)

**历史命令复用** — 暖灰终端按命令分块，历史记录先填入编辑区，检查当前路径后再运行。

## Visual evidence

Warm charcoal and clean sans labels distinguish terminal context from dense command output.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md?plain=1#L417)

## Proposed interaction

Keep command and output in a block. Copy a prior command into an editable prompt showing the current directory.

## Trade-off

Executing immediately from history could affect a different directory.

## Acceptance case

Recall a command after changing directories. It remains unexecuted and shows the current path.
