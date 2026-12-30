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

Ask readers to verify which corridor added more trains and continue the sentence after their chosen citation. Count wrong returns separately from errors in the subtraction. A static appendix is enough if the figure is cited only once at the end.

请读者验证哪条线路增加的班次更多，并从所选引文后继续阅读。把返回位置错误和计算错误分别记录。若仅在文末引用一次，静态附录即可。

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Tie the figure to the invoking citation, including a second mention of the same table. Retain a separate focus target for the enlargement. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/wired/DESIGN.md).

将图表绑定到实际触发它的引文，同一张表的第二处引用单独定位。放大层保留独立的返回焦点。

## Design preservation · 视觉保护

A stark black masthead and narrow display type create a magazine hierarchy on white.

Use a readable body column with section anchors. Place extended captions beside figures with a route back into the argument.

**Trade-off** — Repeated full-width promotion panels interrupt continuity.

## Restore the reading position

Bring the weekly increase into the paragraph. Keep the exhibit reachable for readers who want to verify the subtraction for each corridor.

Place an exhibit link beside the supporting sentence. Provide a data table for keyboard and screen-reader access. Return to the paragraph on dismissal even after text resizing.

**交互取舍**　在原段落核对每周班次增量，展开图表后可对照两条线路的原始年份数据。

## Verify a claim and resume · 核实数字并续读

1. Section controls focus the corresponding heading. Back to sections returns to the first control. Text size applies to the body, the exhibit and its enlargement together.
2. Either citation opens the same inline exhibit after its own paragraph. Switching citations relocates that single figure. Keep 2024 and 2025 weekly departures available in a table with row and column headers.
3. Compare growth shows the difference in weekly departures at the citation. Derive it from the same records as the chart. North adds 13 and West adds 4. The figures describe departure frequency, not capacity.
4. Close the enlargement or press Escape once to return to Enlarge exhibit. Return to paragraph, a second Escape or the active citation closes the inline exhibit and focuses that citation even after reflow.

### 中文操作规则

1. 章节控件聚焦对应标题。返回章节时聚焦首个控件。正文、行内图表和放大层共用字号设置。
2. 两处引用均在各自段落后打开同一张图。切换引用时移动现有图表。表格用行列标题标出 2024、2025 两年的每周班次。
3. 在引文旁用绘图的同一组数据计算每周增量。北线增加 13 班，西线增加 4 班。此处衡量发车频次，不能据此推算载客量。
4. 关闭放大层或按一次 Escape 后聚焦放大入口。返回段落、再按 Escape 或再次点击当前引文均收起行内图。即使字号或宽度改变也回到该引文。

[Example · 示例实现](../../../examples/gallery/wired.js) · [Browser checks · 浏览器验证](../../../tests/wired.mjs)

## Acceptance

Open a figure from the middle of an article, dismiss it and resume at the referenced paragraph.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#wired`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Open exhibit 3** and check for **Exhibit 3 · Source values**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare growth**. Look for **North +13**.
3. Use **Hide growth** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-wired) · [Profile](../../../profiles/media/wired.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
