# Framer · Canvas width

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md) · [Styles](../../../examples/gallery/framer.css) · [Interaction rules](UX.md)

Place the North journal cover on a near-black (#090909) editor. Use tightly tracked white GT Walsheim Medium with Arial fallback. A violet, magenta and orange sky and layered ridges belong to the publication. Keep the controls outside the blue canvas outline.

在近黑色（#090909）编辑区展示 North 杂志封面。白色标题使用紧字距 GT Walsheim Medium，回退至 Arial。紫、洋红、橙色天空与层叠山脊只用于刊物插图。控件位于蓝色画布轮廓之外。

| Surface | Visible states |
| --- | --- |
| Journal | At 640 CSS px and above, place the two-line headline and landscape side by side. Below 640 px, use a wide crop under the text. Keep the masthead and issue on both covers. |
| Size | Show the applied width in white and the displayed width in gray. Use a dark numeric field with a fine gray border and blue slider. Invalid input has a coral border and a message below the form. The pan hint sits outside the unscaled cover. |
| Compare | Keep the layout name visible with the ruler closed. The open ruler has a white 800 px tick centered on its 0–1600 px scale, blue fill and a signed difference away from baseline. Outline the active breakpoint and expanded button in blue. The return pill includes its exact width. |
| Controls | Use white for Apply and charcoal for secondary pills. Hover adds a light edge, press slightly shrinks buttons and focus shows a #0099ff ring on controls and scroll region. The standalone notes dialog uses charcoal with a dim backdrop. |
| Host | At 590 px and below, move the file name and slider to separate lines. Allow controls to wrap with at least 44 px height. Only the specimen shrinks in fit mode. |

| 区域 | 视觉状态 |
| --- | --- |
| 杂志 | 排版宽度达到 640 CSS px 时，两行标题与风景图左右并列。低于 640 px 时，宽幅插图放在文字下方。两种排版都保留刊名和期号。 |
| 尺寸 | 生效宽度用白色，显示宽度用灰色。深色数字框配灰色细边框，滑杆为蓝色。无效输入显示珊瑚色边框，错误文案位于表单下方。原尺寸平移提示位于画板外。 |
| 对照 | 标尺收起时保留排版名称。展开后，0–1600 px 刻度中央用白线标出 800 px，蓝色填充对应当前值，偏离基准时显示带正负号的差额。选中断点和展开按钮使用蓝色描边。返回按钮标出原宽度。 |
| 控件 | 应用按钮为白色，次要按钮为炭灰色胶囊。悬停加亮边缘，按下略缩小，控件和滚动区域聚焦时出现 #0099ff 蓝环。独立页说明弹窗使用炭灰色背景与暗色遮罩。 |
| 宿主 | 编辑区不超过 590 px 时文件名和滑杆各占一行，控件可以换行，高度至少 44 px。适配时只缩放封面。 |
