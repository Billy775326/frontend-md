# WMS · Short picking · 库位扫描与短拣

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

## Evidence · 业务依据

[Dynamics 365 · Short pick reallocation](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/tasks/set-up-short-picking-item-reallocation)

Short picking can trigger a configured reallocation policy. This example requests a second pick for any shortage without changing source inventory.

## State and handoff · 流程与交接

Scan → verify A-12 → count 0–8 EA → recount or confirm shortage. Eight units skip the shortage step. Packing and physical device integration are outside the demo.

**Try offline · 离线试走**　Open [the examples](../index.html#wms) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#wms`，先按路径操作，切换版本可保留当前步骤。

Enter A-11 → correct to A-12 → enter 6 → Check count → Recount → Check count → Confirm short pick

**Acceptance · 验收**　SP-18 records six picked and two outstanding. Repeat with 0 and 8. A wrong bin must never reach quantity entry.

## Deployment considerations · 真实接入边界

仓库主管配置短拣原因、波次及重新分配策略。真实手持终端需验证扫码枪回车、离线队列和重复扫码。按工作行和操作编号去重。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
