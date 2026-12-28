# xAI · Model release notes

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md) · [Release styles](../../../examples/gallery/x.ai.css) · [Interaction rules](UX.md)

Keep the near-black #0a0a0a background continuous. Set the headline in universalSans, Inter or a system sans at 48–96 px. Place the version choices below it. The warm horizon and violet dusk belong to the introduction. Separate the change summary and the #191919 response panel with open space. Use a tracked monospace face for dates and a regular monospace for response values.

以接近纯黑的底色贯穿页面，几何无衬线标题下方放版本选择。暖色地平线和暮色渐变集中在首屏。正文留白分隔变更摘要和深灰响应面板。日期使用拉开字距的等宽字，响应内容保留代码缩进。

## Control states · 控件状态

| Element | Appearance |
| --- | --- |
| Release version | Outline both pills. Fill the chosen version in white with dark text. Leave space for a light blue focus ring outside either pill. Keep the date, stability and version together. |
| Migration notes | An outlined masthead action. The standalone file uses a dark bordered dialog with a white return pill, three note headings and a dim backdrop. The gallery reader highlights its selected entry. |
| Original response | Use a focusable inset for JSON with local scrolling. Keep Save original in the header in both reading and trial states. |
| Client check | The enhanced view aligns the expected type with the original response type. The outlined test action becomes Close client check on a lighter surface. Replace the original code block with a labeled dark editor while open. |
| Trial response | Brighten the border on hover and show a separate focus outline. Empty or malformed input gains a peach border and a corrective message. A syntactically valid type mismatch has a normal field edge and explains the mismatch below. |
| Adapter and recovery | A full label row surrounds the native checkmark. Underline on hover. Dim Restore sample while the draft matches its original. Frame readable output with a cool edge and errors with a warm edge. Use text to identify the outcome. |
| Pointer and keyboard | Keep all actions at least 44 px high. Outlined pills brighten on hover and darken when pressed. Keep the selected version light on hover. Use 4 px of space around the focus ring. |

选中版本白底黑字，焦点使用独立浅蓝外框。说明展开后显示三个条目和返回入口。试验区直接替换代码块，原始样本下载始终可用。空白或语法错误用浅橙边和文字提示，数据类型不符由下方结果区单独说明。兼容选项使用原生勾选标记，草稿与原样本一致时恢复按钮灰显。操作高度至少 44 像素。

## Narrow layouts · 窄屏

At 767 px and below shift the horizon below the controls and stack the change summary above the response. At 480 px and below omit the secondary masthead text and put actions on separate lines. Let long trial messages wrap independently from the JSON editor.

宽度不超过 767 像素时地平线移到控件以下，摘要在前，响应在后。到 480 像素时隐藏顶栏次要文字，操作分行显示。长结果独立换行，编辑器局部滚动。
