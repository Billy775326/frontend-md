# OA · Return for revision · 串行审批与退回

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Give the request a central document column, serif prose and a short ordered route. Put the revision note beneath attachments and the return decision after the note.

纸张色 #fffcf7、酒红色 #87384a 和横线组织公文。申请内容以 19px 衬线体阅读，意见框和按钮采用系统字体。窄屏把横向审批链改为有序列表。

## Implementation · 组件与布局

Use the `.oa` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[GOV.UK · Check answers](https://design-system.service.gov.uk/patterns/check-answers/). The palette and layout are original proposals.

**Same step · 截图节点**　Add an agenda request to the revision note

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![OA · DESIGN.md](design.png) | ![OA · DESIGN.md + UX.md](design-ux.png) |

The helper appends one request and identifies the next recipient. 快捷补充意见并说明下一位处理人。
