# Lovable · A brief for a book club

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md) · [Studio styles](../../../examples/gallery/lovable.css) · [Draft and review rules](UX.md)

Use a single cream canvas (#f7f4ed). Keep the wordmark, path and project notes on one quiet line above a centered 690 px column. A stack of books identifies the personal brief and its preview. A sprout identifies the garden sample. Repeat that distinction in the heading and text. Use the same arrangement in both versions.

奶油色画布上方放置标识、路径和项目说明。正文居中，最宽 690 像素。个人需求和原型使用书本图案，园艺示例使用盆栽，标题和文字同步标明内容归属。两版保留相同布局。

## Type and surfaces · 字体与表面

Prefer Camera Plain Variable where locally installed. Use the system sans-serif offline. Set the main heading at 32–60 px, weight 600 with −0.025 em tracking. Use charcoal #1c1c1c for headings, translucent charcoal for reading copy and #5f5f5d for supporting text. Keep the main sheet off-white with a 16 px radius and a thin warm border. The held draft sits on the paper below the sheet.

优先使用本机已有的 Camera Plain Variable，缺少时使用系统无衬线字体。主标题 32–60 像素，字重 600，字距 −0.025 em。标题用炭黑，正文用半透明炭黑，辅助说明用深灰。近白色编辑区使用 16 像素圆角和暖色细边，下方在原纸面展示暂存的个人草稿。

## States · 状态

| Surface | Visual treatment |
| --- | --- |
| Editor | A visible label sits above a cream textarea. Empty fields show a muted prompt. Invalid input has a dark red border and a nearby message. Keep an interrupted build message separate from input validation. |
| Sample | Underline the active phrase on warm yellow. Pair it with one pressed pill and a short explanation. Keep the personal draft under its own heading. |
| Outline | Use numbered rows with thin dividers. Show “Required” on the reading list. Optional pages use a check and “Included” or a plus and “Include”. The sample uses plain descriptions in the same column. |
| Preview | Keep the personal brief above the page selector. Use a darker outline, tinted fill and heavier label for the selected page. Label the editable value for that page. |
| Project notes | In the file, present an off-white overlay on a dimmed canvas, three short notes and a charcoal return button. In the gallery use the shared reference view. |

输入框上方保留标签。空值显示占位提示，校验失败用暗红边框与就近文字。生成中断另行说明。示例中当前短语用浅黄底和下划线，选中的胶囊按钮加深描边和字重。提纲按编号分行，必选、已选和可选同时使用文字区分，示例提纲只读。原型页签沿用选中样式，字段标签随当前页变化。独立文件中的项目说明使用遮罩和圆角对话框，图库沿用共用资料页。

## Focus and width · 焦点与宽度

Keep actions at least 44 px tall. Give primary controls a charcoal fill and inset highlight. Use outlined secondary controls, pills for choices and an underlined link style for the failure simulation. Hover changes the surface tint. Press uses 80% opacity. Keyboard focus has a blue ring and soft shadow independent of selection.

At 640 px and below remove the path, reduce illustration height and narrow the sheet padding. At 420 px and below stack the main actions and let choices wrap. Keep long drafts inside the column.

操作高度至少 44 像素。主操作炭黑底加内高光，次操作用描边，选择项用胶囊形，故障模拟用下划线。悬停改变底色，按下透明度为 80%。键盘焦点用蓝色外环和柔和阴影，与选中态分开。宽度不超过 640 像素时隐藏路径，缩小插画与内边距。不超过 420 像素时主操作纵向排列，选项和长文本换行。
