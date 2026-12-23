# Palantir · Investigate an operations exception

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md?plain=1#L512)

**运营异常研判**　标题直述异常，证据链接到时间线，转交后保留原案例与依据。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#palantir`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Assign to operations** and check for **Owner · Operations**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare handoff**. Look for **80 − 68 = 12**.
3. Use **Close summary** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-palantir) · [Profile](../../../profiles/enterprise/palantir.md) · [All UX specs](../../README.md#enterprise)
