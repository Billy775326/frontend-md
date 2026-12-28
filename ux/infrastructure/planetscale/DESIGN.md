# PlanetScale · Schema comparison

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md) · [Styles](../../../examples/gallery/planetscale.css) · [Interaction rules](UX.md)

Use a single 16px/24px monospace rhythm. Weight, ASCII tree branches and dotted rules establish order on #fafafa. Keep the branch names and the changed field readable in the same type scale.

全页采用 16px 字号、24px 行高的等宽字体。在 #fafafa 底色上用字重、ASCII 树和点线区分层次。分支名和变化字段保持同一字号。

| Surface | Visual treatment |
| --- | --- |
| Direction | Dotted rules frame the two endpoints and a square #f35815 swap button with dark text. Hover lightens the orange and press deepens it. |
| Schema and diff | White columns share a baseline. A gray strip carries + ADD and a yellow #fed54a strip carries − DROP. The words and signs work without color. |
| Notes, disclosures and retry | A 44px minimum white control has a gray edge, blue hover, darker press and an offset blue keyboard ring. An open disclosure retains a blue edge and pale fill. Standalone notes have a dark backdrop. |
| Impact and review | Populated values and literal NULL occupy ruled rows. The unavailable state replaces rows with a message and retry. Review and undo have orange edges. Disabled review uses a gray fill beside a written reason. |
| Compact view | At 680px or below stack Before above After, with the orange control alongside both labels. At heights up to 520px the direction band stays in flow. |

| 区域 | 视觉表现 |
| --- | --- |
| 比较方向 | 两道点线框住两端名称。交换按钮为 #f35815 直角橙底深色文字，悬停变亮，按下加深。 |
| 结构与差异 | 白底两栏基线对齐。灰底标出 + ADD，#fed54a 黄底标出 − DROP，符号与文字同时说明方向。 |
| 说明、展开与重试 | 白底灰边，高度至少 44px。悬停浅蓝，按下加深，键盘焦点为外置蓝框。展开时保留蓝边浅底。独立页面的说明弹窗使用深色遮罩。 |
| 影响与审核 | 非空值和 NULL 按点线对齐。不可用时用提示和重试按钮替代数据行。审核与撤销用橙边，禁用时置灰并在旁说明原因。 |
| 窄屏 | 宽度不超过 680px 时变更前后的结构纵向排列，橙色按钮靠在两端标签旁。高度不超过 520px 时方向栏随页面滚动。 |
