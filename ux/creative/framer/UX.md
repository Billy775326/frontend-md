# Framer · Preview layout at different widths

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md?plain=1#L340) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/framer/DESIGN.md?plain=1#L400)

**给参与者的任务**　想看画板处于两个预设之间的效果。试试 712 像素，说明比桌面基准窄了多少。

## 页面断点预览 · User decision

A designer investigating an intermediate layout needs a reference width and the difference in pixels.

**体验目标**　黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。

## Journey · 操作路径

**试走路径**　打开桌面对照，选 624 像素，再恢复 800，核对比例。

`Compare to desktop` → `Set 624 px` → `Use 800 px`

After **Set 624 px** look for `78%` · After **Use 800 px** look for `100%`.

## Transfer and evaluation · 迁移与验证

Ask someone using a narrow phone to preview 712 px, report the loss from 800 px, find the last stacked layout and return to their starting width. If they report the screen width or retype 712, revisit the labels and return action. 请用窄屏手机预览 712 px，说明比 800 px 少了多少，找出仍然上下排列的最大宽度并返回原值。若参与者报出屏幕显示宽度或重新输入 712，应重新评估标签和返回操作。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Place the width input beside the board ruler, clear of the preview. Separate a fixed design width from fit-to-window scaling when the board overflows. See [cover, width and ruler states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/framer/DESIGN.md).

宽度输入跟随标尺，画板溢出时分清设计宽度与显示比例。

## Design preservation · 视觉保护

White type and an almost black artboard frame give the specimen visual priority.

Put width handles outside the artboard and pair them with an editable pixel value. Keep the active section centered.

**Trade-off** — Device presets alone miss failures between standard widths.

## Validate the canvas width

Measure the actual specimen against its requested width. Keep the ruler outside the artboard so it does not change the measurement.

Provide an editable pixel value and presets. Reject nonpositive widths alongside the value and keep the last valid canvas. Distinguish a scaled preview from its requested CSS width.

**交互取舍**　把标尺放在画板外，对照 800 像素设计宽度，切到非预设值时更新差额。

## Inspect a cover breakpoint · 核对封面断点

1. Apply a whole width from 240 to 1600 px with Enter, Apply, a preset or the slider. Keep the applied cover and its measurement during editing. On invalid submission, focus the field and identify the retained width. Escape restores that value.
2. Measure the laid-out cover before fitting it into the available space. Show both dimensions. Actual size confines sideways scrolling to the preview. Switching back to Fit keeps the layout width.
3. Use the 800 px desktop cover as the fixed comparison. Report measured width divided by 800 and the signed pixel difference. Opening or hiding the ruler preserves the width, draft and focus on its toggle.
4. Inspect 639 and 640 px in either order. Determine the layout from the position of the artwork relative to the copy. Remember the previous custom or desktop width for one-step return. Applying a new width independently ends the comparison trip.
5. Keep the last applied cover and any unsubmitted value while the notes are open. Closing the notes restores focus to their trigger. Gallery Reset starts again at 800 px in fit mode.

### 中文操作规则

1. 用回车、应用按钮、预设或滑杆设置 240 到 1600 px 的整数宽度。编辑时沿用生效的封面与测量结果。提交无效值时聚焦输入框，提示沿用的宽度。按 Escape 恢复该值。
2. 先测量排版完成的封面，再按可用空间缩放，同时显示排版宽度和显示宽度。原尺寸下只在预览区横向滚动。恢复适配时保持排版宽度。
3. 固定用 800 px 桌面封面作对照。用实测宽度除以 800，并显示带正负号的像素差。展开或收起标尺时保留宽度、草稿和按钮焦点。
4. 按任意顺序检查 639 和 640 px，根据插图相对文字的位置判断排版。记住切换前的自定义或桌面宽度，支持一步返回。另行应用新宽度后结束这次断点检查。
5. 查看说明时保留已生效的封面和未提交的输入。关闭说明后焦点返回入口。画廊重置后恢复 800 px 的适配预览。

[Example · 示例实现](../../../examples/gallery/framer.js) · [Browser checks · 浏览器验证](../../../tests/framer.mjs)

## Acceptance

Enter a width between two presets and verify the ruler and actual content width agree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#framer`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Set 624 px** and check for **624 px · Custom**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare to desktop**. Look for **100% of desktop**.
3. Use **Hide ruler** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-framer) · [Profile](../../../profiles/creative/framer.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
