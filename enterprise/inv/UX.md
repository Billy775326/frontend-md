# PLM / Compare bills of materials · 装配物料清单对比

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv)

> How are repeated parts compared across assemblies? · 两个装配件的重复零件怎样对照？

**Role · 岗位**　Design engineer · 设计工程师　　**Design language · 设计语言**　Split comparison · 双栏对照

**DESIGN.md + UX.md**　Preserve references in both columns while comparing quantities. · 比较数量时保留两侧位号。

**Same action · 同一步操作**　Filter differences · 仅查看差异

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Compare bills of materials · 装配物料清单对比 · DESIGN.md](design-en.png)](design-en.png) | [![Compare bills of materials · 装配物料清单对比 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#inv` · Compare bills of materials · 装配物料清单对比

**Try it · 试一试**　Isolate the changed reference. R-2 increases by two while R-1 disappears from the filtered comparison. · 仅查看差异，R-2 增加两件，R-1 从差异结果隐藏。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../patterns/tables/comparison.md)　Keep both reference designators beside the quantity delta when filtering BOM differences. Equal counts alone cannot establish interchangeability.

物料差异同时保留两侧位号，数量相等仍需工程确认。

## Adaptation notes · 接入其他项目时的建议

**Criteria · 差异字段**　Distinguish consumption changes from reference-only edits. · 区分用量变化和纯位号变动。

**Matching · 重复零件**　Expose row references so reviewers can check the pairing. · 并排保留位号，让评审者核对重复行配对。

**Filter · 差异过滤**　Retain the selected part when changing comparison filters. · 切换过滤时保留当前部件定位。

## Reference project · 参考项目

[InvenTree · 08acf996](https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387) · [File change · 文件变更 2026-12-11](https://github.com/inventree/InvenTree/commit/6bca164b38d64e95f9f802c3ad05ffcde6775355) · [Reference · 项目参考](https://docs.inventree.org/en/latest/manufacturing/bom/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
