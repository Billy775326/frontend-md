# Ramp · Resolve missing receipts

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md)

**缺失凭据补交** — 亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — One uploader for unrelated expenses · 上传区域无法区分费用归属

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Ramp · One uploader for unrelated expenses](../../docs/gallery/ramp-before.png) | ![Ramp · Retry hotel](../../docs/gallery/ramp-ui.png) | ![Ramp · Hotel receipt attached](../../docs/gallery/ramp-ux.png) |

**Try · 试一试**　`Retry hotel` → `Hotel receipt attached`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-finance)

<!-- gallery:end -->

## Visual evidence

Neutral stone surfaces and one acid-lime action give a queue a clear next step.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L350) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L412)

## Proposed interaction

Filter expenses missing evidence and attach a receipt to the selected charge. Show upload progress within that record.

## Trade-off

A single undifferentiated upload area risks attaching files to the wrong expense.

## Acceptance case

Start two uploads, fail one and retry it. Only the intended record changes.
