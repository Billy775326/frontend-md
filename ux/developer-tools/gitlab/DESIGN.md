# GitLab · Pipeline #240

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md) · [Pipeline styles](../../../examples/gallery/gitlab.css) · [Retry rules](UX.md)

Use a graphite masthead and log surface (#18171d) on off-white (#fcfbfc). Reserve the pixel gradient for the right of the pipeline heading. Give branch, commit, job IDs and logs the same monospaced voice. The four square job buttons form a dependency graph. Build leads to Tests, which branches to Docs and Package. Use one line for the shared prerequisite and a fork for the parallel consumers.

石墨色页首与日志区置于近白背景。紫、粉、橙像素渐变只放在标题右侧。分支、提交、任务编号和日志使用等宽字体。四个直角阶段块组成依赖图。Build 连向 Tests，再分叉连接处于同一级的 Docs 和 Package。

## Job states · 任务状态

| Element | Appearance |
| --- | --- |
| Details | Place a white inverse action in the masthead. In the standalone view, the open dialog shows the branch, runner and dependency with a dark return action. |
| Job | Keep the number, name and state together. Use text with a check, cross, pause, arrow or ellipsis for Passed, Failed, Blocked, Ready or Running. Give the selected job a graphite fill, white text and orange left rule. |
| Log | Echo the active job and ID in the header. Set wrapped output inside an orange rule. In the enhanced edition use a light outline on the dark prerequisite button. Build has no prerequisite button. |
| Trace | Use an ink outline on the closed control, peach fill on the expanded control and a pale strip for all three dependency edges. The two edges leaving Tests stay separate. |
| Preview | Attach the light plan to the bottom of the dark log. Show the count in the heading and a preview label on the same row. The enhanced view gives each included job a phase and puts exclusions below the grid. |
| Stale plan | Replace the obsolete job count and start button with a change notice, Refresh scope and Cancel retry. Keep the job graph visible. |
| Running and complete | Put the active stage and waiting count above the runner action. Once complete, show the reused jobs and restart control in the same region. |

当前任务以深色底、白字和橙色侧线表示。状态使用符号加文字。日志标题重复当前任务和编号。展开依赖时按钮用浅桃色，路径分列。重试预览紧接日志下方，增强版逐项标注先后关系，另列复用项。状态过期后用变更提示与刷新操作替换旧计数和执行按钮。运行进度、完成结果和重新演练入口沿用同一区域。

## Controls and width · 控件与宽度

Keep buttons at least 47 px high with corners no larger than 2 px. Use a graphite primary, pale outlined secondary and underlined simulation control. Distinguish hover with a fill change and keyboard focus with violet on paper or peach on graphite. Keep the job selection visible when focus moves to a different control.

At 940 px and below stack ID, name and state inside each job. At 640 px and below turn the diagram downward, keep the two consumer jobs side by side and move the gradient beneath the title. Wrap logs locally. Give the confirmation and cancellation actions separate rows.

按钮至少高 47 像素，圆角不超过 2 像素。主操作使用深底，次操作用描边，模拟事件使用下划线。悬停改变底色，键盘焦点在浅底用紫色、深底用浅桃色。宽度不超过 940 像素时任务信息分行，到 640 像素时图向下展开，两个下游任务并列。窄屏日志折行，确认和取消各占一行。
