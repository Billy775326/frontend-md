# ADMIN · Scoped access · 管理员授权与审计

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

**Audience · 使用者**　Administration · 系统管理

## Visual hierarchy · 视觉层级

Keep the actor in the dark header and the target identity in a separate row. Use a before/after capability matrix for confirmation. Place audit records beneath the effective access check.

#13243c 顶栏显示操作者范围，U-032 始终表示授权对象。#334c98 标识确认操作。允许和拒绝用完整文字。窄屏先显示授权状态，再显示模拟访问和日志。

## Implementation · 组件与布局

Use the `.admin` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[GOV.UK · Check answers](https://design-system.service.gov.uk/patterns/check-answers/). The palette and layout are original proposals.

**Same step · 截图节点**　Preview East reader for U-032

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![ADMIN · DESIGN.md](design.png) | ![ADMIN · DESIGN.md + UX.md](design-ux.png) |

The preview exposes both unchanged denials and the new read capability. 对照授权前后，库存修改与西仓读取仍拒绝。
