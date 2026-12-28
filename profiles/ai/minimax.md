# Minimax · Choose a generation modality

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md)

**多模态模型选型** — 渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/minimax/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-minimax) · [Run locally · 离线试用](../../examples/gallery/README.md)

A producer needs an uninterrupted twelve-second shot and cannot hide a shortfall with a cut.

**Same action · 同一步操作**　`Require 12 seconds` → `Limit exceeded`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Minimax · DESIGN.md](../../docs/gallery/minimax-design.png)](../../docs/gallery/minimax-design.png) | [![Minimax · DESIGN.md + UX.md](../../docs/gallery/minimax-design-ux.png)](../../docs/gallery/minimax-design-ux.png) |

Translate the shot duration into remaining capacity for each model. Expose the exact shortfall so a creator can change the model or shorten the take. 把镜头时长换算成可用余量，明确哪一款需要缩短几秒，保留不兼容项供比较。

### Try it · 试一试

**给参与者的任务**　需要一段不能剪接的十二秒镜头。哪种模型可以交付，剩下的余量是多少？

**试走路径**　按十二秒连续镜头选型，试改为八秒并撤销。收起再展开时间轴，核对余量后清除时长限制。

`Require 12 seconds` → `Use 8 s` → `Undo duration change` → `Hide timeline` → `Show timeline` → `Clear duration`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show timeline` → `4 s short`　·　Undo / 返回　`Hide timeline`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L101) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/minimax.js#L61) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L178) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L99)

</details>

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
