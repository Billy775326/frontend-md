# Minimax · Choose a generation modality

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md)

**多模态模型选型** — 渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L101) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L107)

[UX.md · 体验设计与取舍](../../ux/ai/minimax/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L178)

A producer needs an uninterrupted twelve-second shot and cannot hide a shortfall with a cut.

**给参与者的任务**　需要一段不能剪接的十二秒镜头。哪种模型可以交付，剩下的余量是多少？

**试走路径**　设定十二秒连续镜头，核对两种模型的余量，清除限定后说明谁仍然不够。

Both images follow **Require 12 seconds**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L99)　`Require 12 seconds` → `Check 12 s shot` → `Hide shot check` → `Clear duration`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Minimax · DESIGN.md](../../docs/gallery/minimax-design.png)](../../docs/gallery/minimax-design.png) | [![Minimax · DESIGN.md + UX.md](../../docs/gallery/minimax-design-ux.png)](../../docs/gallery/minimax-design-ux.png) |

**UX.md**　`Check 12 s shot` → `4 s short`　·　Undo / 返回　`Hide shot check`

Translate the shot duration into remaining capacity for each model. Expose the exact shortfall so a creator can change the model or shorten the take. 把镜头时长换算成可用余量，明确哪一款需要缩短几秒，保留不兼容项供比较。

**Try · 试一试**　`Require 12 seconds` → `Limit exceeded`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-minimax)

<!-- gallery:end -->

## Visual evidence

Colored gradient cards differentiate model families. A white comparison matrix can hold exact capability values.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L464) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L520)

## Proposed interaction

Start with output type, then align duration, input limits and supported formats for eligible models. Carry the selection into a trial.

## Trade-off

A carousel makes people memorize limits across slides.

## Acceptance case

Choose video, then require a duration only one option supports. Explain each exclusion and preserve the chosen output type.
