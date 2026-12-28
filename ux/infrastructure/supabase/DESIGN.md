# Supabase · Row editor

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md) · [Styles](../../../examples/gallery/supabase.css) · [Interaction rules](UX.md)

Pair a white member grid with a #1c1c1c editor. Use Inter or an offline sans-serif fallback, monospace for record IDs, 8px spacing and quiet gray borders. Emerald marks the current key and the single enabled save action.

白色成员表与 #1c1c1c 编辑区并排。采用 Inter 或离线无衬线字体，编号使用等宽字。以 8px 为间距单位，灰色边线分区。翠绿色突出当前主键和可用的保存操作。

| Surface | Visual treatment |
| --- | --- |
| Grid | An outlined key button and tinted row with a green leading edge mark selection. Keep the ID, stored city, role and state columns aligned. A text count below the table covers hidden rows and no results. |
| Editor | Give the draft input a white label, dark fill and gray rim. Invalid input gets a coral edge and correction text. The comparison has a monospace arrow and green replacement. Pending review adds an emerald outline and key. |
| Controls | Use 6px corners and 44px minimum targets. Secondary buttons use neutral hover and pressed fills suited to each panel. Save uses dark text on #3ecf8e, lighter green on hover and #24b47e on press. Disabled actions turn gray. Keyboard rings contrast with both backgrounds. |
| Conflict and width | An amber frame groups both versions and recovery actions. A white dialog holds standalone schema notes. Stack the editor at 900px or below. Compact the columns at 520px and let long cities wrap. |

| 区域 | 视觉表现 |
| --- | --- |
| 表格 | 选中行使用描边主键按钮、浅绿底和绿色左边线。主键、已存城市、角色与状态按列对齐。表下显示行数、当前行被隐藏或无匹配结果。 |
| 编辑区 | 草稿框用白字标签、深底和灰边。无效输入显示珊瑚色边框与修正提示。等宽箭头连接旧值与绿色新值。待保存时增加绿色边线与主键。 |
| 控件 | 圆角 6px，高度至少 44px。次要按钮在各自底色上用灰阶区分悬停与按下。保存用 #3ecf8e 底深色字，悬停变亮，按下为 #24b47e。禁用时置灰，键盘焦点框适配深浅底。 |
| 冲突与宽度 | 琥珀色边框圈出两个版本和恢复操作。独立文件中白色弹窗展示表结构。宽度不超过 900px 时编辑区移到下方，不超过 520px 时压缩列间距，长城市名允许换行。 |
