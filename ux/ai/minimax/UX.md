# Minimax · Choose a generation modality

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L464) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L520)

**给参与者的任务**　需要一段不能剪接的十二秒镜头。哪种模型可以交付，剩下的余量是多少？

## 多模态模型选型 · User decision

A producer needs an uninterrupted twelve-second shot and cannot hide a shortfall with a cut.

**体验目标**　渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。

## Journey · 操作路径

**试走路径**　设定十二秒连续镜头，核对两种模型的余量，清除限定后说明谁仍然不够。

`Require 12 seconds` → `Check 12 s shot` → `Hide shot check` → `Clear duration`

After **Check 12 s shot** look for `3 s spare`.

## Transfer and evaluation · 迁移与验证

For an audio render distinguish one-take limits from a stitched total. Ask which model can deliver without an edit.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Use gradient tiles to enter a medium, then compare duration within one format. For mixed media, review deliverables by brief instead of sorting them on one scale.

渐变卡先分媒介，同格式比时长，跨媒介按需求验收。

## Design preservation · 视觉保护

Colored gradient cards differentiate model families. A white comparison matrix can hold exact capability values.

Start with output type, then align duration, input limits and supported formats for eligible models. Carry the selection into a trial.

**Trade-off** — A carousel makes people memorize limits across slides.

## Explain the constraint

Translate the shot duration into remaining capacity for each model. Expose the exact shortfall so a creator can change the model or shorten the take.

Check duration and format independently. A missing capability is unverified. If no model qualifies, let the creator relax duration explicitly. Keep the requested seconds in the heading when cards stack.

**交互取舍**　把镜头时长换算成可用余量，明确哪一款需要缩短几秒，保留不兼容项供比较。

## Acceptance

Choose video, then require a duration only one option supports. Explain each exclusion and preserve the chosen output type.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#minimax`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Require 12 seconds** and check for **Limit exceeded**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check 12 s shot**. Look for **4 s short**.
3. Use **Hide shot check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-minimax) · [Profile](../../../profiles/ai/minimax.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
