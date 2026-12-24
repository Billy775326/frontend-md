# BI / Drill to detail · 图表明细下钻

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

> What changes when an analyst adjusts the page size? · 分析师调整明细页大小后哪些状态会改变？

**Role · 岗位**　Analyst · 分析师　　**Design language · 设计语言**　Drilldown table · 下钻表格

**Same action · 同一步操作**　Change page size · 切换每页条数

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Drill to detail · 图表明细下钻 · DESIGN.md](design-en.png)](design-en.png) | [![Drill to detail · 图表明细下钻 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Retain the filter and announce the page reset. · 保留过滤条件，提示返回第一页。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#bi` · Drill to detail · 图表明细下钻

**Try it · 试一试**　Start on page two, change to four rows, then filter to East. Verify four rows and a total of 130 USD. · 从第二页切到每页四条，再筛选 East，核对四条记录合计 130 美元。

Clear the region and restore the original page size or select Reset. 清除区域并恢复原页大小，也可重置。

## Reference project · 参考项目

[Apache Superset · 52aab027](https://github.com/apache/superset/tree/52aab02771d89f73f9f73beff8f95a5009ea7ce4) · [File change · 文件变更 2026-05-12](https://github.com/apache/superset/commit/a77fec68d405227f2dfceb176b0285d946fdfbec) · [Reference · 项目参考](https://github.com/apache/superset)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Chart context · 图表上下文 · L138–165](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailModal.tsx#L138-L165)　The detail modal restricts dismissal via the backdrop. · 明细弹窗限制点击遮罩关闭。
- [Pagination · 分页重算 · L374–451](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailPane.tsx#L374-L451)　Page size changes clear cached pages and restart at index zero. Error and empty states differ. · 切换页大小会清除分页缓存并返回第一页，错误与空结果分开处理。
- [Data controls · 明细操作 · L113–175](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailTableControls.tsx#L113-L175)　Download and clipboard controls have distinct conditions. · 下载和复制分别检查可用条件。

No dashboard, query results or measured latency is included. · 未接入实际仪表盘、查询结果或延迟指标。
