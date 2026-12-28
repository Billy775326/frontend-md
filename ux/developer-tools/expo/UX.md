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

Hand a tester an iOS build ID and then switch devices. Ask which team can use the new link and which build the tester actually has. Count incorrect handoffs and cases where an unavailable package looks ready. For public distribution, replace internal access guidance with the store and release track.

先提供 iOS 构建号，再请测试员换设备。观察交接人能否区分新链接的适用团队和设备上的实际构建。记录错误交接和把缺包当作可用的情况。公开分发应标明应用商店和发布渠道。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep the QR code and text link under one platform heading. A private build should reveal its access requirement before offering either route. See [device and channel states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/expo/DESIGN.md).

扫码与链接共用平台选择，私有构建先说明权限。

## Design preservation · 视觉保护

Sky-blue gradients introduce a white surface with distinct ecosystem tiles.

Group builds by platform, with version and channel beside each install target. Offer a text link alongside any scan code.

**Trade-off** — One global install link hides platform differences.

## Prevent stale handoffs

Derive a tester handoff from the active build. Always include platform and channel with the link to prevent cross-device mixups.

Regenerate link and scan code together on platform change. If a build is missing, remove both targets and name the required platform. Show a selectable link beneath the scan target.

**交互取舍**　按平台生成测试交接信息，切换系统时同时更新构建号和下载地址。

## Check a device handoff · 核对测试交接

[Atlas 3.4](../../../examples/gallery/expo.js) has three fictional packages. Both editions encode the same sample addresses in the QR and selectable field. A scan identifies a sample URL. No package is hosted, installed or sent.

| Selection | Build | Intended access |
| --- | --- | --- |
| Internal / iOS | I-12 | Mobile team |
| Internal / Android | A-28 | Mobile team |
| Candidate / iOS | I-14 | Release team |
| Candidate / Android | Unavailable | Switch to Internal or choose iOS |

两版示例共用三个虚构构建。二维码与可选地址指向相同的示例 URL。页面不托管、安装或发送测试包。内测渠道供移动团队使用，候选渠道仅供发布团队的 iOS 设备使用。

1. Choose the device directly or use Left, Right, Home and End on platform buttons. Focus stays on the selected device. Open Channel to inspect access. The checked radio is tentative until Apply channel. Cancel and Escape restore the prior selection and focus. Clicking away discards the draft.
2. Update the name, access, link and QR together. Select link selects the full URL for manual copying. A missing package removes both targets. Recovery keeps Android selected, switches to Internal and focuses the available build.
3. The enhanced note follows the current selection. Keep the ID reported by the tester across changes. Ignore surrounding whitespace and case. A mismatch or unknown ID hides the download until the ID is corrected or cleared. An empty field means the device is unverified. Matching text cannot establish membership or authorize installation.
4. With no package, pause an open note and remove its old contents. Discarding it moves focus to recovery. After a valid selection, rebuild a paused note from the new record. A downloaded text file is a snapshot and stays unchanged.

**操作与恢复**

1. 点击平台或使用方向键、Home、End 切换设备。焦点跟随设备。渠道面板内先暂选，再应用。取消和 Escape 恢复原选择与焦点，点击外部放弃暂选。
2. 名称、权限、链接和二维码同时更新。选择链接后可手动复制完整地址。缺包时撤下两个入口。恢复操作保留 Android，切到内测并聚焦可用构建。
3. 增强版交接说明跟随当前构建，保留测试员报告的编号，忽略首尾空格和大小写。未知或不匹配时隐藏下载，直到更正或清空。留空表示未核对。编号一致不代表具有安装权限。
4. 缺包时暂停已打开的说明并清除旧内容。丢弃说明后聚焦恢复操作。重新选择有效构建时，按新记录生成说明。已下载的文件保持原样。

## Acceptance

Switch platform and confirm both the code and link resolve to the newly labeled build. The [browser test](../../../tests/expo.mjs) decodes a screenshot of each symbol. Prepare I-12, enter its ID and select Android. Check that A-28 replaces the link and the previous ID stops the download. Correct the ID, verify the text file and check Candidate on Android for stale URLs.

用截图解码核对三个构建。准备 I-12 并填入编号，切换 Android，确认链接改为 A-28 且旧编号阻止下载。改正后核对文件，再切到缺包的 Android 候选渠道，检查旧链接已撤下。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#expo`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Android** and check for **Build A-28**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare tester note**. Look for **Internal · iOS**.
3. Use **Discard note** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-expo) · [Profile](../../../profiles/developer-tools/expo.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
