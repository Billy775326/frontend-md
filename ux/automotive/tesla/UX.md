# Tesla · Resume a vehicle configuration

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L160) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L83)

**车辆配置续选**　全屏展台固定简短摘要，回到首步修改后保留兼容的后续选择。

## Design fit

A full-viewport showroom image and sparse interface keep focus on one configuration step.

Anchor a compact summary beside the next step. Provide direct links back to earlier choices without restarting.

**Trade-off** — A single forward-only sequence makes late corrections expensive.

## Change one build step

Keep a compact build receipt within reach of the paint step. Refresh only the changed finish on confirmation and retain seating and range.

Track compatibility by option ID. A paint change must preserve seating and range when possible. Identify any required resets before applying them and return to the edited step on failure.

**交互取舍**　选漆时可以随时核对配置单，确认后只更新车漆，座位和续航保持原选项。

## Acceptance

Return to the first choice from review, change it and verify compatible later options survive.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#tesla`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Edit finish** and check for **Finish options**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review selections**. Look for **Cabin · Five seats**.
3. Use **Close receipt** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-tesla) · [Profile](../../../profiles/automotive/tesla.md) · [All UX specs](../../README.md#automotive)
