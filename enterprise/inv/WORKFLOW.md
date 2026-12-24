# PLM / Compare bills of materials · 装配物料清单对比

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv)

> How are repeated parts compared across assemblies? · 两个装配件的重复零件怎样对照？

**Role · 岗位**　Design engineer · 设计工程师　　**Design language · 设计语言**　Split comparison · 双栏对照

**Same action · 同一步操作**　Filter differences · 仅查看差异

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Compare bills of materials · 装配物料清单对比 · DESIGN.md](design-en.png)](design-en.png) | [![Compare bills of materials · 装配物料清单对比 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Preserve references in both columns while comparing quantities. · 比较数量时保留两侧位号。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#inv` · Compare bills of materials · 装配物料清单对比

**Try it · 试一试**　Isolate the changed reference. R-2 increases by two while R-1 disappears from the filtered comparison. · 仅查看差异，R-2 增加两件，R-1 从差异结果隐藏。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[InvenTree · 08acf996](https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387) · [File change · 文件变更 2026-12-11](https://github.com/inventree/InvenTree/commit/6bca164b38d64e95f9f802c3ad05ffcde6775355) · [Reference · 项目参考](https://docs.inventree.org/en/latest/manufacturing/bom/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Criteria · 差异字段 · L32–42](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L32-L42)　The difference set includes setup quantity and attrition. · 差异字段包含准备量与损耗。
- [Matching · 重复零件 · L279–314](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L279-L314)　Each side adds suffixes to distinguish repeated part IDs. · 两侧都为重复部件标识追加后缀以便匹配。
- [Filter · 差异过滤 · L332–352](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/part/bom/BomCompare.tsx#L332-L352)　Match filters precede sorting by part name. · 按是否匹配过滤，再按名称排序。

Matching does not establish engineering interchangeability. · 匹配结果无法证明工程互换性。
