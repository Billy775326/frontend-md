# Expo · Distribute a test build

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md)

**测试构建分发** — 白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/expo/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-expo) · [Run locally · 离线试用](../../examples/gallery/README.md)

A tester preparing a device handoff needs the link to match the selected platform and internal channel.

**Same action · 同一步操作**　`Android` → `Build A-28`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Expo · DESIGN.md](../../docs/gallery/expo-design.png)](../../docs/gallery/expo-design.png) | [![Expo · DESIGN.md + UX.md](../../docs/gallery/expo-design-ux.png)](../../docs/gallery/expo-design-ux.png) |

Derive a tester handoff from the active build. Always include platform and channel with the link to prevent cross-device mixups. 按平台生成测试交接信息，切换系统时同时更新构建号和下载地址。

### Try it · 试一试

**给参与者的任务**　测试员临时换成 Android 手机。把适用于新设备的内测信息整理好，核对构建号和链接。

**试走路径**　先准备 iOS 测试信息，切到 Android，核对构建号和链接，再切回。

`Prepare tester note` → `Android` → `iOS`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Prepare tester note` → `Internal · iOS`　·　Undo / 返回　`Discard note`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L213) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L22) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L35) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L23)

</details>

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
