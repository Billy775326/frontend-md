# BI · Drillthrough · 指标下钻与返回

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

## Evidence · 业务依据

[Power BI · Drillthrough](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough)

Drillthrough carries a selected context to a detail page. The fixture sums late days across distinct late orders in a month.

## State and handoff · 流程与交接

Monthly late orders → selected region → order detail → same month. No user can change orders through a report.

**Try offline · 离线试走**　Open [the examples](../index.html#bi) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#bi`，先按路径操作，切换版本可保留当前步骤。

June → West → Back to regions → May

**Acceptance · 验收**　June West contributes 12 of 24 late days. Returning keeps June selected. Switching months clears the prior check mark.

## Deployment considerations · 真实接入边界

报表管理员配置指标口径与数据范围。服务端按授权计算分母和明细。无权、无采样与真实零值需要独立显示。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
