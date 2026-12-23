# Airbnb · Shortlist accommodation

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md?plain=1#L420) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md?plain=1#L448)

**住宿候选比较**　圆角房源卡联动地图，返回时保留日期、人数和总价。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#airbnb`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Map view** and check for **Pin 12 selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show nightly average**. Look for **$140 / night**.
3. Use **Totals only** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-airbnb) · [Profile](../../../profiles/commerce/airbnb.md) · [All UX specs](../../README.md#commerce)
