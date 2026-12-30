# Lamborghini · Paint studio

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lamborghini/DESIGN.md) · [Styles](../../../examples/gallery/lamborghini.css) · [Interaction rules](UX.md)

Use pure black, oversized tightly spaced white type and a single gold comparison button. Both illustrative finishes use the same generated side profile. An sRGB matrix remaps the body colour while preserving neutral pixels.

纯黑底、紧排白色大标题和金色对照按钮。两种示意漆色共用一张生成的侧视图，sRGB 矩阵改变漆面颜色并保留中性灰。

| Surface | Visible states |
| --- | --- |
| Stage | Keep the same 2.4:1 frame at 1× and 2×. Align both crops side by side above 740 px and stack them on narrower screens. Keep the paint name outside the image. |
| Selection | Use sharp rectangular controls with hexagonal swatches. Give the current finish a white rule and a written selection in the caption. Show the crop and magnification below. |
| Actions | Use a darkening gold action with an underline when comparing, white outline buttons elsewhere and a black guide dialog. Underline hover, invert press and offset the white focus ring. Keep 48 px targets. |
| Failure | Replace only the affected frame with its named error and retry. Preserve the caption and neighbouring preview. |

| 区域 | 视觉状态 |
| --- | --- |
| 展台 | 1 倍和 2 倍均用 2.4:1 画幅。740 像素以上并列对齐，窄屏上下排列，色名在图外。 |
| 选择 | 直角按钮配六边形色样。选中项有白线和已选文字，下面显示取景与倍率。 |
| 操作 | 金色按钮按下加深，对照时显示下划线。其余按钮白色描边，说明弹窗黑底。悬停加下划线，按下反白，焦点为白色外环。触控区至少高 48 像素。 |
| 失败 | 仅在出错画幅显示带色名的错误与重试，保留说明和相邻预览。 |
