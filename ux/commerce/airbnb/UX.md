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

In rental search keep mandatory fees in the trip total. Ask which number covers the full stay.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Let the map pin and rounded listing share one return target. When dates change, refresh the stay total before restoring the price comparison.

地图与卡片按房源返回，日期变化重算总价。

## Design preservation · 视觉保护

Soft image cards, a pill search bar and a warm accent put photos and search context together.

Keep dates and guests visible above results. Link a saved card to its map marker and stay total.

**Trade-off** — A map-only picker hides comparable totals and keyboard navigation.

## Preserve the stay

Give both listings the same nightly price basis. Keep the stay total, dates and selected pin together when moving to the map.

Keep dates, guests and selected property synchronized across map and list. If availability changes, retain search criteria and show the affected listing. Offer a text equivalent for every pin.

**交互取舍**　两晚总价旁可切换均价，打开地图后保留日期、人数、选中房源和总价。

## Acceptance

Select a marker then return to the list. The same property, dates and total are still in context.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#airbnb`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Map view** and check for **Pin 12 selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show nightly average**. Look for **$140 / night**.
3. Use **Totals only** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-airbnb) · [Profile](../../../profiles/commerce/airbnb.md) · [All UX specs](../../README.md#commerce)

[Interaction path](../../../examples/gallery/routes/commerce.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
