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

Ask the builder to switch to Billing city, include the extra records and reverse their order. Can they explain why Sam and Cam need different treatment and which source rows were written? If a missing field is mistaken for a blank value, revise the warning and fallback labels. 请切换到开票城市，加入额外样本并倒序。询问 Sam 与 Cam 为何处理不同，以及哪些源记录已被写入。若参与者混淆字段缺失与值为空，应调整警告和回退说明。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Keep the mapping selection facing the highlighted preview column. For a bulk rename, show all collisions before applying the first mapping. See [mapping states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/retool/DESIGN.md).

映射与目标列同步高亮，批改前先列重名冲突。

## Design preservation · 视觉保护

Charcoal and bone panels with ruled grids provide strong boundaries between tools and output.

Pair a field list with a live table preview. Highlight the column affected by a binding and display sample values.

**Trade-off** — A detached configuration wizard hides mapping mistakes until the end.

## Validate column bindings

Inspect the proposed city mapping by record. Line up both address values and keep the name column stable for verification.

Preview changes with stable record keys and highlight affected columns. If the source disappears, retain the prior mapping and show missing data explicitly. Stack each field with its sample on phones.

**交互取舍**　逐行对照居住和账单城市，切换字段后突出映射结果，姓名列不参与修改。

## Preview boundaries · 预览边界

1. Start with the City column bound to home.city. Switching to billing.city changes the displayed city for Lina and Arun. Keep each display name attached to its account key even when the preview is reversed. No control writes to an account.
2. In the enhanced view, compare Home → Billing in a fixed direction. The separate City column always shows the active binding. Count changes relative to the home value. Escape returns to the mapped table without changing source or order.
3. Include two extra records to check the difference between the same city and an empty invoice field. Leave Sam's empty value explicit. Only **Use home for blanks** substitutes Oslo. Mark that result as a fallback and keep the original comparison visible.
4. Simulate losing the entire billing field. Preserve the selected path, mark it unavailable and suppress export when it is selected. The blank policy cannot replace a missing column. Focus the restore control beside the warning. If the builder chooses Home city before restoration, keep that choice after recovery.
5. **Download mapping** exports the table, target column, source path and optional blank policy. Never include row values or customer identifiers. The file describes a local exercise. Validate schema versions and write permissions separately in a connected dashboard.

### 中文操作规则

1. 城市列初始绑定 home.city。切换为 billing.city 后，Lina 和 Arun 的显示城市随之变化。倒序后仍按记录编号识别客户，姓名与编号保持对应。操作不写入源记录。
2. 增强版始终按居住城市到开票城市的方向比较。单独的城市列显示当前映射，变化数量以居住城市为基准。Esc 返回映射表格，保留来源与排序。
3. 额外样本分别覆盖两列同城和发票城市为空。明确展示 Sam 的空值，只有用户选择回退时才显示 Oslo，并标注回退来源，原始比较保持可见。
4. 模拟整个开票字段消失。保留所选路径并标明不可用。选择了失效字段时暂停导出，禁止用空值回退代替缺失整列。焦点移到提示旁的恢复入口。如果恢复前已改选居住城市，恢复后保留该选择。
5. 下载的映射文件仅包含表名、目标列、来源路径和空值规则，不包含记录值和客户编号。文件仅描述本地演练，接入实际仪表盘时另行验证字段版本和写入权限。

[Mapping implementation · 映射实现](../../../examples/gallery/retool.js) · [Browser checks · 浏览器验证](../../../tests/retool.mjs)

## Acceptance

Map two similar fields, change one and confirm only its preview column changes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#retool`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Billing city** and check for **Lyon**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare city fields**. Look for **Paris → Lyon**.
3. Use **Show mapped table** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-retool) · [Profile](../../../profiles/developer-tools/retool.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
