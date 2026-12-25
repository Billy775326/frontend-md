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

In contact deduplication attribute each field to a source. Ask which supplier value survived and which was declined.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Attach accept to each source-value pair. When fields depend on each other, preview the combined address before committing any part.

按字段采纳来源值，地址等关联字段整组核对。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#clay`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Keep original city** and check for **City preserved**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Conflicts only**. Look for **1 conflict**.
3. Use **All fields** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-clay) · [Profile](../../../profiles/creative/clay.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
