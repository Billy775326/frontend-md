# Mercury · Review incoming invoices

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L391) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L459)

**待处理发票审核**　浅色区并排发票和识别结果，字段定位原文，更正时保留原件。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mercury`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Correct reference** and check for **Reference matched**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Magnify first character**. Look for **Scan · B**.
3. Use **Fit reference** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mercury) · [Profile](../../../profiles/finance/mercury.md) · [All UX specs](../../README.md#finance)
