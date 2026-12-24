# BI / Drill to detail · 图表明细下钻

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

> What changes when an analyst adjusts the page size? · 分析师调整明细页大小后哪些状态会改变？

**Role · 岗位**　Analyst · 分析师　　**Design language · 设计语言**　Drilldown table · 下钻表格

## Layout · 版面

Keep the revenue and row count above a paged invoice table with region and page size controls. · 收入和记录数位于发票表上方，区域与每页条数控制明细范围。

**Same action · 同一步操作**　Change page size · 切换每页条数

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Drill to detail · 图表明细下钻 · DESIGN.md](design-en.png)](design-en.png) | [![Drill to detail · 图表明细下钻 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Retain the filter and announce the page reset. · 保留过滤条件，提示返回第一页。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#bi` · Drill to detail · 图表明细下钻

## Reference project · 参考项目

[Apache Superset · 52aab027](https://github.com/apache/superset/tree/52aab02771d89f73f9f73beff8f95a5009ea7ce4) · [File change · 文件变更 2026-05-12](https://github.com/apache/superset/commit/a77fec68d405227f2dfceb176b0285d946fdfbec) · [Reference · 项目参考](https://github.com/apache/superset)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
