# DeepSeek · Ocean science questions

[Upstream visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md) · [Interaction rules](UX.md) · [Local styles](../../../examples/gallery/deepseek.css) · [Browser checks](../../../tests/deepseek.mjs)

The sky, translucent composer, outlined options and cobalt send arrow come from the visual reference. The editing, recovery and delivery states below are local decisions for the classroom example.

浅蓝天空、半透明输入框、描边选项和蓝色发送箭头沿用视觉参考。以下编辑、恢复和发送状态由本项目为课堂示例补充。

## Composer and recovery · 输入与恢复

| State | Visible cues |
| --- | --- |
| Writing | Keep the question above the two answer options and the round send arrow. A blue outline encloses the composer on focus. Show an inline prompt for blank input and a character count near the limit. Disabled Send has a gray fill and muted arrow. |
| Answer options | An inactive pill has a thin blue-gray edge. An active one has blue text and a tinted fill. Hover darkens the active fill. Keyboard focus draws an independent 3 px outline. |
| Sample questions | Keep the three sample pills below the composer. Use a translucent surface at rest, a white surface on hover and the same focus outline as the answer options. Stack them on narrow phones. |
| Replaced question | Inside the composer, a fine divider separates the controls from **Before sample**, a single-line excerpt and **Undo sample**. Let the excerpt truncate first. Keep the undo icon and full label visible in a 44 px tall outlined pill. Hover is white, press is pale blue and keyboard focus has a blue ring. The row takes no space when absent. |
| Edited sample | **Previous edit** and **Swap back** use the same position and treatment. In the UX version the separately saved copy appears below the composer with its own text, options and underlined actions. |
| Offline and queued | A broken connection icon, **Offline** and Retry mark failure. A clock and explicit count mark a queued question. Read-only options lose their filled button treatment. The recovery row is absent while the question is locked. |
| Delivered | A checkmark and receipt precede the question and answer. New question and Download Q&A share the lower edge of the response. |

示例覆盖文字后，在输入框内用细线分隔原文摘要和撤销操作。窄屏先截短摘要，保留完整按钮。手动保存的副本单独显示在框外，避免和刚刚替换的改写混淆。排队时隐藏可改写内容的控件，使用时钟和数量指明待发状态，收到回答后显示勾号与回执。
