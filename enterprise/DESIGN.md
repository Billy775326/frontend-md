# Enterprise workflows · 企业交互设计

[Tasks](README.md) · [Styles](styles.css) · [Controls](controls.js) · [Browser checks](../tests/enterprise.mjs)

Start with the decision a person makes at work. Group by category and let the user filter by task, role, reference project and design language. Multiple approaches can coexist in any category. Use the same Wiki gallery and UX questions as the other examples.

先明确岗位和决策，再选择布局。同一分类可收录不同项目、不同岗位或同一任务的不同交互方案。按业务流程、岗位、参考项目和设计语言组合筛选。

## Interaction · 交互

- Keep the task and fictional inputs identical across modes. Render the action on the page. Explain scope and recovery where the user can act. Verify an observable result at the shared checkpoint.
- Choose a surface to suit the job. Keep quantities near their materials on the warehouse floor. Keep date controls together on a mobile request. Show assignment and inheritance in separate rows during access review.
- Keep one draft per case. Switching language or design mode preserves it. Undo reverses a local confirmation. Reset restores the selected example. Reload clears all drafts. No writes leave the browser.
- Label simulated records explicitly. Billy is a sample alias. Keep real projects in the reference section with pinned source lines. Describe any project-specific proposals separately from observed behavior.

两版共用一批模拟记录与操作节点。仓储场景让数量与物料相邻，移动表单聚合日期，权限管理区分直接与继承。确认、撤销和重置只影响本地示例。参考项目保留版本与行号，示例业务数据和交互由本项目编写。

## Display · 显示

Use system fonts with 16px body text, explicit form labels and visible keyboard focus. Use semantic light and dark colors from styles.css. At 940px and below stack comparison panels. Keep wide tables locally scrollable and long labels readable. No decision depends solely on color, motion or hover.

深浅色跟随系统。窄屏纵向对照，宽表局部滚动。键盘焦点可见，状态配文字。验收覆盖中英文、键盘切换、失败修正、确认撤销、离线运行及同类对照。
