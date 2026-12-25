# Expo · Distribute a test build

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md?plain=1#L358) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md?plain=1#L408)

**给参与者的任务**　测试员临时换成 Android 手机。把适用于新设备的内测信息整理好，核对构建号和链接。

## 测试构建分发 · User decision

A tester preparing a device handoff needs the link to match the selected platform and internal channel.

**体验目标**　白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。

## Journey · 操作路径

**试走路径**　先准备 iOS 测试信息，切到 Android，核对构建号和链接，再切回。

`Prepare tester note` → `Android` → `iOS`

After **Android** look for `Internal · Android` · After **iOS** look for `Internal · iOS`.

## Transfer and evaluation · 迁移与验证

For a beta download include the distribution track. Compare what was shared with the device in hand.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep the QR code and text link under one platform heading. A private build should reveal its access requirement before offering either route.

扫码与链接共用平台选择，私有构建先说明权限。

## Design preservation · 视觉保护

Sky-blue gradients introduce a white surface with distinct ecosystem tiles.

Group builds by platform, with version and channel beside each install target. Offer a text link alongside any scan code.

**Trade-off** — One global install link hides platform differences.

## Prevent stale handoffs

Derive a tester handoff from the active build. Always include platform and channel with the link to prevent cross-device mixups.

Regenerate link and scan code together on platform change. If a build is missing, remove both targets and name the required platform. Show a selectable link beneath the scan target.

**交互取舍**　按平台生成测试交接信息，切换系统时同时更新构建号和下载地址。

## Acceptance

Switch platform and confirm both the code and link resolve to the newly labeled build.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#expo`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Android** and check for **Build A-28**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare tester note**. Look for **Internal · iOS**.
3. Use **Discard note** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-expo) · [Profile](../../../profiles/developer-tools/expo.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
