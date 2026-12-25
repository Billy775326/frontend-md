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

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Put copy under the selected platform and verify in the next terminal step. For managed machines, show the administrator route before offering a local command.

复制后另行验证。受管设备先说明管理员安装路径。

## Design preservation · 视觉保护

A sparse white page centers a black pill and terminal snippet with almost no decoration.

Place a platform selector above a copyable command and expected output. Keep installation and verification as distinct steps.

**Trade-off** — A download-only hero leaves developers guessing whether the runtime works.

## Verify the chosen package

Separate the package action from checking the installed version. Compare the returned string with the expected version before showing a match.

Use separate controls for copying and checking. Clear previous verification on platform change. Show a mismatched version with both values and keep the command selectable if clipboard access fails. Allow local scrolling in long commands.

**交互取舍**　安装与验版本分开，比较示例返回值后才显示匹配，切换系统要重新检查。

## Acceptance

Change platform after copying. The visible command and clipboard action agree, and verification remains separately labeled.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ollama`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Linux** and check for **Linux package**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check sample output**. Look for **Version matches**.
3. Use **Clear check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ollama) · [Profile](../../../profiles/ai/ollama.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
