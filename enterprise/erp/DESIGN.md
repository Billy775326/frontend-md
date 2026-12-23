# ERP · Invoice matching · 采购三单匹配

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Use an invoice-wide total above a right-aligned line ledger. Keep USD per unit separate from the unmatched amount. The pale blue header belongs to all three records. Reserve rust and a written quantity for an exception.

海军蓝单据栏 #173354 固定业务身份，#075bb7 指向凭证。行号与品名左对齐，数量和单价右对齐。筛选后总金额仍代表整单，单独显示行数。窄屏优先让明细表内部横向滚动，保留单号和凭证入口。

## Implementation · 组件与布局

Use the `.erp` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Carbon · Data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines). The palette and layout are original proposals.

**Same step · 截图节点**　Exceptions only · INV-408

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![ERP · DESIGN.md](design.png) | ![ERP · DESIGN.md + UX.md](design-ux.png) |

Unmatched units and their value stay beside line 02. 同一差异行显示 4 件和 96 美元。
