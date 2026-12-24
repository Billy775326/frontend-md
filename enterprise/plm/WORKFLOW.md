# PLM / BOM check-in · 物料清单级联签入

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)

> Does dismissing the revision note stop a cascade check-in? · 取消填写修订说明会终止级联签入吗？

**Role · 岗位**　Design engineer · 设计工程师　　**Design language · 设计语言**　Revision dialog · 版本对话框

**Same action · 同一步操作**　Open cascade check-in · 打开级联签入

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![BOM check-in · 物料清单级联签入 · DESIGN.md](design-en.png)](design-en.png) | [![BOM check-in · 物料清单级联签入 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Separate cancelling the action from skipping the note. · 区分取消签入与跳过说明。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#plm` · BOM check-in · 物料清单级联签入

**Try it · 试一试**　Cancel and check the checkout owners. Reopen and skip the note to complete check-in without a revision message. · 取消后核对签出人，再打开并跳过说明，完成无说明签入。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[DocDokuPLM · 95bdbe3d](https://github.com/docdoku/docdoku-plm-front/tree/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03) · [File change · 文件变更 2016-06-27](https://github.com/docdoku/docdoku-plm-front/commit/1f04c4bb784f64d34b05deee5cfd2b96c30d1737) · [Reference · 项目参考](https://github.com/docdoku/docdoku-plm-front)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Component state · 部件状态 · L7–44](https://github.com/docdoku/docdoku-plm-front/blob/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03/app/product-structure/js/templates/bom_item.html#L7-L44)　The template distinguishes own and other checkouts and shows the checkout user. · 模板区分本人和他人签出，并显示签出人。
- [Cascade check-in · 级联签入 · L78–106](https://github.com/docdoku/docdoku-plm-front/blob/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03/app/product-structure/js/views/bom_header_view.js#L78-L106)　The cancel handler calls cascade check-in with a null note in this revision. · 此版本取消说明时仍调用级联签入函数，说明参数为空。
- [Selection scope · 选择范围 · L150–176](https://github.com/docdoku/docdoku-plm-front/blob/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03/app/product-structure/js/views/bom_header_view.js#L150-L176)　The toolbar evaluates selection count and permissions. · 工具栏根据选择数量和权限更新可用性。

Historical frontend behavior only. The handler does not prove a server write succeeded. · 仅涉及历史前端行为，调用函数无法证明服务端已写入。
