# BMW M · Explore a circuit lap

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md?plain=1#L329) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md?plain=1#L381)

**赛道圈速分析**　深色赛道图与分段时间联动，选择区段同步定位视频。

## Design fit

White uppercase type over dark motorsport photography highlights event identity.

Keep a track outline beside split times. Selecting a sector seeks the recording and marks the corresponding segment.

**Trade-off** — A looping highlight reel hides exact sector boundaries.

## Align the sector clock

Scrub between sectors using the numbered controls. Put elapsed time beside the selected interval so a driver need not subtract timestamps.

Drive frame and interval from the same lap and sector. If footage is missing, keep timing accessible and identify the missing interval. Provide direct keyboard sector selection.

**交互取舍**　在赛段时间轴上同时核对单段用时和起止时间，换段后更新定位。

## Acceptance

Select sector two by keyboard and verify the timeline, track and split label agree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bmw-m`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Sector 2** and check for **00:34 — 01:02**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show splits**. Look for **34 seconds**.
3. Use **Hide splits** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bmw-m) · [Profile](../../../profiles/automotive/bmw-m.md) · [All UX specs](../../README.md#automotive)
