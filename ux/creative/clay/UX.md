# Clay · Preview data enrichment

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L379) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clay/DESIGN.md?plain=1#L426)

**给参与者的任务**　供应商给出了不同城市和新的团队规模。只留下可信的两项信息，说明各自来自哪里。

## 数据补全预览 · User decision

A data steward wants to retain a trusted city while accepting new company information.

**体验目标**　彩色卡标记来源，原值与候选并排，只拒绝冲突字段。

## Journey · 操作路径

**试走路径**　只看冲突，保留原城市，再次审阅，核对团队规模没有被丢弃。

`Conflicts only` → `Keep original city` → `Review again`

After **Keep original city** look for `All resolved` · After **Review again** look for `1 conflict`.

## Transfer and evaluation · 迁移与验证

Filter to conflicts, retain Porto and refresh the supplier before applying. Ask which value changed and who supplied the retained city. If reviewers discard the independent addition or trust a stale headcount, revise the comparison. 筛选冲突、保留 Porto，在提交前刷新供应商。请参与者指出哪个值发生变化，城市由谁提供。若遗漏独立补全项或误用旧人数，应调整对比方式。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Attach accept to each source-value pair. When fields depend on each other, preview the combined address before committing any part. See [field comparison states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/clay/DESIGN.md).

按字段采纳来源值，地址等关联字段整组核对。

## Design preservation · 视觉保护

Rounded headings, saturated feature cards and playful illustrations distinguish inputs on white.

Give each provider a distinct source card. Show proposed additions beside original values before applying them.

**Trade-off** — Automatic overwrite makes conflicting sources impossible to inspect.

## Merge at field level

Separate missing values from conflicts before applying supplier data. Focus on the conflicting city without discarding the new headcount.

Separate blanks from conflicts and keep the source beside the candidate. On a failed merge retain decisions for untouched fields and flag any newly changed source values.

**交互取舍**　用冲突筛选只看两个不同的城市，保留原城市后仍可核对补齐的人数。

## Review a supplier revision · 复核供应商版本

1. Keep Porto and Lisbon as competing city choices. Treat team size as a separate addition. Preselect 32 for this example and allow an explicit choice to leave the field empty. Missing never means zero.
2. Conflicts only hides the independent addition without dropping it from the proposed record. Review again reopens the city decision alone. Escape restores the full comparison and returns focus to the filter.
3. A supplier revision from 32 to 38 clears the headcount decision, reveals the field and keeps the city choice. Require a new decision before applying. In production verify the supplier and destination revisions at submission.
4. On a failed merge leave the directory unchanged. Preserve both decisions and focus Retry merge. After success show the saved values and sources, remove the commit control and focus the result. Reset restores the initial sample.

### 中文操作规则

1. Porto 与 Lisbon 是冲突城市，团队规模是独立补全项。示例预选 32 人，也可明确选择留空。缺失不能当作零。
2. 只看冲突时隐藏独立补全行，保留其预览结果。再次审阅只重开城市选择。按 Escape 恢复全部字段并将焦点还给筛选按钮。
3. 供应商将 32 改为 38 时清除人数决定，展开并定位该字段，保留城市选择。重新确认后才允许提交。实际接入时应校验供应方和目标记录的版本。
4. 合并失败时目录不变，保留两项选择并聚焦重试。成功后显示已保存的值和来源，移除提交按钮并聚焦结果。重置恢复初始样本。

[Example · 示例实现](../../../examples/gallery/clay.js) · [Browser checks · 浏览器验证](../../../tests/clay.mjs)

## Acceptance

Return two conflicting values for one field and keep the original without rejecting other additions.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#clay`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Keep original city** and check for **City preserved**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Conflicts only**. Look for **1 conflict**.
3. Use **All fields** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-clay) · [Profile](../../../profiles/creative/clay.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
