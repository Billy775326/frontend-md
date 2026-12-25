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

For receipt capture keep originals immutable. Have someone read the full ID aloud and note letter versus digit substitutions.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Let each extracted field reveal the matching invoice region. On small screens alternate field and crop, keeping the correction draft through both views.

识别字段定位发票原文，窄屏往返保留更正草稿。

## Design preservation · 视觉保护

Deep violet framing transitions into pale detail surfaces suited to reading documents.

Put the invoice beside extracted values, with a link from each field to its source line.

**Trade-off** — A summary total alone cannot expose a misread reference.

## Keep the scan immutable

Isolate the ambiguous first glyph at document scale. Refresh only the extracted character after correction, preserving the original scan.

Link each extracted field to its source region. On phones open the crop immediately below the field. If correction fails retain the edited value and the original reference for review.

**交互取舍**　把原件与识别值容易混淆的首字符放大核对，更正只影响识别侧。

## Acceptance

Correct one extracted value and confirm the source image and other fields remain unchanged.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mercury`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Correct reference** and check for **Reference matched**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Magnify first character**. Look for **Scan · B**.
3. Use **Fit reference** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mercury) · [Profile](../../../profiles/finance/mercury.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
