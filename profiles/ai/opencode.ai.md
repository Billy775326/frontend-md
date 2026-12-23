# OpenCode AI · Compare terminal commands

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/opencode.ai/DESIGN.md)

**终端命令查阅** — 等宽手册按参数对齐，展开终端示例后只复制命令，排除提示符和输出。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Copy includes output and prompt · 复制范围包含提示符和输出

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![OpenCode AI · Copy includes output and prompt](../../docs/gallery/opencode.ai-before.png) | ![OpenCode AI · Show command only](../../docs/gallery/opencode.ai-ui.png) | ![OpenCode AI · Ready to copy](../../docs/gallery/opencode.ai-ux.png) |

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
