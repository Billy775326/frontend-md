# PLM / BOM check-in · 物料清单级联签入

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)

> Does dismissing the revision note stop a cascade check-in? · 取消填写修订说明会终止级联签入吗？

**Role · 岗位**　Design engineer · 设计工程师　　**Design language · 设计语言**　Revision dialog · 版本对话框

## Layout · 版面

Read component identity, revision and lock owner on the same row. Treat cascade as a distinct scope. · 在同一行核对部件、版本与签出人，将级联动作的影响范围单独标识。

**Same action · 同一步操作**　Open cascade check-in · 打开级联签入

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![BOM check-in · 物料清单级联签入 · DESIGN.md](design-en.png)](design-en.png) | [![BOM check-in · 物料清单级联签入 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Separate cancelling the action from skipping the note. · 区分取消签入与跳过说明。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#plm` · BOM check-in · 物料清单级联签入

## Reference project · 参考项目

[DocDokuPLM · 95bdbe3d](https://github.com/docdoku/docdoku-plm-front/tree/95bdbe3d45f2f271ea7c5c057e38229b42ec5c03) · [File change · 文件变更 2016-06-27](https://github.com/docdoku/docdoku-plm-front/commit/1f04c4bb784f64d34b05deee5cfd2b96c30d1737) · [Reference · 项目参考](https://github.com/docdoku/docdoku-plm-front)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
