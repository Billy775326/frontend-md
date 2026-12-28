# Jenkins · Console output for Build 419

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md) · [Console styles](../../../examples/gallery/jenkins.css) · [Reading and recovery](UX.md)

Keep the Jenkins documentation layout. A charcoal masthead (#212529) holds the illustrated mark, project path and build metadata. Set the console title and section headings in Georgia over white paper. Give the stage index 23% of the content width with a 200 px minimum. Thin rules separate the index, output and simulation controls. Close with the blue footer (#1077ad).

保留 Jenkins 文档页的结构。炭黑色页首容纳插画、项目路径和构建详情入口。白底上使用 Georgia 衬线标题。左侧阶段目录占正文宽度的 23%，至少 200 像素。目录、日志和模拟操作之间用细线分隔，页尾用蓝色。

## Console states · 日志状态

| Element | Appearance |
| --- | --- |
| Stage index | Align three-digit anchors in a muted column. The current stage has a blue inset rule and pale blue fill. Keep the failure jump visually separate. |
| Output | Use 14 px monospace on #f9f9fa, a 28 px line box and a fixed number gutter. Cap the window at ten lines. Shrink to fit shorter excerpts. |
| Selected line | Give the row a blue underline, a light blue background and a stronger number. Keep the missing filename in dark red. Pair the red build status with a cross and the words “Build failed”. |
| Follow status | Put the current line or latest output heading above the log. Keep paused, unread and end states visible as text. Align the retained range and return or download action below. |
| Evidence | A pale blue strip with a blue rule holds the filename, related line numbers and a download. A bookmark uses the same strip for build identity, return and export. |
| Expired position | Replace the output with a range notice. A saved excerpt has its own heading and original numbers. Keep the retained range below it separate from the saved range above it. |
| Metadata | In standalone files use a white, square-cornered dialog with a light border, dim backdrop and rounded return action. In the gallery use the shared reference view. |

阶段序号统一为三位。当前阶段有蓝色侧线和浅蓝底。日志采用 14 像素等宽字、28 像素行高，最多显示十行。行号栏固定，选中行加蓝色底线和深色行号。缺失文件使用暗红色，构建失败同时给出符号和文字。

日志上方展示跟随、暂停、未读数和结束状态，下方列出保留区间。浅蓝提示区承载错误前因后果，固定后显示构建编号、返回和下载操作。过期时用保留区间提示替换正文。已保存片段独立标明来源和原行号。独立版的构建详情使用带遮罩的白色直角对话框，图库版使用共用资料页。

## Controls and narrow windows · 控件与窄屏

Use rounded actions at least 44 px high. Primary actions use blue text on pale blue. Secondary controls have cool gray fills. Darken fills on hover and press. Use a 2 px blue focus outline with a 3 px gap, pale blue on charcoal. Muted gray marks a disabled action. Keep keyboard focus distinct from the persistent stage highlight.

At 800 px and below, put three stages above the output, stack number over name and give the error jump its own row. Use 13 px code and a 42 px gutter. At 470 px and below, stack toolbar items and allow excerpt actions to wrap. Only the log scrolls horizontally.

圆角操作至少高 44 像素。主操作浅蓝底蓝字，次操作冷灰底。悬停和按压逐级加深，禁用为灰色。键盘焦点使用外移 3 像素的 2 像素蓝色描边，深色页首改为浅蓝。选中阶段和键盘焦点可同时辨认。

容器宽度不超过 800 像素时，三个阶段并排置于日志上方，序号在名称上方，错误跳转独占一行。日志改用 13 像素字与 42 像素行号栏。不超过 470 像素时工具栏纵向排列，片段操作可以换行。仅日志区允许横向滚动。
