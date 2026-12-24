# Ollama · Verify a local installation

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md)

**本地安装验证** — 极简安装页将平台选择、复制命令和验证输出连在一起，区分已复制与已安装。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/ollama/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-ollama) · [Run locally · 离线试用](../../examples/gallery/README.md)

A new Linux user needs to distinguish obtaining a package from verifying the installed version.

**Same action · 同一步操作**　`Linux` → `Linux package`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ollama · DESIGN.md](../../docs/gallery/ollama-design.png)](../../docs/gallery/ollama-design.png) | [![Ollama · DESIGN.md + UX.md](../../docs/gallery/ollama-design-ux.png)](../../docs/gallery/ollama-design-ux.png) |

Separate the package action from checking the installed version. Compare the returned string with the expected version before showing a match. 安装与验版本分开，比较示例返回值后才显示匹配，切换系统要重新检查。

### Try it · 试一试

**给参与者的任务**　你在 Linux 电脑上拿到了安装包。凭页面现在的内容能否断定已经安装成功？

**试走路径**　先看示例输出，切换到 Linux，核对软件包和验证命令，再回到 macOS。

`Check sample output` → `Linux` → `Check sample output` → `Clear check` → `macOS`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check sample output` → `Version matches`　·　Undo / 返回　`Clear check`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L117) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L135) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L216) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L117)

</details>

<!-- gallery:end -->

## Visual evidence

A sparse white page centers a black pill and terminal snippet with almost no decoration.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L333) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L386)

## Proposed interaction

Place a platform selector above a copyable command and expected output. Keep installation and verification as distinct steps.

## Trade-off

A download-only hero leaves developers guessing whether the runtime works.

## Acceptance case

Change platform after copying. The visible command and clipboard action agree, and verification remains separately labeled.
