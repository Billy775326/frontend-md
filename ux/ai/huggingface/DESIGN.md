# Hugging Face · Atlas model repositories

[Upstream visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md) · [Behavior](UX.md) · [Styles](../../../examples/gallery/huggingface.css) · [Browser checks](../../../tests/huggingface.mjs)

Both examples use the Hub model page layout. The white canvas, hairline dividers, compact tags and dark gradient action follow the reference. The two Atlas illustrations, release picker and evaluation comparison are local design decisions.

两版都采用模型详情页的白底、细分隔线、紧凑标签和深色渐变主按钮。两套山脊插图、版本菜单及评测比较由本示例设计。

## Repository identity · 仓库身份

Keep the owner and slug in one monospace heading beside the revision and copy icon. Use a blue mark and cool mountain range for studio, a coral mark and warm range for field. Always include the owner in text. Task, library, language and license use small icons and quiet tinted backgrounds.

所有者、模型名、版本和复制图标组成一组。蓝色和珊瑚色标识分别对应 studio 和 field，始终显示完整名称。任务、库、语言和许可通过浅底标签分组。

## Control states · 控件状态

| Surface | Visual states |
| --- | --- |
| Search | Use a bordered white field with a magnifier. The open white list has a fine border and a soft shadow. Highlight the keyboard candidate in pale blue. Show both owner and slug or an empty-result hint. |
| Revision | A tag icon, short version and chevron form one control. When open, reverse the chevron and show Latest and Previous in a 212 px popup. Retain the current row’s checkmark and blue tint when focus moves to the other row. |
| Model card and files | A dark underline and heavier label mark the active view. The file view pairs a wrapping commit ID with an aligned file and size table. |
| Repositories | Keep the two choices in fixed order. Mark selection with a darker outline, subtle fill and a check. The comparison includes version and license under each name. Use gold bars for the selected column and gray bars for its peer, with numeric scores in both. |
| Import | The gradient button turns black while expanded. The inset panel has a monospace code block with soft wrapping, a copy button and either a pin checkbox or an explicit locked reference. |
| Copy and recovery | Busy copy has a progress cursor and text. Success names the copied reference. Manual fallback shows selectable text. Use muted disabled controls and a peach alert with the unresolved reference, Retry and the loaded release. |
| Brief | A white dialog over a dim backdrop in the exports. The gallery uses its existing reference view. |

搜索候选用蓝底，版本菜单展开时箭头翻转，勾号标明已选版本。文件页签带下划线。切换仓库时表头位置固定，数值和高亮同时传达结果。导入区展示锁定状态，复制失败时展示可选文本，版本不可用时保留原因与恢复入口。

## Input and density · 输入与密度

Use neutral hover and pressed fills, with an independent blue focus outline. At 760 px and below, place the repository choices before the model card and give interactive controls at least 44 px of height. At 565 px and below the import button occupies its own row. At 355 px and below, move revision and copy below the name. Let long IDs and code wrap visually without inserting spaces into copied text.

键盘焦点使用独立蓝色描边。窄屏先显示仓库选项，触控高度至少 44 像素。极窄屏把版本与复制移到名称下一行，长标识只在视觉上折行。
