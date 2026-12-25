# WIRED · Read a long feature

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wired/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wired/DESIGN.md?plain=1#L330) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wired/DESIGN.md?plain=1#L391)

**给参与者的任务**　作者说北部线路增长最快。用原始数值验证，再接着读引用该图的段落。

## 长篇专题阅读 · User decision

A reader checking a magazine claim needs to return to the paragraph after consulting raw values.

**体验目标**　黑白杂志标题配章节锚点，放大插图后回到引用段落。

## Journey · 操作路径

**试走路径**　打开图三，核对北区增长，再回到引文段落。

`Open exhibit 3` → `Compare growth` → `Hide growth` → `Return to paragraph`

After **Compare growth** look for `North +13`.

## Transfer and evaluation · 迁移与验证

For a data story keep source units next to the prose. Ask the reader to justify the headline with a value from the exhibit.

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Open a figure from its magazine paragraph and return to that reference. When the same plate is cited twice, track the invoking link separately.

放大插图后回到引用段，同图多引时按触发链接返回。

## Design preservation · 视觉保护

A stark black masthead and narrow display type create a magazine hierarchy on white.

Use a readable body column with section anchors. Place extended captions beside figures with a route back into the argument.

**Trade-off** — Repeated full-width promotion panels interrupt continuity.

## Restore the reading position

Bring the weekly increase into the paragraph. Keep the exhibit reachable for readers who want to verify the subtraction for each corridor.

Place an exhibit link beside the supporting sentence. Provide a data table for keyboard and screen-reader access. Return to the paragraph on dismissal even after text resizing.

**交互取舍**　在原段落核对每周班次增量，展开图表后可对照两条线路的原始年份数据。

## Acceptance

Open a figure from the middle of an article, dismiss it and resume at the referenced paragraph.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#wired`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Open exhibit 3** and check for **Exhibit 3 · Source values**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare growth**. Look for **North +13**.
3. Use **Hide growth** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-wired) · [Profile](../../../profiles/media/wired.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
