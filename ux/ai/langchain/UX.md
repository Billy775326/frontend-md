# LangChain · Trace an agent run

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L492) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L554)

**智能体执行追踪**　深色节点图联动时间线，按调用标识定位重复步骤，保留父级上下文。

## Design fit

An ice-blue graph and timeline stand out on near-black surfaces. Mono labels carry technical identities.

Link graph nodes to timed steps. Selecting one step should reveal its input, output and parent span without replacing the trace.

**Trade-off** — A graph alone makes repeated calls to the same tool difficult to distinguish.

## Trace by span ID

Bind each trace node to its measured duration. Show the three calls on one scale with the selected span and parent still identifiable.

A slow call should stay selected through timeline sorting. On narrow screens show the parent path, then the selected input, duration and output. When payload access is restricted, retain timings and identify the omitted field.

**交互取舍**　三次同名搜索用统一时间尺度比较，选中节点后沿父调用查看输入与结果。

## Acceptance

Select the second of three calls with identical names. Graph, time and details all identify the same span.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#langchain`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Search 02** and check for **span_b2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Plot call times**. Look for **415 ms**.
3. Use **Collapse timings** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-langchain) · [Profile](../../../profiles/ai/langchain.md) · [All UX specs](../../README.md#ai)
