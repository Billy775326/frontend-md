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

For chain-of-custody cases distinguish ownership from resolution. Ask whether the twelve units were recovered.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Link the anomaly heading to a timestamped event. A handoff across access boundaries must preserve the case ID without exposing restricted evidence.

异常定位到事件，跨权限转交保留案件号并隐藏受限证据。

## Design preservation · 视觉保护

Declarative editorial headings and compact demonstration links make a clear assertion prominent.

Lead with a concise exception statement and link its evidence to a timeline. Show ownership before reassignment.

**Trade-off** — A dashboard of equal-sized counters gives no indication which evidence needs review.

## Retain a handoff trail

Prepare an evidence summary tied to the case number. Update the handoff owner independently of the two original scan events.

Bind transfer to case ID and current owner. If another assignment intervenes refresh the owner before retrying. Keep evidence available in chronological order after transfer.

**交互取舍**　转交时用案例号绑定两次扫描与差额，只变更责任人，保留原证据。

## Acceptance

Reassign a synthetic exception and verify the evidence trail remains attached to the same case.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#palantir`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Assign to operations** and check for **Owner · Operations**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare handoff**. Look for **80 − 68 = 12**.
3. Use **Close summary** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-palantir) · [Profile](../../../profiles/enterprise/palantir.md) · [All UX specs](../../README.md#enterprise)

[Interaction path](../../../examples/gallery/routes/enterprise.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
