# Retool · Bind data to a dashboard

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md?plain=1#L563) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md?plain=1#L634)

**仪表盘数据绑定**　深浅面板并排展示字段与表格预览，映射时标出受影响列。

## Design fit

Charcoal and bone panels with ruled grids provide strong boundaries between tools and output.

Pair a field list with a live table preview. Highlight the column affected by a binding and display sample values.

**Trade-off** — A detached configuration wizard hides mapping mistakes until the end.

## Validate column bindings

Inspect the proposed city mapping by record. Line up both address values and keep the name column stable for verification.

Preview changes with stable record keys and highlight affected columns. If the source disappears, retain the prior mapping and show missing data explicitly. Stack each field with its sample on phones.

**交互取舍**　逐行对照居住和账单城市，切换字段后突出映射结果，姓名列不参与修改。

## Acceptance

Map two similar fields, change one and confirm only its preview column changes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#retool`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Billing city** and check for **Lyon**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare city fields**. Look for **Paris → Lyon**.
3. Use **Show mapped table** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-retool) · [Profile](../../../profiles/developer-tools/retool.md) · [All UX specs](../../README.md#developer-tools)
