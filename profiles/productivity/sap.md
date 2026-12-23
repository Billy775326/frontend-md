# SAP · Approve a purchase request

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md)

**采购审批** — 灰白审批区集中申请人、金额和例外，超出权限时解释限制。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Approval precedes context · 未见金额和权限就能点审批

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![SAP · Approval precedes context](../../docs/gallery/sap-before.png) | ![SAP · Review request](../../docs/gallery/sap-ui.png) | ![SAP · Outside your limit](../../docs/gallery/sap-ux.png) |

**Try · 试一试**　`Review request` → `Outside your limit`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

Restrained white panels, gray chrome and a single blue accent favor structured review.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md?plain=1#L434) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md?plain=1#L503)

## Proposed interaction

Keep requester, amount and exceptions together. Enable the approval step only for an eligible reviewer.

## Trade-off

Immediate approvals in the list skip the exception context.

## Acceptance case

Open a request outside the reviewer's scope. Explain the restriction and verify no approval is offered.
