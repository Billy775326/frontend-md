# Al Jazeera · Follow a developing story

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md)

**突发事件跟进** — 橙色栏目条标出直播更新，阅读旧消息时先提示条数，主动加载后再插入。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Updates displace the reading position · 新消息挤走正在阅读的段落

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Al Jazeera · Updates displace the reading position](../../docs/gallery/aljazeera-before.png) | ![Al Jazeera · Show 3 updates](../../docs/gallery/aljazeera-ui.png) | ![Al Jazeera · 10:45](../../docs/gallery/aljazeera-ux.png) |

**Try · 试一试**　`Show 3 updates` → `10:45`

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-aljazeera)

<!-- gallery:end -->

## Visual evidence

Dense Roboto headlines sit on white with a single orange section marker.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L397) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L469)

## Proposed interaction

Separate verified updates by timestamp. Offer a new-updates control above the current reading position.

## Trade-off

Prepending live paragraphs automatically can displace the reader mid-sentence.

## Acceptance case

Receive three updates while reading an older entry. They appear above it only on request.
