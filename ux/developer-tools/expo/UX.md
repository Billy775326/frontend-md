# Expo · Distribute a test build

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md?plain=1#L358) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md?plain=1#L408)

**测试构建分发**　白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#expo`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Android** and check for **Build A-28**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare tester note**. Look for **Internal · iOS**.
3. Use **Discard note** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-expo) · [Profile](../../../profiles/developer-tools/expo.md) · [All UX specs](../../README.md#developer-tools)
