# CircleCI · Checkout test history

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/circleci/DESIGN.md) · [History styles](../../../examples/gallery/circleci.css) · [Attempt rules](UX.md)

Place the test name, revision controls and chronological attempts on cool gray (#f4f6f9). Use light Inter headings and a Space Grotesk wordmark with an Arial fallback. Reserve navy (#1c273a) for diagnostics and mint (#00db75) for the retry action.

冷灰底承载测试名称、提交选择与按时间排列的尝试。标题使用细体 Inter，字标使用 Space Grotesk，缺失时回退 Arial。深蓝色用于诊断区，薄荷绿色突出重跑操作。

## Attempt states · 尝试状态

| Surface | Appearance |
| --- | --- |
| Test context | The white header contains an outlined pill. Standalone files open a dark dialog with a mint return button and a dim backdrop. The gallery uses the shared reader. |
| Commit and pin | Use navy fill and white text for the active revision and pinned state. Keep totals alongside the revision controls. |
| Retry | The green pill brightens on hover and darkens on press. A muted Running label replaces the enabled state while the attempt is held. Put the three simulated outcomes on a separate line. |
| History | Pair every status with text. Use coral for failure, green for a pass, blue for running and gray for cancellation. Selected rows have a blue outline, pale fill and Viewing label. Retain attempt ID and duration. |
| Diagnostics | Use slate log cells with white monospace text. Give the pinned log a coral label. Show its compact failure summary when a different row is open without a pin. When the pinned row is selected, show a single copy of its output. |

| 区域 | 视觉表现 |
| --- | --- |
| 测试说明 | 白色页首使用描边胶囊按钮。独立版弹窗使用深色面板、薄荷绿返回按钮和遮罩，图库沿用共用阅读页。 |
| 提交与固定 | 选中提交和固定状态使用深蓝底白字，计数与提交控件放在一起。 |
| 重跑 | 绿色胶囊按钮悬停提亮、按下加深。任务挂起时呈灰色并标明运行中，模拟结束的三个操作单独成行。 |
| 历史 | 每个状态均有文字。失败为珊瑚色，通过为绿色，运行中为蓝色，取消为灰色。选中行使用蓝边、浅底与正在查看标记，保留尝试编号和耗时。 |
| 诊断 | 蓝灰色日志块使用白色等宽字体，固定日志以珊瑚色标记。增强版未固定且查看其他行时保留首轮失败摘要，选中已固定的首轮时只显示一次完整输出。 |

Use 46 px minimum button height and blue keyboard outlines. Below 791 px stack the two logs in reading order and wrap each attempt into two lines. Keep long diagnostics inside the log cell.

按钮高度至少 46 像素，键盘焦点使用蓝色外框。容器低于 791 像素时两份日志按阅读顺序上下排列，单次尝试分两行显示。长诊断文本在日志块内换行。
