# Ollama · Verify a local installation

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L333) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L386)

**给参与者的任务**　你在 Linux 电脑上拿到了安装包。凭页面现在的内容能否断定已经安装成功？

## 本地安装验证 · User decision

A new Linux user needs to distinguish obtaining a package from verifying the installed version.

**体验目标**　极简安装页将平台选择、复制命令和验证输出连在一起，区分已复制与已安装。

## Journey · 操作路径

**试走路径**　先看示例输出，切换到 Linux，核对软件包和验证命令，再回到 macOS。

`Check sample output` → `Linux` → `Check sample output` → `Clear check` → `macOS`

After **Linux** look for `Linux package`.

## Transfer and evaluation · 迁移与验证

For a desktop update substitute the build ID. Ask what has actually run on this machine and note any false installation claim.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Put copy under the selected platform and verify in the next terminal step. For managed machines, show the administrator route before offering a local command. See the [installation control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/ollama/DESIGN.md).

复制后另行验证。受管设备先说明管理员安装路径。参见[安装页控件状态](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/ollama/DESIGN.md)。

## Design preservation · 视觉保护

A sparse white page centers a black pill and terminal snippet with almost no decoration.

Place a platform selector above a copyable command and expected output. Keep installation and verification as distinct steps.

**Trade-off** — A download-only hero leaves developers guessing whether the runtime works.

## Verify the chosen package

Separate the package action from checking the installed version. Compare the returned string with the expected version before showing a match.

Use separate controls for copying and checking. Clear previous verification on platform change. Show a mismatched version with both values and keep the command selectable if clipboard access fails. Allow local scrolling in long commands.

**交互取舍**　安装与验版本分开，比较示例返回值后才显示匹配，切换系统要重新检查。

## Output and recovery · 输出与恢复

1. Choosing an OS updates the package, command, shell, administrator instructions and downloadable guide together. Keep one draft per OS for this visit. Discard any previous verdict on a switch, even when returning to a saved draft.
2. Copy only the requested command. Announce the outcome beside that command. On denial keep the command selectable. Ignore late feedback from a previous platform. Saving the text guide and copying commands never execute them.
3. Opening samples focuses the selection or the first choice. Arrow keys, Home and End move focus. Enter commits the choice. Escape restores the trigger without editing. Clicking outside dismisses the list. Typing or selecting a sample clears any verdict.
4. Compare a single trimmed version line only on request. A match describes the text alone. A different version shows both numbers. For a missing command suggest reopening the shell and checking PATH. For empty, ambiguous or unrecognized text give an example and keep the draft. Clear check removes the result and leaves the input intact.

1. 切换系统时同步更新包名、命令、终端、管理员说明和下载指南。每个平台在本次会话内各自保留草稿，切回时也要重新核对。
2. 两条命令分别复制并就近反馈。剪贴板不可用时允许手动选择，忽略切换前迟到的回执。下载文本指南和复制都不会执行命令。
3. 展开时定位到当前项或首项。方向键、Home 和 End 只移动焦点，Enter 确认，Esc 取消并返回触发按钮，点外部关闭。编辑或选样例后清除旧结论。
4. 主动核对时仅接受去除首尾空白后的一行版本输出。匹配只说明文本相符。版本不符显示两个数值，找不到命令时引导重开终端并检查 PATH。空白、多行或无法识别时展示格式示例并保留输入。清除结果时保留原文。

## Acceptance

Change platform after copying. The visible command and clipboard action agree, and verification remains separately labeled.

Choose Linux and check Sample 1.1.0. Verify the mismatch, correct it, then switch to Windows and back. The Linux text survives without a verdict. Deny clipboard access and check that the exact command remains selectable. Repeat on desktop and touch screens with [the browser checks](../../../tests/ollama.mjs).

选择 Linux 核对 1.1.0 样例，确认版本不符后修正，再切到 Windows 并返回。Linux 原文应保留，旧结论消失。拒绝剪贴板权限后仍能选取完整命令。在桌面和触屏上分别复验。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ollama`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Linux** and check for **Linux package**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check sample output**. Look for **Version matches**.
3. Use **Clear check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ollama) · [Profile](../../../profiles/ai/ollama.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
