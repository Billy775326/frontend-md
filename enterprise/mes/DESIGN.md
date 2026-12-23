# MES · Production reporting · 工序报工

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

**Audience · 使用者**　Field · 现场作业

## Visual hierarchy · 视觉层级

Treat the dark station as a counter. Anchor work order and shift above the progress track. Use large monospace counts in separate good and reject inputs. Let the projected totals follow the controls.

深底 #17202a，薄荷色 #62e4cb 标识进度和主动作，琥珀文字提示错误。32px 等宽计数，触控高度至少 56px。小屏纵向排列两个输入，始终显示工单和合格、不合格两个口径。

## Implementation · 组件与布局

Use the `.mes` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[GOV.UK · Check answers](https://design-system.service.gov.uk/patterns/check-answers/). The palette and layout are original proposals.

**Same step · 截图节点**　20 good, 2 rejected, Burr selected

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![MES · DESIGN.md](design.png) | ![MES · DESIGN.md + UX.md](design-ux.png) |

A live projection distinguishes processed and accepted totals. 录入中区分累计加工与合格数。
