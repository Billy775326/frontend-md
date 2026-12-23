# Uber · Confirm a pickup point

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L483)

**上车点确认**　黑白地址栏联动地图与入口，文字选择也能更换上车点。

## Design fit

A black-and-white structure gives location text high priority beside a map.

Keep the pickup label and address visible while the pin moves. Provide a searchable text alternative to dragging.

**Trade-off** — A pin alone cannot distinguish nearby entrances with the same street address.

## Confirm the exact entrance

Offer a textual pickup card keyed to the active gate. Recompute the landmark and direction on entrance change before sharing.

Bind address, gate and marker to one pickup choice. If location permission is missing, keep text selection usable. Ask for review before accepting an updated pickup point.

**交互取舍**　按当前入口生成可读上车说明，切换后同步更新方向、站点和地标。

## Acceptance

Select a different entrance by text and verify both marker and summary update before confirmation.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#uber`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **East entrance** and check for **Gate E**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview pickup note**. Look for **West · Bus stop**.
3. Use **Return to map** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-uber) · [Profile](../../../profiles/media/uber.md) · [All UX specs](../../README.md#media)
