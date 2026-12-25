# Interaction patterns · 交互模式

[Design process](../FRONTEND.md) · [设计流程](../docs/FRONTEND.zh-CN.md) · [Shared rules · 通用规则](../UX.md) · [Case index · 案例](../ux/README.md)

Start from the task. Pick a pattern only when the same object, scope and recovery problem recur. A case links to its most consequential choice. Other patterns can coexist. Keep the visual language in DESIGN.md, portable expectations in UX.md, layout choices here, control states in the component and business effects in the workflow.

先找用户要做的判断。案例链接指向最影响结果的一项取舍。仅在对象、范围和恢复条件相同时复用。视觉由 DESIGN.md 约束，通用体验写入 UX.md，按需选布局，组件落实状态，业务流程决定操作后果。

[Try the workspace · 试用工作区](https://github.com/Billy775326/frontend-md/wiki/Workspace-navigation) · [Evidence and examples](../FRONTEND.md#working-with-unfamiliar-products) · [依据与示例](../docs/FRONTEND.zh-CN.md#未用过的产品如何判断)

| Problem · 设计问题 | Pattern · 交互模式 |
| --- | --- |
| Switch modules repeatedly · 反复切换模块 | [Workspace navigation · 工作区导航](navigation/sidebar.md) |
| Reopen a configuration · 返回配置 | [Persistent summary · 常驻摘要](navigation/topbar.md) |
| Change views of one object · 同一对象切视图 | [Switching views · 同级视图切换](navigation/tabs.md) |
| Trace a dependency · 追溯层级 | [Ancestry and paths · 层级与路径](navigation/breadcrumb.md) |
| Resume after reflow · 重排后返回 | [Return to an item · 原位返回](navigation/return.md) |
| Read a source in place · 原位查证 | [Reading in context · 连续阅读](layout/reading.md) |
| Inspect spatial details · 核对空间细节 | [Canvas tools · 画布工具](layout/canvas.md) |
| Read successive objects · 连续阅读 | [Selection and detail · 选中与详情](layout/inspector.md) |
| Follow a time range · 定位时间段 | [Playback and time · 播放与时间定位](layout/playhead.md) |
| Preserve the right draft · 分隔草稿 | [Scoped input · 输入归属](forms/draft.md) |
| Compare records · 跨行比较 | [Aligned comparison · 对齐比较](tables/comparison.md) |
| Process the next item · 连续处理 | [Queue decisions · 队列处理](tables/queue.md) |
| Read while data changes · 更新中阅读 | [Live updates · 实时变化](feedback/live.md) |
| Recover partial work · 恢复部分失败 | [Retry boundary · 重试范围](feedback/retry.md) |
| Interrupt briefly · 短暂中断 | [Temporary dialog · 临时弹窗](overlays/dialog.md) |
| Verify consequences · 核对后果 | [Review before acting · 操作前复核](forms/review.md) |
| Resume by keyboard · 键盘继续操作 | [Focus recovery · 焦点恢复](accessibility/focus.md) |
