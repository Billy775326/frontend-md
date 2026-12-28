# Claude · Letters from the coast

[Upstream palette](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L6-L24) · [Button variants](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L140-L153) · [Interaction rules](UX.md) · [Manuscript styles](../../../examples/gallery/journeys/styles.css) · [Browser checks](../../../tests/claude.mjs)

The warm paper, serif display type and coral action colors come from the visual reference. The following states are local decisions for the manuscript editor. Keep the coastal illustration and the same reading measure in both versions.

暖白纸面、衬线标题与珊瑚色沿用视觉参考。以下状态是本项目对文稿编辑器的补充。两版使用相同的海岸插画和阅读栏宽度。

## Rewrite controls · 改写控件

| State | Appearance in the manuscript |
| --- | --- |
| Editing | Place the original sentence, labeled text area and feedback together on warm paper. Use serif type for prose and sans serif for labels and counts. |
| Available | Reserve solid coral `#cc785c` for committing a change. Use dark ink for the label. Cancel stays neutral. In the UX version, Try in paragraph is a secondary action. |
| Hover and press | An enabled primary button darkens to `#a9583e` with white text. Maintain the same border width and layout. |
| Keyboard focus | Keep the two-pixel focus outline separate from the field border. A focused invalid field retains both cues. |
| Blank or whitespace | Show the field error in rust text below a rust border. Disabled Apply my wording and Try in paragraph use the reference's warm gray `#e6dfd8` with local muted ink `#66615c`. Keep both labels readable, without underlining, a pointer cursor or hover and press color changes. |
| Narrow layout | At 440 px and below, Apply and Cancel share a row. The preview action spans the next row with an underline only when available. Keep the action positions stable across validation changes. |

改写有效时，应用按钮使用珊瑚色，悬停和按下时加深。空白输入的错误信息紧贴文本框，焦点外框和错误边框分别显示。禁用的应用和试读按钮统一使用暖灰底色，移入和按下时保持原样。窄屏将试读排在下一行，只有可用时显示下划线。

## Reading and review · 试读与审阅

Keep the original and proposed wording explicitly labeled. The reading preview shows which version is selected with a dark fill and light type. A decided passage shows its outcome and an undo action. The review count and two progress marks remain above the essay.

原文和建议稿各有文字标签。试读时选中版本用深底浅字，已处理段落显示结果和撤销入口。审阅计数和两段进度标记保留在文章上方。
