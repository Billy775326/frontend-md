# SCM · Delay scenarios · 缺料交期推演

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

## Evidence · 业务依据

[Dynamics 365 · Delays](https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/delays)

Planning can calculate delays from supply dates and lead times. This example fixes assembly at two calendar days and compares two transport assumptions.

## State and handoff · 流程与交接

June 17 or 14 arrival → two calendar days → June 19 or 16 readiness → proposal. No freight booking or commitment change is performed.

**Try offline · 离线试走**　Open [the examples](../index.html#scm) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#scm`，先按路径操作，切换版本可保留当前步骤。

Express → Review scenario → Edit scenario → Review scenario → Submit proposal

**Acceptance · 验收**　SC-14 forecasts June 16. SO-18 is one day late and SO-21 is on time. Both original promises remain.

## Deployment considerations · 真实接入边界

计划管理员配置交期日历。真实排产要重新检查物料、运力与节假日，保留原计划版本。不可承诺时标记无法计算的原因。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
