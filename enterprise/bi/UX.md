# BI / Apache Superset · Drill to detail · 图表明细下钻

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

> What changes when an analyst adjusts the page size?　分析师调整明细页大小后哪些状态会改变？

[apache/superset · 52aab027](https://github.com/apache/superset/tree/52aab02771d89f73f9f73beff8f95a5009ea7ce4) · [File change · 文件变更 2026-05-12](https://github.com/apache/superset/commit/a77fec68d405227f2dfceb176b0285d946fdfbec) · [Project reference · 项目参考](https://github.com/apache/superset)

## Interaction proposals · 体验建议

### Chart context　图表上下文

The detail modal restricts dismissal via the backdrop.　明细弹窗限制点击遮罩关闭。

[DrillDetailModal.tsx · L138–165](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailModal.tsx#L138-L165)　`maskClosable`

**Proposal · 建议**　Return focus to the originating chart after closing.　关闭后焦点回到发起图表，保留其过滤状态。

### Pagination　分页重算

Page size changes clear cached pages and restart at index zero. Error and empty states differ.　切换页大小会清除分页缓存并返回第一页，错误与空结果分开处理。

[DrillDetailPane.tsx · L374–451](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailPane.tsx#L374-L451)　`responseError` `resultsPage` `setPageSize` `setResultsPages` `setPageIndex`

**Proposal · 建议**　Announce the first-page return and retain filter tags through reload.　播报已回到第一页，重载时保留过滤标签以便核对。

### Data controls　明细操作

Download and clipboard controls have distinct conditions.　下载和复制分别检查可用条件。

[DrillDetailTableControls.tsx · L113–175](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailTableControls.tsx#L113-L175)　`filterTags` `totalCount` `canDownload` `copyEnabled`

**Proposal · 建议**　Explain each unavailable action near its control.　分别解释下载与复制的不可用原因，避免以为数据为空。

**Verify in source · 源码复核**　Identify the cache reset and the separate copy and download gates.　定位分页缓存清空、复制与下载的独立条件。

**Scope · 边界**　No dashboard, query results or measured latency is included.　未接入实际仪表盘、查询结果或延迟指标。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Apache Superset · Drill to detail · 图表明细下钻 · DESIGN.md](design.png)

![Apache Superset · Drill to detail · 图表明细下钻 · DESIGN.md + UX.md](design-ux.png)
