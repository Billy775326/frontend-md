# Renault · Build a compatible option set

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md)

**选装组合配置** — 黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Option replacement has no warning · 套件替换没有冲突提示

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Renault · Option replacement has no warning](../../docs/gallery/renault-before.png) | ![Renault · Choose touring](../../docs/gallery/renault-ui.png) | ![Renault · Replace sport wheels?](../../docs/gallery/renault-ux.png) |

**Try · 试一试**　`Choose touring` → `Replace sport wheels?`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-automotive)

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
