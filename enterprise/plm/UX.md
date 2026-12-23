# PLM · Engineering change · 物料清单版本评审

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)

## Decision · 用户判断

The engineer needs to locate two fastener changes under one assembly and explain which revision the shop can build today.

**给参与者的任务**　说明支架下的紧固件改动，提交给评审人。车间接下来按哪个版本装配？

## Interaction and trade-off · 交互与取舍

A flat list of changed SKUs loses the affected parent. Keep path 20 visible when filtering and separate requesting review from applying C.

只看变化时保留部件路径，旧值与新值并排，额外列出增量。返回后恢复筛选，送审回执明确生产仍使用 B。

## Evaluation · 验证

ECO-32 waits for approval. The quantities are each 4 → 6, two additional bolts and two additional washers. B remains live.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Choose Changed parts

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![PLM · DESIGN.md](design.png) | ![PLM · DESIGN.md + UX.md](design-ux.png) |

Both additions retain parent 20 and live revision B. 两个增量仍能追溯到父项 20。
