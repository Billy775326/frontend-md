# Cohere · Compare retrieval experiments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L284) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cohere/DESIGN.md?plain=1#L334)

**给参与者的任务**　团队想用手册检索的获胜方案处理客服工单。根据现有实验，你会怎么建议？

## 检索实验对比 · User decision

A retrieval lead must decide whether a win on manuals warrants switching the support index.

**体验目标**　评测负责人能判断两次检索是否用了同一批问题，找到总分掩盖的漏答，并用排名和命中数解释是否适合切换客服索引。

## Journey · 操作路径

**试走路径**　对比手册，切到客服工单核对缺测，再返回手册查看总分领先的方案在哪个主题落后。

`Compare recall` → `Support tickets` → `Product manuals` → `Inspect account access ↓`

The same two retrieval methods are evaluated on each collection. Each fictional query has one relevant answer. A hit means that answer ranks first through fifth. Compute overall recall from total hits divided by total queries. Do not average the topic percentages.

| Checkpoint | Evidence | Decision |
| --- | --- | --- |
| Product manuals | Run A has 1,092 hits and Run B has 1,056 out of 1,200 | The 3 percentage points apply to Manuals v3 only |
| Support tickets | Run A has 470 hits out of 560. Run B is unloaded | Show **No paired score**. Withhold the lead, benefits and losses |
| Load Run B | Tickets v1 has 500 different queries. Tickets v2 has the matching 560 | Explain the mismatch before committing. Cancel keeps the current view |
| Tickets v2 | B alone hits 54 queries. A alone hits 34 | B gains 20 hits overall, yet loses 10 on account access |
| Inspect account access | The backup code answer ranks third in A and twelfth in B | Review what the aggregate hides before switching indexes |
| Unload Run B | Return to the single-run view | Remove the paired counts, gap, example rank and B values from the export |

**验收重点**　手册的 3 个百分点不能沿用到工单。工单里 B 总共多命中 20 条，账号访问却少命中 10 条。展开该行，确认找回账号的正确文档从第 3 位降到了第 12 位。

## Transfer and evaluation · 迁移与验证

Both pages use the same local result snapshots, topic rows, example queries and export. DESIGN.md validates the selected result on submission. DESIGN.md + UX.md identifies incompatible results in the picker, explains the missing comparison, breaks down paired outcomes and links to the topic that contradicts the overall lead.

Ask a retrieval lead to advise on a support rollout using only the exported numbers and one inspected query. Count cross-dataset claims and missed topic losses. If people mistake one query for the size of a regression, lead with the paired topic counts. No user study or live model evaluation is implied.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the dataset choice above both scores. Expand the query beneath its topic so the ranks and sample size stay together. If the two query sets differ, show coverage and the required snapshot before ranking either run. See [retrieval comparison states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/cohere/DESIGN.md).

数据集决定两列的对照范围。原行下展开示例和排名。查询集不一致时只显示覆盖情况和所需版本。

## Design preservation · 视觉保护

Mineral cards and deep green bands divide the white editorial field. A research table supplies a denser comparison surface.

Keep the dataset switch in the green band. Compare two runs on a shared scale and open a topic to see where the expected answer ranked.

**Trade-off** — Cards with independent scales can make small improvements look large.

## Prevent false rankings

Check the query set before loading a run. Trace a lead in overall recall to the topic where that run misses more answers.

The offline fixture uses the snapshot ID and query count with a fixed cutoff. Keep the expanded topic per dataset. Never reuse the previous dataset’s selection by row position. After importing results, focus the updated Run B score. Closing a query returns focus to that topic. On a phone, repeat the run labels beside each value. The data export must use the same source as the scores, with unavailable fields empty.

For a live system, require identical query IDs, relevance judgments and cutoff before pairing. Equal sizes alone are insufficient. Ignore late results after switching datasets. A new revision invalidates the previous match.

**交互取舍**　载入结果前先核对查询集。总分领先时，指出漏答更多的主题，让评测人员逐条核对示例排名。

## Acceptance

Switch to tickets, reject a mismatched result and load Tickets v2. Verify that Run B leads overall but finds fewer account access answers. Unload it and check that its score disappears from both the page and CSV.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cohere`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Support tickets** and check for **Run B unavailable**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare recall**. Look for **3 percentage points**.
3. Use **Hide difference** to reverse the change. Repeat with the keyboard and on a phone.
4. Open **Support tickets** → **Load Run B**. Try Tickets v1, cancel, then choose Tickets v2 and **Use results**. Open **Inspect account access ↓** and compare the ranks.
5. Export the CSV before and after **Unload Run B**. Run B fields must be empty after unloading. Returning to manuals restores its own topic selection.

Run `npm run cohere:check` for the [paired result checks](../../../tests/cohere.mjs). All results come from [local sample counts](../../../examples/gallery/cohere.js).

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cohere) · [Profile](../../../profiles/ai/cohere.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
