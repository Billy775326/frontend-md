# Mistral AI · Support pilot

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md) · [Styles](../../../examples/gallery/mistral.ai.css) · [Interaction and acceptance](UX.md)

Both pages use the same generated [sunset landscape](../../../examples/gallery/mistral-sunset.webp). Frame the peak on the right and keep the title on the bright side of the sky. The hero spans the full gallery width in both modes. A red, orange, yellow and cream band separates the setup from the footer. The panel and control states below are local decisions for this example.

两版沿用同一张为本案例生成的日落山景。右侧留出山峰，左侧以浅色天空承托标题。整幅山景在图库和离线页保持同宽，页底以红、橙、黄和奶油色渐变带收尾。

## Typography and surfaces · 字体与表面

Use PP Editorial Old with Times New Roman and Georgia fallbacks at 84 px and 1.05 line height for the main display. Use Inter with an Arial fallback for labels, headings and body copy. The offline files rely on installed fonts. Use #1f1f1f ink over white or #fff8e0 cream. Keep a thin #e6d5a8 border and 12 px corners on the setup. Buttons have 8 px corners and a minimum height of 44 px.

主标题使用衬线字体，正文和控件使用无衬线字体。离线页面按本机字体回退。奶油色表单以细边框分区，控件使用 8 像素圆角。

## Visible states · 视觉状态

| Element | Visual treatment |
| --- | --- |
| Hosting choice | The two labels share an edge. Dark orange text and a 3 px orange rule mark the active path. Inactive labels are grey. Hover adds a lighter rule. Focus has a separate outline. |
| Requirements | The closed control ends with a plus. Expanded, it shows a minus above three numbered steps. Use serif figures with short sans-serif instructions. |
| Region and host picker | A white field shows a label, current value or prompt, and chevron. The open field has an orange edge and inverted chevron. Its white popup aligns to the trigger width. Each item has a name and a second line with location or resources. Cream fill and a check identify the saved option. Focus draws an inset outline independently of selection. |
| Confirmation | Empty checkboxes have a white center. A checked box uses a white tick on ink. The inactive API confirmation uses a dull beige fill and readable grey label. Keep the full label in the touch target. |
| Inventory and readiness | Keep values aligned on pale paper. The UX view shows actual and required GB, spare capacity or shortfall in words, and thin bars capped at the minimum. Missing requirements use dark rust text. A successful check has an explicit result. |
| Recovery and review | White secondary buttons sit beside the orange action. Use dark text on #fa520f for contrast. Hover lightens the fill and press darkens it. Validation appears below the panel. The plan dialog has a cream surface, dark backdrop, labeled values and separate edit and download actions. |
| Project needs | In the standalone page a white reading dialog holds the three project constraints. The gallery uses its shared brief view. Both return to the current setup. |

展开选单时，已选值使用勾和浅黄底，键盘焦点单独描边。主机读数用数值、文字和短条表示，不以颜色单独表达失败。确认框有未选、已选和禁用状态。准备条件校验与计划生成均在本地即时完成。

## Narrow layouts · 窄屏

Below 1024 px reduce side padding. Below 800 px place one set of results directly under the selection and stack the numbered steps. Below 560 px give the two hosting buttons equal space, move the checklist control onto its own line and use a 40 px display over a lighter image crop. Keep the popup scrollable within the available height. Preserve the full-width closing band.

窄屏只显示当前路径的一套表单和结果。选单保持与触发按钮同宽，高度受可用空间限制。检查 320 像素宽度下的数字、原因、操作按钮和菜单边缘。
