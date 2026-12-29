# Mintlify · List documents

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md) · [Styles](../../../examples/gallery/mintlify.css) · [Interaction rules](UX.md)

A sky-to-cream band with layered clouds introduces a dense three-column reference page. Keep the parameter, snippet and local response aligned at the top. Pair Inter text with Geist Mono or a local monospace fallback. Use mint for active choices and the method badge.

天空蓝至奶油色的云层横幅下方为三列技术文档。参数、代码与本地响应顶部对齐。正文用 Inter，代码用 Geist Mono 或本机等宽字体。薄荷绿用于选中项和请求方法标记。

| Surface | Visual treatment |
| --- | --- |
| Parameter | Display the identifier and integer type above an outlined field. Show the accepted count or correction directly beneath. Red text and a matching edge distinguish invalid input. The active preset is mint with dark text. |
| Code | Use a charcoal panel, light mint code and an inset green active language. Distinguish Current example from Last valid example in text. Place copying, copied and denied feedback beside the sample. Preserve text selection for manual copying. |
| Response | Show an empty line before the first run. Put the result label and limit above locally scrollable JSON. A previous response keeps its original count. Align both language arguments along the right edge of the comparison rows. |
| Controls and theme | Use a black pill for Run and a contrasting neutral fill for disabled controls. Hover, press and focus have outer, inner and offset outlines respectively. The dark theme inverts primary surfaces and softens the clouds. At 980px or less stack input, example and response in that order. |

| 区域 | 视觉表现 |
| --- | --- |
| 参数 | 输入框上方显示标识符和整数类型，下方显示有效条数或修正方式。错误采用红色文字与同色边线。预设选中后使用薄荷绿底与深字。 |
| 代码 | 炭灰面板配浅薄荷绿代码，当前语言用深绿底。用文字区分当前示例与上一次有效示例。复制中、成功和受限反馈紧邻代码，保留手动复制的文本选区。 |
| 响应 | 首次运行前显示空状态。可局部滚动的 JSON 上方标出结果与数量限制。旧响应保留原条数。对照行中的两种参数写法靠右对齐。 |
| 控件与主题 | 运行按钮使用黑色胶囊，禁用态为中性灰底。悬停、按下、聚焦分别使用外边、内边及偏移轮廓。深色主题反转主表面明暗并弱化云层。宽度不超过 980px 时依次堆叠输入、示例和响应。 |
