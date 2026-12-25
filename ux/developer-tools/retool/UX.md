# Retool · Bind data to a dashboard

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md?plain=1#L563) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md?plain=1#L634)

**给参与者的任务**　假设把地址来源改成开票地址，两位客户各会显示哪个城市？原数据已经改变了吗？

## 仪表盘数据绑定 · User decision

An operations builder wants to preview the scope of replacing a home address mapping with a billing field.

**体验目标**　深浅面板并排展示字段与表格预览，映射时标出受影响列。

## Journey · 操作路径

**试走路径**　切到开票城市，比较两行映射，再切回家庭城市核对原值。

`Billing city` → `Compare city fields` → `Home city`

After **Compare city fields** look for `Paris → Lyon`.

## Transfer and evaluation · 迁移与验证

For a payroll export preview affected columns before writing. Check whether operators think the source records changed.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Keep the mapping selection facing the highlighted preview column. For a bulk rename, show all collisions before applying the first mapping.

映射与目标列同步高亮，批改前先列重名冲突。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#retool`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Billing city** and check for **Lyon**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare city fields**. Look for **Paris → Lyon**.
3. Use **Show mapped table** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-retool) · [Profile](../../../profiles/developer-tools/retool.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
