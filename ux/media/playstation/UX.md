# PlayStation · Check game edition contents

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/playstation/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/playstation/DESIGN.md?plain=1#L412) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/playstation/DESIGN.md?plain=1#L469)

**给参与者的任务**　给上一代主机选版本。哪些内容能用，哪些即使选更贵的版本也无法使用？

## 游戏版本内容核对 · User decision

A returning player wants to know whether a premium edition includes usable content on an older console.

**体验目标**　明暗章节间集中对齐平台和版本内容，切换平台解释不可用附加项。

## Journey · 操作路径

**试走路径**　只看版本差别，换成旧主机，核对扩展支持情况，再切回。

`Edition differences` → `Previous console` → `Current console`

After **Previous console** look for `Expansion unavailable`.

## Transfer and evaluation · 迁移与验证

Ask someone to save Deluxe, switch to an older console and explain what the additional $10 buys there. Check whether they can recover the saved plan after canceling a change. For software bundles, evaluate each feature against the target host.

请参与者保存 Deluxe，然后切换至旧主机，说明多花 10 美元能得到什么。观察取消修改后能否找回已保存的选择。用于软件套件时，逐项核对目标平台的兼容性。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep both platforms above the same content rows. Use a reversible difference filter for shared features. With many editions, let people shortlist two before comparing. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/playstation/DESIGN.md).

在同一组内容上方并列两代主机。允许隐藏和恢复共同内容。版本过多时可先挑选两款再比较。

## Design preservation · 视觉保护

Black, white and saturated blue chapters separate atmosphere from product detail.

Use one comparison chapter for platform, included content and upgrade conditions. Keep the chosen edition beside the next action.

**Trade-off** — Separate trailers for each edition cannot expose content differences efficiently.

## Show edition restrictions

Let a buyer focus on edition differences. Preserve hardware selection and explain when the extra content cannot run.

Evaluate each entitlement for the chosen hardware. If a platform change removes content, flag the affected add-on before confirmation. Keep the edition and hardware visible on a phone.

**交互取舍**　比较版本时隐藏相同内容，切换旧主机后不能把不兼容扩展算成增值内容。

## Cloudbreak Reach · 版本与主机

1. The fictional Core edition costs $39 and includes the base game and offline flight. Deluxe adds North Ridge for $10 more. Its six extra flights require the current console.
2. In UX, hide the shared rows without clearing either selection. Show how many features are playable and what the extra cost unlocks. The previous console supports two of three Deluxe features and gains no flights over Core.
3. If Deluxe is selected when the console changes, retain the selection and block review. Let the player switch to Core explicitly or return to the current console. Never replace a saved choice on a platform change.
4. Review the hardware, price and playable contents. Cancel or Escape keeps the earlier choice. Confirm to save or replace it for this visit. Restore copies it back to the controls. Clear removes the saved choice only. No purchase is made.

### 中文操作规则

1. 虚构的 Core 版售价 39 美元，包含本体和离线飞行。Deluxe 贵 10 美元，增加 North Ridge 扩展，六条新航线需当前代主机。
2. UX 版可隐藏共同内容，保留主机和版本选择。列出可用项数及差价收益。旧主机支持 Deluxe 三项中的两项，相比 Core 不增加可用航线。
3. 已选 Deluxe 时改用旧主机，保留选择但阻止核对。允许主动切换 Core 或返回当前代主机。切换主机不覆盖已保存的方案。
4. 核对主机、价格和可玩内容。取消或按 Escape 保留旧方案。确认后仅在本次访问中保存或替换。恢复时回填原选择，清除时只移除已保存方案。不会发生购买。

[Example · 示例实现](../../../examples/gallery/playstation.js) · [Browser checks · 浏览器验证](../../../tests/playstation.mjs)

## Acceptance

Change platform and confirm unavailable editions and their add-ons are explained.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#playstation`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Previous console** and check for **Expansion unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Edition differences**. Look for **Expansion only**.
3. Use **Full contents** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-playstation) · [Profile](../../../profiles/media/playstation.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
