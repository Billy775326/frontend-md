# LangChain · Trace an agent run

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L492) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L554)

**给参与者的任务**　三次同名搜索里，哪次拖慢了这轮规划？给出能让同事定位到同一次调用的信息。

## 智能体执行追踪 · User decision

An agent maintainer needs the slow invocation among three searches with the same display name.

**体验目标**　深色节点图联动时间线，按调用标识定位重复步骤，保留父级上下文。

## Journey · 操作路径

**试走路径**　展开计时，定位第二次搜索，换到第三次再回来，核对调用标识和父级。

`Plot call times` → `Search 02` → `Search 03` → `Search 02`

After **Search 02** look for `span_b2`.

## Transfer and evaluation · 迁移与验证

A trace of database queries needs transaction IDs too. Have the maintainer quote the exact slow span and record any wrong-parent attribution.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Use the call ancestry to disambiguate repeated node names. When a trace forks, return to the selected invocation before traversing another branch.

重复节点按调用链返回，切分支前定位原调用。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#langchain`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Search 02** and check for **span_b2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Plot call times**. Look for **415 ms**.
3. Use **Collapse timings** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-langchain) · [Profile](../../../profiles/ai/langchain.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
