# ADMIN · Scoped access · 管理员授权与审计

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)

## Decision · 用户判断

An East administrator must meet a read-only request without enabling stock adjustment or access to another warehouse.

**给参与者的任务**　Kai 需要核对东仓数量。只给他完成这项工作所需的能力，再收回权限并证明结果。

## Interaction and trade-off · 交互与取舍

One checkbox per role hides its effective capabilities. Preview the allowed change and the two remaining denials. Cancel has no side effect. Revocation requires another review.

先检查代管范围，再预览实际变化。允许模拟本人以外的目标账号能做什么，不能用管理员自己的能力代替被授权人的能力。撤销后清除旧模拟结果，保留审计顺序。

## Evaluation · 验证

West is blocked. After granting, only East read works. After revocation it fails too. The blocked, granted and revoked events remain until reset.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Preview East reader for U-032

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![ADMIN · DESIGN.md](design.png) | ![ADMIN · DESIGN.md + UX.md](design-ux.png) |

The preview exposes both unchanged denials and the new read capability. 对照授权前后，库存修改与西仓读取仍拒绝。
