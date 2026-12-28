# Nuxt · Module library

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md) · [Catalogue styles](../../../examples/gallery/nuxt.css) · [Compatibility rules](UX.md)

Use a near-black canvas (#0a0a0a), charcoal cards (#111111) and controls one level lighter (#171717). A soft green glow below the header leads to a two-tone heading. Use Outfit at weight 500 for the heading and Inter for controls, falling back to system sans-serif. Mint (#00dc82) identifies the main action, module illustrations and supported combinations. Keep code in a separate monospace window.

近黑画布上使用炭黑卡片和略亮的控件。页首下方的绿色微光衬托双色标题。标题优先使用字重 500 的 Outfit，控件优先使用 Inter，缺少时使用系统无衬线字体。薄荷绿用于主操作、模块图标和兼容状态，命令使用独立的等宽代码区。

## State vocabulary · 视觉状态

| Element | Appearance |
| --- | --- |
| Project setup | The high contrast white action stays in the masthead. In standalone files use a dark, thinly outlined dialog with a green return button. Use the shared reference panel in the gallery. |
| Framework and rendering | Give each two-way selector a persistent label. Use a charcoal capsule and white, heavier type for its active choice. |
| Module card | Align an outlined icon with the module title. Separate the summary and health row with a dashed rule. Pair compatible with a green check. Use an amber exclamation mark and explicit text for version, rendering and unknown support. |
| Details | The expanded button gets a green tint and a “Hide details” label. Put the ID, technical note and any eligible command below a divider in the same card. |
| Selection | Use a plus with “Add to list”, a check with “In list” or amber “On hold”. Keep maintenance information visible independently. |
| Combined list | Use a #091f16 band with a #083e28 ring for the project, counts and exclusion reasons. The expanded state shows either a dark code window or guidance for an empty selection. |
| Copy | Use a white action beside the code. Show copying, completion or the manual fallback inside the command window. Use an amber message for an outdated copy. |

页首的白色按钮打开项目说明，独立版使用带绿色返回按钮的深色对话框，图库沿用资料页。框架和渲染方式各有独立标签，选中项用炭黑胶囊和加重白字。卡片用虚线分隔简介与维护信息。兼容状态带绿色对勾，限制和未知状态用琥珀色感叹号及文字。

展开按钮加绿色底色并显示收起文案，详情紧邻当前模块。清单用加号、对勾和暂缓文字区分选择状态。深绿提示带展示项目环境、数量及排除原因，展开后展示命令或空选择引导。复制中、完成及手动复制提示位于代码区，旧清单提示使用琥珀色。

## Input and width · 操作与宽度

Keep targets at least 44 px high with 6 px corners except for pill selectors. Hover lifts dark fills, press darkens neutral controls and busy copy buttons dim. A 2 px mint focus ring with a 3 px gap remains visible alongside selection.

Below or at 900 px give the list control a full row. At 720 px stack the modules and give each selector a separate row. At 470 px place Copy below its command. Allow long commands to wrap in the window while retaining a single line of source text.

控件至少高 44 像素，分段选择之外使用 6 像素圆角。悬停提亮深色底，按下时加深中性控件，复制中降低亮度。键盘焦点用间距 3 像素的 2 像素薄荷绿外环。宽度不超过 900 像素时清单入口独占一行，720 像素时模块与两组选项各自分行，470 像素时复制操作移至命令下方。命令允许视觉折行，复制结果仍为单行。
