# Clay · Preview data enrichment

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L379) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L426)

**数据补全预览**　彩色卡标记来源，原值与候选并排，只拒绝冲突字段。

## Design fit

Rounded headings, saturated feature cards and playful illustrations distinguish inputs on white.

Give each provider a distinct source card. Show proposed additions beside original values before applying them.

**Trade-off** — Automatic overwrite makes conflicting sources impossible to inspect.

## Merge at field level

Separate missing values from conflicts before applying supplier data. Focus on the conflicting city without discarding the new headcount.

Separate blanks from conflicts and keep the source beside the candidate. On a failed merge retain decisions for untouched fields and flag any newly changed source values.

**交互取舍**　用冲突筛选只看两个不同的城市，保留原城市后仍可核对补齐的人数。

## Acceptance

Return two conflicting values for one field and keep the original without rejecting other additions.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#clay`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Keep original city** and check for **City preserved**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Conflicts only**. Look for **1 conflict**.
3. Use **All fields** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-clay) · [Profile](../../../profiles/creative/clay.md) · [All UX specs](../../README.md#creative)
