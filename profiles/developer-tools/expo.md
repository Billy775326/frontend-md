# Expo · Distribute a test build

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md)

**测试构建分发** — 白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L213) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L22)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Expo · DESIGN.md](../../docs/gallery/expo-design.png)](../../docs/gallery/expo-design.png) | [![Expo · DESIGN.md + UX.md](../../docs/gallery/expo-design-ux.png)](../../docs/gallery/expo-design-ux.png) |

Check conditions before acting. Show the result beside the same requirements. 先核对操作条件，执行后可回看相同条件。

**Try · 试一试**　`Android` → `Build A-28`

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-expo)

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
