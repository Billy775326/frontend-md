# Vite · Build breakdown

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md) · [Report styles](../../../examples/gallery/vite.css) · [Timing rules](UX.md)

Use a near-black canvas (#16171d) divided by thin violet-gray rules (#3b3440). Keep the elapsed time in a textured electric violet cell. Set headings in APK Protocol with Inter or Arial fallback, labels in Inter and timings in monospace. Keep the bright ring for the unit switch.

近黑色画布以紫灰细线分格，电紫色纹理单元格承载总耗时。标题优先使用 APK Protocol，回退 Inter 或 Arial。标签使用 Inter，耗时数字使用等宽字体。仅单位切换按钮使用紫色光环。

## Timing controls · 计时控件

| Surface | Appearance |
| --- | --- |
| Build inputs | Use an outlined action in the dark project bar. Show the standalone file’s notes on white over a dim backdrop with a dark return action. The gallery uses its reference reader. |
| Runs | The current build uses solid violet bars. Comparison adds striped bars and a second row of aligned values. Print both build IDs. The comparison switch gains a tinted background when on. |
| Phase rows | Draw fine vertical ticks on a common track. Show phase, numerical value and expansion sign. An open phase has a lavender edge, tinted fill and minus sign. In the enhanced edition repeat the plugin and duration beside its name. |
| Details | Keep plugin, resource and raw times in a darker cell under the chart. Use a separate line for changes in milliseconds and percentage points. Give the collapse button an outline. |
| Missing span | Replace the current total with Incomplete and the missing value with Missing. Leave its track empty. Give the warning its own amber strip. Use a dashed edge and no glow for the disabled unit switch. |
| Focus and press | Use an inset white-violet focus line on full rows and an outer line on buttons. Lighten the surface on hover and deepen its violet tint on press. Targets are at least 44 px tall. |

| 区域 | 视觉表现 |
| --- | --- |
| 构建输入 | 深色项目栏使用描边按钮。独立版在遮罩上展示白底说明和深色返回操作，图库沿用共用阅读页。 |
| 构建对比 | 本次使用紫色实心条，上次使用斜线纹理条和对齐的第二行数值。标明两次构建编号，开启对比的按钮增加底色。 |
| 阶段 | 统一轨道上绘制浅色竖刻度，展示阶段、数值和展开标记。展开行使用浅紫边线、紫色底和减号。增强版在名称旁复述插件与毫秒值。 |
| 明细 | 下方深色区域显示插件、资源和原始计时，另起一行列出毫秒变化与百分点变化。收起按钮使用描边。 |
| 缺失计时 | 本次总耗时改为不完整，缺失项显示文字并留空轨道。琥珀色提示独占一行，单位切换禁用时改为虚线边框并移除光环。 |
| 焦点与按压 | 整行使用内嵌浅紫焦点框，按钮使用外框。悬停提亮，按下加深紫色。操作目标高度至少 44 像素。 |

At 760 px and below place the total under the heading and each pair of bars below the phase name. At 510 px and below stack comparison and unit controls.

容器宽度不超过 760 像素时总耗时移至标题下，条形图移至各自阶段名下方。不超过 510 像素时，对比和单位切换分行排列。
