# Mercury · Review incoming invoices

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L391) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L459)

**给参与者的任务**　扫描件和识别结果在首字符上有出入。校正后指出哪些数据改变，原件是否保留。

## 待处理发票审核 · User decision

A bookkeeper comparing an OCR result to an invoice needs to fix just the first character.

**体验目标**　浅色区并排发票和识别结果，字段定位原文，更正时保留原件。

## Journey · 操作路径

**试走路径**　放大首字符，更正编号，再撤销并核对扫描件保持原样。

`Magnify first character` → `Correct reference` → `Undo correction`

After **Correct reference** look for `Reference matched` · After **Undo correction** look for `Scan · B`.

## Transfer and evaluation · 迁移与验证

Ask the reviewer to identify the single changed character and show the unchanged source amount. If the crop makes the digit 1 look like part of B, or the reviewer believes the scan was edited, revise the magnifier. 请审核人指出改动的字符和原件上未变的金额。如果裁剪让数字 1 看起来像 B 的一部分，或审核人误以为原件被编辑，就调整放大视图。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Let each extracted field reveal the matching invoice region. On small screens alternate field and crop, keeping the correction draft through both views. See [invoice fields, magnification and correction states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/mercury/DESIGN.md).

识别字段定位发票原文，窄屏往返保留更正草稿。

## Design preservation · 视觉保护

Deep violet framing transitions into pale detail surfaces suited to reading documents.

Put the invoice beside extracted values, with a link from each field to its source line.

**Trade-off** — A summary total alone cannot expose a misread reference.

## Keep the scan immutable

Isolate the ambiguous first glyph at document scale. Refresh only the extracted character after correction, preserving the original scan.

Link each extracted field to its source region. On phones open the crop immediately below the field. If correction fails retain the edited value and the original reference for review.

**交互取舍**　把原件与识别值容易混淆的首字符放大核对，更正只影响识别侧。

## Review Scan 19 · 核对第 19 号原件

1. Start with B102 on the sample sheet and 8102 in the extracted record. Keep the suffix 102 fixed. Offer B as an editable suggestion. Require an explicit correction before changing the extracted record.
2. In the UX edition expand Vendor, Total or Reference to show its own crop from the same document. Opening another source replaces the previous one. Magnification isolates the first character beside the current extracted character. Escape closes the open view and restores its trigger.
3. Keep the draft while viewing sources or notes. Return a mismatch to the input with a correction hint. The simulated failure applies to the next valid attempt only. Keep 8102 visible and let the reviewer retry with the draft intact.
4. On success focus Undo correction. Undo restores 8102 and returns focus to the input. Keep the magnifier open if it was open. Verify the document, North Studio and the USD 640 total through both operations.

### 中文操作规则

1. 原件编号为 B102，初始识别值为 8102。后缀 102 固定，首字符建议值 B 可编辑。只有明确提交更正后才改变识别值。
2. 体验版展开供应商、总额或编号时，从同一张原件显示对应区域。打开另一个来源会替换当前区域。放大时并排显示原件首字符和当前识别首字符。按 Escape 关闭展开内容并回焦触发按钮。
3. 查看来源或备注时保留草稿。输入不匹配时提示修正并回焦输入框。模拟失败只影响下一次有效提交。失败后仍显示 8102，保留草稿供重试。
4. 成功后焦点移至撤销按钮。撤销恢复 8102，焦点回到输入框。已打开的放大视图保持展开。两次操作后都核对原件、供应商 North Studio 和 640 美元总额。

[Example · 示例实现](../../../examples/gallery/mercury.js) · [Browser checks · 浏览器验证](../../../tests/mercury.mjs)

## Acceptance

Correct one extracted value and confirm the source image and other fields remain unchanged.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mercury`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Correct reference** and check for **Reference matched**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Magnify first character**. Look for **Scan · B**.
3. Use **Fit reference** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mercury) · [Profile](../../../profiles/finance/mercury.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
