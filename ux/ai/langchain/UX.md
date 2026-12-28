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

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Keep the run, parent and span together when copying a reference. A repeated tool name or its position after sorting cannot identify the invocation. For a multi-parent workflow, record the selected edge too. See [local visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/langchain/DESIGN.md).

复制时同时保留运行、父级和调用标识。同名工具排序后仍按原标识定位。多父节点的流程还应保留来自哪条路径。

## Design preservation · 视觉保护

An ice-blue graph and timeline stand out on near-black surfaces. Mono labels carry technical identities.

Link graph nodes to timed steps. Selecting one step should reveal its input, output and parent span without replacing the trace.

**Trade-off** — A graph alone makes repeated calls to the same tool difficult to distinguish.

## Trace by span ID

Bind each trace node to its measured duration. Show the three calls on one scale with the selected span and parent still identifiable.

A slow call should stay selected through timeline sorting. On narrow screens show the parent path, then the selected input, duration and output. When payload access is restricted, retain timings and identify the omitted field.

**交互取舍**　三次同名搜索用统一时间尺度比较，选中节点后沿父调用查看输入与结果。

## Diagnose and hand off · 排查与交接

1. Select a numbered search to read its input and result. Its number stays tied to the original call order. The baseline shows one duration at a time and copies the span ID.
2. In the UX example, **Plot call times** shows all durations on a shared zero-based scale. **Slowest first** changes the display order only. **Select slowest** changes the selection. Arrow keys follow the visible order. Home and End reach its boundaries.
3. **Inspect span** focuses the selected heading. **Back to graph** returns focus to the matching node. Opening run details, changing order or collapsing timings preserves the selected span. Escape closes the open JSON view before collapsing timings.
4. **Copy reference** includes run, parent, span, original call name and duration. If clipboard access fails, select that same text for manual copying. Clear the old confirmation on selection changes.
5. The ticket search omits its restricted result body from the fixture, JSON view and download. Keep its duration and count available. The local example exercises display behavior. A connected service must withhold restricted fields before sending a response.

The three search durations add up to 618 ms. The routes call takes 415 ms, about 67% of that sum. This figure alone cannot establish the elapsed run time or the critical path. The sample has no start timestamps.

先按同一标尺比较三次搜索。按耗时重排时保持原始编号和选中项，只有主动选择才切换调用。查看详情后可原路返回。工单交接只复制定位信息，受限正文不会出现在文件中。三次搜索用时合计 618 毫秒，不能由此推断整轮执行耗时。

## Acceptance

Select the second of three calls with identical names. Graph, time and details all identify the same span.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#langchain`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Search 02** and check for **span_b2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Plot call times**. Look for **415 ms**.
3. Use **Collapse timings** to reverse the change. Repeat with the keyboard and on a phone.
4. Reopen timings, choose **Search 03** and sort by duration. Confirm 81 ms and eight hits remain visible, with the ticket details withheld. Check the downloaded JSON.
5. Select the slowest call and copy the reference. Verify `run_084 / planner_9 / span_b2 / Search 02 / 415 ms`. Ask a teammate to locate it without relying on the row number.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-langchain) · [Profile](../../../profiles/ai/langchain.md) · [All UX specs](../../README.md#ai)

[Visual states](DESIGN.md) · [Offline controls](../../../tests/langchain.mjs) · [Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
