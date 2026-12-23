# Expo · Distribute a test build

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md)

**测试构建分发** — 白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — No build or platform identity · 安装入口缺少平台和版本

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Expo · No build or platform identity](../../docs/gallery/expo-before.png) | ![Expo · Android](../../docs/gallery/expo-ui.png) | ![Expo · Build A-28](../../docs/gallery/expo-ux.png) |

**Try · 试一试**　`Android` → `Build A-28`

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

<!-- gallery:end -->

## Visual evidence

Sky-blue gradients introduce a white surface with distinct ecosystem tiles.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md?plain=1#L358) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md?plain=1#L408)

## Proposed interaction

Group builds by platform, with version and channel beside each install target. Offer a text link alongside any scan code.

## Trade-off

One global install link hides platform differences.

## Acceptance case

Switch platform and confirm both the code and link resolve to the newly labeled build.
