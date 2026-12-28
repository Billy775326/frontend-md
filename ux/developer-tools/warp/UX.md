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

Ask the reviewer to reuse the Atlas command in Shore and stop before running it. Ask where the 24 tests passed. If they attribute that output to Shore or increment the run count during recall, revisit the directory cue and review action. 请参与者在 Shore 调回 Atlas 命令，停在执行前，并说明 24 项通过属于哪里。若误归给 Shore 或调回时增加了运行次数，应检查路径提示与复核入口。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Let a history block populate the warm terminal editor. A different working directory calls for a visible path check before execution. See [terminal states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/warp/DESIGN.md).

历史命令先回填，路径变化先核对工作目录。

## Design preservation · 视觉保护

Warm charcoal and clean sans labels distinguish terminal context from dense command output.

Keep command and output in a block. Copy a prior command into an editable prompt showing the current directory.

**Trade-off** — Executing immediately from history could affect a different directory.

## Recall without execution

Show a working-directory diff beside the recalled command. Keep the current path visible while the user edits, with execution separate.

Focus the editable prompt after recall. If the historic directory no longer exists, keep the command editable in the current directory with a visible warning. Require a separate execute gesture.

**交互取舍**　把历史路径和当前路径并列核对，调回命令后只进入编辑，不执行。

## Check the destination · 核对执行目录

1. Recall command copies the saved npm test line from Atlas. Focus the end of the editable prompt in Shore. The history block keeps the 24 passing tests. The run count remains zero.
2. Compare folders in the enhanced edition shows origin and destination. Changing the sample folder preserves text and clears any pending review. If Atlas becomes unavailable, keep the draft in Shore and disable the switch to Atlas. Restoring the folder leaves Shore active.
3. Enter from the prompt opens a review. Keep focus on Cancel review. Editing invalidates the review. Escape closes review before the folder comparison. Reject empty or unsupported commands next to the input without losing text.
4. Only Run simulation adds a result. The offline page maps npm test and npm run lint to fictional output by directory. It has no shell access. A new block pairs the latest simulated result with its actual sample directory. Each repeat needs another review.
5. Clear prompt keeps a recoverable draft until a fresh recall replaces it. Restore draft brings back even an invalid line. Visiting Session details or changing edition preserves the prompt. Reload starts over.

### 中文操作规则

1. 从 Atlas 调回 npm test，光标置于 Shore 编辑行末尾。历史块保留 24 项通过，模拟运行次数仍为零。
2. 增强版展开目录比较后显示来源与目标。切换样本目录时保留输入并取消旧复核。Atlas 不可用时将草稿保留在 Shore，禁用切换到 Atlas 的操作。恢复目录后仍停留在 Shore。
3. 在提示行按回车只打开复核，焦点置于取消按钮。编辑后旧复核失效。Esc 先关闭复核再关闭目录对比。空值和不支持的命令在输入旁提示，保留原文。
4. 仅明确选择模拟运行才增加结果。离线页面按目录为 npm test 和 npm run lint 提供虚构输出，不连接系统终端。最新模拟结果与实际使用的样本目录成组，重复运行需重新复核。
5. 清空提示行后保留可恢复草稿，重新调回命令时才替换。无效输入也能原样恢复。查看会话说明和切换版本时保留输入，刷新后重新开始。

[Command implementation · 示例实现](../../../examples/gallery/warp.js) · [Browser checks · 浏览器验证](../../../tests/warp.mjs)

## Acceptance

Recall a command after changing directories. It remains unexecuted and shows the current path.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#warp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Recall command** and check for **Awaiting review**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare folders**. Look for **Directory changed**.
3. Use **Hide folder diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-warp) · [Profile](../../../profiles/developer-tools/warp.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
