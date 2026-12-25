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

For software bundles check host compatibility before upselling. Ask what remains playable without the expansion.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep platform choice above the edition contents across light and dark sections. Flag unavailable add-ons before carrying an edition to a new platform.

平台切换后先说明不可用附加项，再沿用版本。

## Design preservation · 视觉保护

Black, white and saturated blue chapters separate atmosphere from product detail.

Use one comparison chapter for platform, included content and upgrade conditions. Keep the chosen edition beside the next action.

**Trade-off** — Separate trailers for each edition cannot expose content differences efficiently.

## Show edition restrictions

Let a buyer focus on edition differences. Preserve hardware selection and explain when the extra content cannot run.

Evaluate each entitlement for the chosen hardware. If a platform change removes content, flag the affected add-on before confirmation. Keep the edition and hardware visible on a phone.

**交互取舍**　比较版本时隐藏相同内容，切换旧主机后不能把不兼容扩展算成增值内容。

## Acceptance

Change platform and confirm unavailable editions and their add-ons are explained.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#playstation`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Previous console** and check for **Expansion unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Edition differences**. Look for **Expansion only**.
3. Use **Full contents** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-playstation) · [Profile](../../../profiles/media/playstation.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
