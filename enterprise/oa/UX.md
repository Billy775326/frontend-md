# OA / Task decisions · 审批退回与拒绝

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

> How does a reviewer send work back to a specific step? · 审批人如何把任务退回到指定节点？

**Role · 岗位**　Approver · 审批人　　**Design language · 设计语言**　Decision form · 审批决策表单

**DESIGN.md + UX.md**　Expose the target and separate rejection from revision. · 展示退回目标并分开拒绝与修订。

**Same action · 同一步操作**　Choose return · 选择退回

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Task decisions · 审批退回与拒绝 · DESIGN.md](design-en.png)](design-en.png) | [![Task decisions · 审批退回与拒绝 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#oa` · Task decisions · 审批退回与拒绝

**Try it · 试一试**　Choose the department lead, change the reason and return the task. Verify the destination and undo. · 选择部门经理，修改理由后退回。核对目标节点并撤销。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../patterns/forms/review.md)　Reveal the destination selector inside the return action. Rejection has different consequences and must never reuse a pending return reason silently.

仅退回操作展开目标节点，拒绝不能默认沿用退回理由。

## Adaptation notes · 接入其他项目时的建议

**Task queue · 待办定位**　Retain the current filters and row when returning from task detail. · 办理后恢复筛选与行位置，移出待办时明确下一条任务。

**Return task · 退回节点**　Show the destination in the final action. Keep the reason if the target changes. · 确认动作显示目标节点，节点失效时保留理由并重新选择。

**Reject task · 拒绝审批**　Separate rejection from return and name its process consequence before submission. · 将拒绝与退回分开，提交前说明拒绝对当前流程的影响。

## Reference project · 参考项目

[芋道 Yudao · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/9f79968fe6d00e8c3b0f5be3e762a3f99150dc6e) · [Reference · 项目参考](https://doc.iocoder.cn/bpm/task-todo-done/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
