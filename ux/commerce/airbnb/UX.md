# Airbnb · Shortlist accommodation

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md?plain=1#L420) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md?plain=1#L448)

**给参与者的任务**　两人住两晚。请从地图回到刚才的房源，并分清每晚均价和整次住宿费用。

## 住宿候选比较 · User decision

Two guests comparing a short stay need to match a map pin to the total for their dates.

**体验目标**　圆角房源卡联动地图，返回时保留日期、人数和总价。

## Journey · 操作路径

**试走路径**　展开每晚均价，切地图找 12 号房源，再回列表核对人数与两晚总价。

`Show nightly average` → `Map view` → `Return to list`

After **Map view** look for `Pin 12 selected` · After **Return to list** look for `$140`.

## Transfer and evaluation · 迁移与验证

Ask which home is selected and what the group would pay for three nights. If a participant multiplies a rounded nightly figure or loses the unavailable home, revisit the prominence of the total and the return cue. 请参与者指出当前房源与三晚应付总价。若对方用已舍入的均价反推总价或找不到不可住的房源，应调整总价层级和返回提示。

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Let the map pin and rounded listing share one return target. When dates change, refresh the stay total before restoring the price comparison. See [listing, map and stay editor states](https://github.com/Billy775326/frontend-md/blob/main/ux/commerce/airbnb/DESIGN.md).

地图与卡片按房源返回，日期变化重算总价。

## Design preservation · 视觉保护

Soft image cards, a pill search bar and a warm accent put photos and search context together.

Keep dates and guests visible above results. Link a saved card to its map marker and stay total.

**Trade-off** — A map-only picker hides comparable totals and keyboard navigation.

## Preserve the stay

Give both listings the same nightly price basis. Keep the stay total, dates and selected pin together when moving to the map.

Keep dates, guests and selected property synchronized across map and list. If availability changes, retain search criteria and show the affected listing. Offer a text equivalent for every pin.

**交互取舍**　两晚总价旁可切换均价，打开地图后保留日期、人数、选中房源和总价。

## Moving between homes · 切换房源

1. Use a stable home ID across the card, saved heart and pin. Selecting a pin updates the matching property. The UX map keeps both homes available as text controls. Return to list or Escape focuses the chosen home, including an unavailable one.
2. Charge each sample cleaning fee once per stay. For Hill house, two nights at $120 plus $40 cost $280. In the UX version show the average for both homes on request. Divide the full total by nights and round only the displayed average. Three nights cost $400 even though the rounded average is $133.33.
3. Draft dates and guest count together. Cancel or Escape discards both and returns focus to the opener. Applying recalculates both offers without losing the selected home, saved hearts or price preference.
4. At three guests warn in the UX editor that Sunrise loft sleeps two. Once applied, remove its old amount and breakdown from every view. Keep its pin and capacity message. Change guests back to two to restore the current offer. Closing the breakdown restores its price button.
5. Each heart changes the local shortlist independently. The generated photos, lake map and offers are fictional. No booking or account is involved.

### 中文操作规则

1. 房源卡、收藏和地图标记共用稳定的房源编号。选择标记时同步对应房源。体验版地图保留两套房源的文字入口。返回列表或按 Escape 回焦该房源，即使已不可入住。
2. 每次住宿只计一次清洁费。山屋每晚 120 美元，两晚加上 40 美元清洁费共 280 美元。体验版按需同时展示两套含费均价。用总价除以晚数，只对显示的均价舍入。三晚均价为 133.33 美元，总价仍为 400 美元。
3. 日期和人数一起暂存，取消或按 Escape 放弃两项修改并回焦入口。应用后重新计算两套报价，保留选中房源、收藏和均价偏好。
4. 体验版编辑器内加至三人时预告阁楼最多住两人。应用后各视图移除阁楼旧价和明细入口，保留标记与人数限制。调回两人后恢复当前日期的报价。关闭明细后回焦对应总价。
5. 各房源可独立加入或移出本地收藏。生成的房源照片、湖区地图与报价均为虚构，不涉及预订或账号。

[Example · 示例实现](../../../examples/gallery/airbnb.js) · [Browser checks · 浏览器验证](../../../tests/airbnb.mjs)

## Acceptance

Select a marker then return to the list. The same property, dates and total are still in context.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#airbnb`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Map view** and check for **Pin 12 selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show nightly average**. Look for **$140 / night**.
3. Use **Totals only** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-airbnb) · [Profile](../../../profiles/commerce/airbnb.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
