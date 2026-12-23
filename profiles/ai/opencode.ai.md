# OpenCode AI · Compare terminal commands

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md)

**终端命令查阅** — 等宽手册按参数对齐，展开终端示例后只复制命令，排除提示符和输出。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L133) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L191)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![OpenCode AI · DESIGN.md](../../docs/gallery/opencode.ai-design.png)](../../docs/gallery/opencode.ai-design.png) | [![OpenCode AI · DESIGN.md + UX.md](../../docs/gallery/opencode.ai-design-ux.png)](../../docs/gallery/opencode.ai-design-ux.png) |

Change the text size and keep the passage in view while checking references. 切换阅读字号，在正文旁查阅资料，保留阅读位置。

**Try · 试一试**　`Show command only` → `Ready to copy`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-opencode-ai)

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
