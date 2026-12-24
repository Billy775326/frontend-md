# Mercury · Review incoming invoices

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md)

**待处理发票审核** — 浅色区并排发票和识别结果，字段定位原文，更正时保留原件。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/mercury/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mercury) · [Run locally · 离线试用](../../examples/gallery/README.md)

A bookkeeper comparing an OCR result to an invoice needs to fix just the first character.

**Same action · 同一步操作**　`Correct reference` → `Reference matched`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mercury · DESIGN.md](../../docs/gallery/mercury-design.png)](../../docs/gallery/mercury-design.png) | [![Mercury · DESIGN.md + UX.md](../../docs/gallery/mercury-design-ux.png)](../../docs/gallery/mercury-design-ux.png) |

Isolate the ambiguous first glyph at document scale. Refresh only the extracted character after correction, preserving the original scan. 把原件与识别值容易混淆的首字符放大核对，更正只影响识别侧。

### Try it · 试一试

**给参与者的任务**　扫描件和识别结果在首字符上有出入。校正后指出哪些数据改变，原件是否保留。

**试走路径**　放大首字符，更正编号，再撤销并核对扫描件保持原样。

`Magnify first character` → `Correct reference` → `Undo correction`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Magnify first character` → `Scan · B`　·　Undo / 返回　`Fit reference`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L717) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L67) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L97) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L49)

</details>

<!-- gallery:end -->

## Visual evidence

Deep violet framing transitions into pale detail surfaces suited to reading documents.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L391) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mercury/DESIGN.md?plain=1#L459)

## Proposed interaction

Put the invoice beside extracted values, with a link from each field to its source line.

## Trade-off

A summary total alone cannot expose a misread reference.

## Acceptance case

Correct one extracted value and confirm the source image and other fields remain unchanged.
