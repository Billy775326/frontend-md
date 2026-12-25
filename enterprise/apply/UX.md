# OA / Leave workflow · 请假发起与修订

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-apply)

> Does editing a request launch another approval? · 修改申请是否会重新发起流程？

**Role · 岗位**　Employee · 员工　　**Design language · 设计语言**　Revision form · 修订表单

**DESIGN.md + UX.md**　Retain the draft and show exactly which fields changed. · 保留输入并标出实际变动字段。

**Same action · 同一步操作**　Switch to revision · 切换到修订

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Leave workflow · 请假发起与修订 · DESIGN.md](design-en.png)](design-en.png) | [![Leave workflow · 请假发起与修订 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#apply` · Leave workflow · 请假发起与修订

**Try it · 试一试**　Move the end date back to July 10 to remove the change. Restore July 11 and save the revision. · 将结束日改回 7 月 10 日清除差异，再改为 11 日并保存修订。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Compare revised dates against the submitted leave request. Returning the end date to its original value removes that difference without restarting approval.

复核修订只看相对原单的变化，日期改回去应消除差异。

## Adaptation notes · 接入其他项目时的建议

**Request · 日期校验**　Keep the original interval visible during revision. · 修订时保留原时段供核对。

**Start · 发起选人**　Locate the node with an empty reviewer selection. · 缺审批人时定位到具体节点。

**Revise · 差异保存**　Label the action as saving changes and show a short difference summary. · 按钮标注保存修改，提交前列出变更项。

## Reference project · 参考项目

[芋道 Yudao · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/e197572cfff29c73502c73f89cb764d5db0abf2e) · [Reference · 项目参考](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
