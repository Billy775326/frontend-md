# Character.AI · A tea stop between trains

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md) · [Conversation styles](../../../examples/gallery/character.css) · [Guest workflow](UX.md)

Keep Mika’s portrait in view as the visitor moves between the chat, a download preview and saved suggestions. Set a single white card with a 26 px radius over the canal scene on a zinc canvas (#f4f4f5). Reserve near-black (#202024) for text, the primary pill and a ready send arrow. The [example](../../../examples/gallery/character.js) uses a fictional guide and original still illustration.

访客在试聊、下载预览和收藏之间切换时，始终能看到向导头像。浅灰锌色背景上，圆角 26 像素的白色对话卡与运河插画局部重叠。近黑色用于文字、主操作和可发送箭头。示例使用虚构向导与原创静态插画。

## Conversation states · 对话状态

| Element | Appearance |
| --- | --- |
| About Mika | Use an outlined pill on wide screens. In the standalone page, place guide details and a dark return pill in a rounded white dialog over a dimmed scene. |
| Topic | Use pale chips below the base composer or above the enhanced transcript. Give the current topic a darker fill and heavier text. A small dark dot with a white rim identifies a draft on another topic in the enhanced view. |
| History | Align visitor messages right and Mika’s replies left. Reverse the small bottom corner on the two bubbles. Fade the top edge when earlier messages are above the scroll area. |
| Follow-up | Keep outlined prompt pills below the transcript. Distinguish the extra reply with a bold “Mika suggests” line and show “Hide follow-up” in place of the original prompt. |
| Composer | Keep the placeholder and input at 16 px. Use a darker border around the entire focused field. The round arrow has a pale gray disabled fill for blank input and white on ink when ready. |
| Bookmark | Align a hollow bookmark with the lower edge of a reply. Fill it when saved. Keep the count beside Trip notes and give confirmation text its own line below the conversation. |
| Pointer and keyboard | Light buttons take a gray hover fill and primary actions lighten to #393941. Leave a 2 px gap around the dark keyboard outline. Keep focus distinct from the draft dot and bookmark fill. |

当前话题加深底色并加粗。增强版用白边小黑点提示其他话题中的草稿。访客消息靠右，向导靠左，向上还有历史记录时顶部渐隐。追问展开后显示粗体引导语与收起按钮。输入区整体描边表示焦点，只有空白时发送箭头呈灰色。收藏后书签变实心，数量与状态提示分别显示。键盘焦点与收藏、草稿标记分开。

## Keeping a suggestion · 保存建议

Keep the name and artwork fixed in the hierarchy. Divide the save view from its heading with a hairline. In the enhanced preview put the topic, message count and last reply together on a light inset. Pair the dark download pill with an outlined return. In Trip notes, separate entries with rules, underline the two actions for each reply and put Undo removal below the list. Empty notes show a bookmark hint and no download action.

保存预览保留头像和插画，增强版以浅灰内框呈现话题、消息数和末条回复。下载用深色胶囊，返回用描边。收藏列表按条目分隔，定位原文和移除使用下划线，撤销位于列表下方。空列表显示收藏方法并隐藏下载。

At 800 px and below use a shallow banner with the card overlapping its lower edge by 32 px. At 400 px and below let topic names wrap. Keep the composer outside the scrolling history and let long replies wrap within their bubbles.

宽度不超过 800 像素时，插画缩为横幅，白卡向上叠入 32 像素。到 400 像素时话题允许折行。输入框始终在消息滚动区之外，长回复在气泡内换行。
