# Renault · Build a compatible option set

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md)

**选装组合配置** — 黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1053) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L56)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Renault · DESIGN.md](../../docs/gallery/renault-design.png)](../../docs/gallery/renault-design.png) | [![Renault · DESIGN.md + UX.md](../../docs/gallery/renault-design-ux.png)](../../docs/gallery/renault-design-ux.png) |

Enlarge an image, then press Esc. Check that the current options and focus survive the preview. 点开商品图，按 Esc 关闭，核对当前选项和焦点是否保留。

**Try · 试一试**　`Choose touring` → `Replace sport wheels?`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-renault)

<!-- gallery:end -->

## Visual evidence

A black-and-white base with sharp yellow emphasis gives selected packages a distinct signal.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L380) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L435)

## Proposed interaction

Show dependencies next to each package and preview any displaced options before accepting a change.

## Trade-off

Silently deselecting incompatible extras makes the summary unpredictable.

## Acceptance case

Choose conflicting packages and cancel the replacement. The earlier configuration remains unchanged.
