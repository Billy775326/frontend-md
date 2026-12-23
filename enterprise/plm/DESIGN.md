# PLM / DocDokuPLM · BOM check-in · 物料清单级联签入

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)

> Does dismissing the revision note stop a cascade check-in?　取消填写修订说明会终止级联签入吗？

[docdoku/docdoku-plm-front · 95bdbe3d](https://github.com/docdoku/docdoku-plm-front/tree/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03) · [File change · 文件变更 2016-06-27](https://github.com/docdoku/docdoku-plm-front/commit/1f04c4bb784f64d34b05deee5cfd2b96c30d1737) · [Project reference · 项目参考](https://github.com/docdoku/docdoku-plm-front)

**Reading order · 阅读顺序**　Read component identity, revision and lock owner on the same row. Treat cascade as a distinct scope.　在同一行核对部件、版本与签出人，将级联动作的影响范围单独标识。

## Page structure · 页面结构

### Component state　部件状态

The template distinguishes own and other checkouts and shows the checkout user.　模板区分本人和他人签出，并显示签出人。

[bom_item.html · L7–44](https://github.com/docdoku/docdoku-plm-front/blob/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03/app/product-structure/js/templates/bom_item.html#L7-L44)　`isCheckoutByConnectedUser` `getNumber` `getVersion` `getCheckOutUserName`

### Cascade check-in　级联签入

The cancel handler calls cascade check-in with a null note in this revision.　此版本取消说明时仍调用级联签入函数，说明参数为空。

[bom_header_view.js · L78–106](https://github.com/docdoku/docdoku-plm-front/blob/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03/app/product-structure/js/views/bom_header_view.js#L78-L106)　`checkedPath` `cascadeCheckin` `prompt-cancel` `iterationNote`

### Selection scope　选择范围

The toolbar evaluates selection count and permissions.　工具栏根据选择数量和权限更新可用性。

[bom_header_view.js · L150–176](https://github.com/docdoku/docdoku-plm-front/blob/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03/app/product-structure/js/views/bom_header_view.js#L150-L176)　`onOnePathSelected` `onSeveralPathSelected` `canCheckout`

**Scope · 边界**　Historical frontend behavior only. The handler does not prove a server write succeeded.　仅涉及历史前端行为，调用函数无法证明服务端已写入。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![DocDokuPLM · BOM check-in · 物料清单级联签入 · DESIGN.md](design.png)

![DocDokuPLM · BOM check-in · 物料清单级联签入 · DESIGN.md + UX.md](design-ux.png)
