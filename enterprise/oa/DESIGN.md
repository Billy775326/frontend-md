# OA / Task decisions · 审批退回与拒绝

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

> How does a reviewer send work back to a specific step? · 审批人如何把任务退回到指定节点？

**Role · 岗位**　Approver · 审批人　　**Design language · 设计语言**　Decision form · 审批决策表单

## Layout · 版面

Show the applicant and current review step above the decision. Return opens a target and reason. · 申请人与当前节点置于决策区上方，选择退回时展开目标节点与理由。

**Same action · 同一步操作**　Choose return · 选择退回

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Task decisions · 审批退回与拒绝 · DESIGN.md](design-en.png)](design-en.png) | [![Task decisions · 审批退回与拒绝 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Expose the target and separate rejection from revision. · 展示退回目标并分开拒绝与修订。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#oa` · Task decisions · 审批退回与拒绝

## Reference project · 参考项目

[芋道 Yudao · 96de5789](https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67) · [File change · 文件变更 2026-12-22](https://github.com/yudaocode/yudao-ui-admin-vue3/commit/9f79968fe6d00e8c3b0f5be3e762a3f99150dc6e) · [Reference · 项目参考](https://doc.iocoder.cn/bpm/task-todo-done/)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
