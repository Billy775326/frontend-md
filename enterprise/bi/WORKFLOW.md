# BI / Apache Superset · Drill to detail · 图表明细下钻

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

> What changes when an analyst adjusts the page size?　分析师调整明细页大小后哪些状态会改变？

[apache/superset · 52aab027](https://github.com/apache/superset/tree/52aab02771d89f73f9f73beff8f95a5009ea7ce4) · [File change · 文件变更 2026-05-12](https://github.com/apache/superset/commit/a77fec68d405227f2dfceb176b0285d946fdfbec) · [Project reference · 项目参考](https://github.com/apache/superset)

## Review path · 核对路径

Chart context　图表上下文 → Pagination　分页重算 → Data controls　明细操作

### Chart context　图表上下文

The detail modal restricts dismissal via the backdrop.　明细弹窗限制点击遮罩关闭。

[DrillDetailModal.tsx · L138–165](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailModal.tsx#L138-L165)　`maskClosable`

### Pagination　分页重算

Page size changes clear cached pages and restart at index zero. Error and empty states differ.　切换页大小会清除分页缓存并返回第一页，错误与空结果分开处理。

[DrillDetailPane.tsx · L374–451](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailPane.tsx#L374-L451)　`responseError` `resultsPage` `setPageSize` `setResultsPages` `setPageIndex`

### Data controls　明细操作

Download and clipboard controls have distinct conditions.　下载和复制分别检查可用条件。

[DrillDetailTableControls.tsx · L113–175](https://github.com/apache/superset/blob/52aab02771d89f73f9f73beff8f95a5009ea7ce4/superset-frontend/src/components/Chart/DrillDetail/DrillDetailTableControls.tsx#L113-L175)　`filterTags` `totalCount` `canDownload` `copyEnabled`

**Verify in source · 源码复核**　Identify the cache reset and the separate copy and download gates.　定位分页缓存清空、复制与下载的独立条件。

**Scope · 边界**　No dashboard, query results or measured latency is included.　未接入实际仪表盘、查询结果或延迟指标。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
