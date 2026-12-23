# WMS · Short picking · 库位扫描与短拣

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

## Decision · 用户判断

A picker sees six seals in a bin assigned eight. Recording eight by default would hide a physical shortage.

**给参与者的任务**　订单需要八件，现场只有六件。先试相邻库位，再按货架标签登记。下一位同事还需处理什么？

## Interaction and trade-off · 交互与取舍

Keep expected and counted units separate. Provide empty and full shortcuts that only populate the field. A recount changes the draft before a short pick is confirmed.

错误库位不接受数量。核对库位后聚焦数量框，空位快捷操作填零，重新扫码清除旧数。缺口交给后续拣货，不能把整单标记为完成。

## Evaluation · 验证

SP-18 records six picked and two outstanding. Repeat with 0 and 8. A wrong bin must never reach quantity entry.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Verify A-12 and enter 6 EA

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![WMS · DESIGN.md](design.png) | ![WMS · DESIGN.md + UX.md](design-ux.png) |

The two-unit remainder updates before confirmation. 确认前显示待重分配的两件。
