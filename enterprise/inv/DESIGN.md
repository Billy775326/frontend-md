# PLM / InvenTree · Compare bills of materials · 装配物料清单对比

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv)

> How are repeated parts compared across assemblies?　两个装配件的重复零件怎样对照？

[inventree/InvenTree · 08acf996](https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387) · [File change · 文件变更 2026-12-11](https://github.com/inventree/InvenTree/commit/6bca164b38d64e95f9f802c3ad05ffcde6775355) · [Project reference · 项目参考](https://docs.inventree.org/en/latest/manufacturing/bom/)

**Reading order · 阅读顺序**　Read each difference against the same pair of assemblies.　保持两侧装配件顺序，逐项读取差异。

## Page structure · 页面结构

### Criteria　差异字段

The difference set includes setup quantity and attrition.　差异字段包含准备量与损耗。

[BomCompare.tsx · L32–42](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L32-L42)　`quantity` `reference` `inherited` `setup_quantity` `attrition`

### Matching　重复零件

Each side adds suffixes to distinguish repeated part IDs.　两侧都为重复部件标识追加后缀以便匹配。

[BomCompare.tsx · L279–314](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L279-L314)　`sub_part` `primaryPartIds` `secondaryPartIds` `_dup`

### Filter　差异过滤

Match filters precede sorting by part name.　按是否匹配过滤，再按名称排序。

[BomCompare.tsx · L332–352](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L332-L352)　`different` `common` `match` `localeCompare`

**Scope · 边界**　Matching does not establish engineering interchangeability.　匹配结果无法证明工程互换性。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![InvenTree · Compare bills of materials · 装配物料清单对比 · DESIGN.md](design.png)

![InvenTree · Compare bills of materials · 装配物料清单对比 · DESIGN.md + UX.md](design-ux.png)
