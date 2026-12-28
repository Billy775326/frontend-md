# LangChain · Travel planner trace

[Upstream reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md) · [Interaction rules](UX.md) · [Styles](../../../examples/gallery/langchain.css) · [Control tests](../../../tests/langchain.mjs)

Both versions borrow the dark canvas, ice band, fine blue wiring, dot-matrix wave and light display type from the reference. The trace layout, timing bars, comparison controls and inspector states are local decisions for this sample.

两版沿用深色画布、冰蓝分区、细蓝色连线、点阵波形和轻字重标题。本页补充追踪图、耗时比较与调用详情的视觉状态。

## Information hierarchy · 信息层级

Keep the run name and request above the graph. Use the near-black `#030710` canvas for relationships and the light `#f2faff` band for reading individual payloads. Set headings in a light sans with tight tracking. Reserve monospace type for IDs, controls, durations and JSON. Use the local system font stacks in the stylesheet. A dotted wave is decorative and carries no timing information.

运行名称和请求位于节点图上方。深底展示调用关系，浅底用于阅读输入和结果。标题用轻字重无衬线字体，调用标识、控件、耗时与 JSON 使用等宽字体。点阵波形仅为装饰。

## Control states · 控件状态

| Surface | Cues |
| --- | --- |
| Header | Fine steel border and 7 px corners. Run details is outlined and Export JSON uses ice fill. The export message sits below the header. Offline details use a dark outlined dialog over a dim backdrop. The gallery uses its reference page. |
| Graph | Keep the parent and result endpoints pale. Dark search nodes have a magnifier, number and topic. Selection changes the fill to ice and the icon to a check. The UX view emphasizes the active branch with a solid bright line. Keep other desktop paths dashed. |
| Timing | Collapsed comparison uses a narrow duration mark under each node. Expanded comparison adds numeric times, a common scale and thicker bars. The active ordering uses ice fill and the other option keeps an outline. The disclosure arrow points up while expanded. |
| Selection | Beneath the graph, show the selected ID and duration beside the jump controls. In the light band, keep the full identifier path in separate code chips. Pair the clock with a numeric duration. Keep the relative duration explanation in plain text. |
| Payload | White input and output surfaces use an 18 px radius and pale gradient hairline. Restricted results retain the count, with a lock and a text explanation. Expanded JSON uses wrapped ice text on navy. The active trigger has a light blue background. |
| Copy | Use a dark button on ice. Busy state has a progress cursor and text. Success names the copied value. Clipboard failure shows a selectable text field on navy. |
| Focus | Keep a separate 2 px white outline on dark surfaces and a blue outline on light ones. Hover darkens outlined surfaces and pressed states deepen the fill. Selection stays visible when the focus moves. |

选中节点用浅色填充和勾号标记，焦点描边独立显示。展开后给出毫秒数和共用标尺。排序高亮与节点选中状态分开。受限结果保留命中数，配锁图标和文字说明。复制失败时显示可选文本。

## Narrow layouts · 窄屏

At 768 px and below, place Planner above the three searches and Results below. Connect siblings to separate incoming and outgoing rails. Keep input above output. At 585 px and below, stack the header tools below the wordmark. Below 411 px, reserve space for the call number and duration in the expanded plot. Keep the topic in the inspector. All controls have at least 44 px of height.

窄屏用两条分支线表示同一父调用下的三个搜索，防止误读为串行步骤。详情区先展示调用路径和耗时，再列输入与输出。极窄屏展开计时时优先保留序号和时长，详情仍显示搜索主题。
