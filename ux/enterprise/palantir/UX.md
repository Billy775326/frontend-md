# Palantir · Investigate an operations exception

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md?plain=1#L512)

**给参与者的任务**　把库存差异交给运营。接手的人要查哪两条证据？移交是否意味着数量已对上？

## 运营异常研判 · User decision

An intake analyst needs to transfer an inventory discrepancy with its evidence attached.

**体验目标**　标题直述异常，证据链接到时间线，转交后保留原案例与依据。

## Journey · 操作路径

**试走路径**　准备交接，分派给运营，再退回受理，检查案例编号和差额。

`Prepare handoff` → `Assign to operations` → `Return to intake`

After **Assign to operations** look for `Owner · Operations` · After **Return to intake** look for `80 − 68`.

## Transfer and evaluation · 迁移与验证

After a reassignment ask the next analyst to quote both scan IDs and identify what is still open. If they report a recovery, revisit the placement of the open count beside the owner.

转交后请接手者指出两条扫描编号和未解决事项。若误认为货物已找回，重新评估责任人旁未结数量的位置。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Tie the timeline to a stable case number. The sample has one access level. Across permission boundaries a receiving service must authorize each record and omit restricted details. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/enterprise/palantir/DESIGN.md).

时间线绑定固定案例号。示例使用同一权限范围，跨权限转交时接收服务应逐条鉴权并排除受限明细。

## Design preservation · 视觉保护

Declarative editorial headings and compact demonstration links make a clear assertion prominent.

Lead with a concise exception statement and link its evidence to a timeline. Show ownership before reassignment.

**Trade-off** — A dashboard of equal-sized counters gives no indication which evidence needs review.

## Retain a handoff trail

Prepare an evidence summary tied to the case number. Update the handoff owner independently of the two original scan events.

Bind transfer to case ID and current owner. If another assignment intervenes refresh the owner before retrying. Keep evidence available in chronological order after transfer.

**交互取舍**　转交时用案例号绑定两次扫描与差额，只变更责任人，保留原证据。

## Review a competing assignment · 复核并发分派

1. Trace the scans focuses the evidence heading. Expand each event independently to read its record ID and source. The 08:14 loading scan and 08:20 receipt stay in chronological order.
2. Prepare a handoff using case 402, the two scan IDs, quantities, current revision and owner. Assigning or returning the case changes ownership only. Keep the discrepancy open.
3. Simulate another assignment, then try transferring the old revision. Block the operation and focus Refresh owner. Refresh displays the latest assignment without retrying. Require an explicit new decision.
4. Append successful transfers to the same history, retain expanded evidence and never log a rejected transfer as successful. The example simulates conflicts in memory. A deployed service must compare the revision and apply the transfer atomically.

### 中文操作规则

1. 追溯扫描时聚焦证据标题。两次事件可独立展开，查看记录编号和来源。08:14 的装车与 08:20 的收货始终按时间排序。
2. 使用案例 402、两条扫描编号、数量、当前版本和责任人准备交接。分派或退回只变更责任归属，差异保持未结。
3. 模拟其他人分派，再尝试转交旧版本。阻止操作并聚焦刷新责任人。刷新显示最新分派，不自动重试，须再次明确选择。
4. 成功转交追加到同一历史，证据保持展开，拒绝的操作不能计为成功。示例在内存中模拟冲突，实际服务需原子校验版本并执行转交。

[Example · 示例实现](../../../examples/gallery/palantir.js) · [Browser checks · 浏览器验证](../../../tests/palantir.mjs)

## Acceptance

Reassign a synthetic exception and verify the evidence trail remains attached to the same case.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#palantir`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Assign to operations** and check for **Owner · Operations**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare handoff**. Look for **80 − 68 = 12**.
3. Use **Close summary** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-palantir) · [Profile](../../../profiles/enterprise/palantir.md) · [All UX specs](../../README.md#enterprise)

[Interaction path](../../../examples/gallery/routes/enterprise.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
