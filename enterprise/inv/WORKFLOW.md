# PLM / InvenTree · Compare bills of materials · 装配物料清单对比

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv)

> How are repeated parts compared across assemblies?　两个装配件的重复零件怎样对照？

[inventree/InvenTree · 08acf996](https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387) · [File change · 文件变更 2026-12-11](https://github.com/inventree/InvenTree/commit/6bca164b38d64e95f9f802c3ad05ffcde6775355) · [Project reference · 项目参考](https://docs.inventree.org/en/latest/manufacturing/bom/)

## Review path · 核对路径

Criteria　差异字段 → Matching　重复零件 → Filter　差异过滤

### Criteria　差异字段

The difference set includes setup quantity and attrition.　差异字段包含准备量与损耗。

[BomCompare.tsx · L32–42](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L32-L42)　`quantity` `reference` `inherited` `setup_quantity` `attrition`

### Matching　重复零件

Each side adds suffixes to distinguish repeated part IDs.　两侧都为重复部件标识追加后缀以便匹配。

[BomCompare.tsx · L279–314](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L279-L314)　`sub_part` `primaryPartIds` `secondaryPartIds` `_dup`

### Filter　差异过滤

Match filters precede sorting by part name.　按是否匹配过滤，再按名称排序。

[BomCompare.tsx · L332–352](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L332-L352)　`different` `common` `match` `localeCompare`

**Verify in source · 源码复核**　Trace repeated IDs before applying the difference filter.　先追踪重复标识，再核对差异筛选。

**Scope · 边界**　Matching does not establish engineering interchangeability.　匹配结果无法证明工程互换性。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
