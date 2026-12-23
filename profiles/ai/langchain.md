# LangChain · Trace an agent run

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md)

**智能体执行追踪** — 深色节点图联动时间线，按调用标识定位重复步骤，保留父级上下文。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L85) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L79)

[UX.md · 体验设计与取舍](../../ux/ai/langchain/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L137)

An agent maintainer needs the slow invocation among three searches with the same display name.

**给参与者的任务**　三次同名搜索里，哪次拖慢了这轮规划？给出能让同事定位到同一次调用的信息。

**试走路径**　展开计时，定位第二次搜索，换到第三次再回来，核对调用标识和父级。

Both images follow **Search 02**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L75)　`Plot call times` → `Search 02` → `Search 03` → `Search 02`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![LangChain · DESIGN.md](../../docs/gallery/langchain-design.png)](../../docs/gallery/langchain-design.png) | [![LangChain · DESIGN.md + UX.md](../../docs/gallery/langchain-design-ux.png)](../../docs/gallery/langchain-design-ux.png) |

**UX.md**　`Plot call times` → `415 ms`　·　Undo / 返回　`Collapse timings`

Bind each trace node to its measured duration. Show the three calls on one scale with the selected span and parent still identifiable. 三次同名搜索用统一时间尺度比较，选中节点后沿父调用查看输入与结果。

**Try · 试一试**　`Search 02` → `span_b2`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-langchain)

<!-- gallery:end -->

## Visual evidence

An ice-blue graph and timeline stand out on near-black surfaces. Mono labels carry technical identities.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L492) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L554)

## Proposed interaction

Link graph nodes to timed steps. Selecting one step should reveal its input, output and parent span without replacing the trace.

## Trade-off

A graph alone makes repeated calls to the same tool difficult to distinguish.

## Acceptance case

Select the second of three calls with identical names. Graph, time and details all identify the same span.
