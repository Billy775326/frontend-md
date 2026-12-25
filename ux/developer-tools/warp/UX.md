# Warp · Reuse a terminal command

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/warp/DESIGN.md?plain=1#L417)

**给参与者的任务**　想借用上次的测试命令。上次的通过结果属于哪个目录？现在执行会作用在哪里？

## 历史命令复用 · User decision

A terminal user needs to verify the current working directory before reusing a test command.

**体验目标**　暖灰终端按命令分块，历史记录先填入编辑区，检查当前路径后再运行。

## Journey · 操作路径

**试走路径**　找回命令，比对目录，清空提示行，确认没有新执行记录。

`Recall command` → `Compare folders` → `Hide folder diff` → `Clear prompt`

After **Compare folders** look for `Directory changed`.

## Transfer and evaluation · 迁移与验证

For query history emphasize the active database. Ask which workspace produced the prior result and watch for accidental execution.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Let a history block populate the warm terminal editor. A different working directory calls for a visible path check before execution.

历史命令先回填，路径变化先核对工作目录。

## Design preservation · 视觉保护

Warm charcoal and clean sans labels distinguish terminal context from dense command output.

Keep command and output in a block. Copy a prior command into an editable prompt showing the current directory.

**Trade-off** — Executing immediately from history could affect a different directory.

## Recall without execution

Show a working-directory diff beside the recalled command. Keep the current path visible while the user edits, with execution separate.

Focus the editable prompt after recall. If the historic directory no longer exists, keep the command editable in the current directory with a visible warning. Require a separate execute gesture.

**交互取舍**　把历史路径和当前路径并列核对，调回命令后只进入编辑，不执行。

## Acceptance

Recall a command after changing directories. It remains unexecuted and shows the current path.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#warp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Recall command** and check for **Awaiting review**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare folders**. Look for **Directory changed**.
3. Use **Hide folder diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-warp) · [Profile](../../../profiles/developer-tools/warp.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
