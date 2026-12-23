# Minimax · Choose a generation modality

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L464) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L520)

**多模态模型选型**　渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#minimax`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Require 12 seconds** and check for **Limit exceeded**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check 12 s shot**. Look for **4 s short**.
3. Use **Hide shot check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-minimax) · [Profile](../../../profiles/ai/minimax.md) · [All UX specs](../../README.md#ai)
