# MES · Production reporting · 工序报工

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

## Evidence · 业务依据

[Dynamics 365 · Production floor execution](https://learn.microsoft.com/en-us/dynamics365/supply-chain/production-control/production-floor-execution-use)

Shop floor workers can report job progress. This example defines completion by processed pieces, including rejects, and fixes the batch size at 80.

## State and handoff · 流程与交接

WO-701 starts at 47 good + 1 reject. Validate nonnegative integers and a total increment of 1–32 → review delta → report one interval. Processing all 80 does not release the lot.

**Try offline · 离线试走**　Open [the examples](../index.html#mes) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#mes`，先按路径操作，切换版本可保留当前步骤。

Review output → choose Burr → Review output → Correct counts → Review output → Record once

**Acceptance · 验收**　RP-71 reports 70 processed, 67 good, 3 rejected and 10 left. Reject a display that permits 70 to be mistaken for accepted output.

## Deployment considerations · 真实接入边界

工艺管理员维护不良原因与工序计数规则。接入设备后按工单、工序和报工编号确认写入，掉线后先查询。返工和质量放行独立处理。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
