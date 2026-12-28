# Bitbucket · Atlas pull request

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md) · [Review styles](../../../examples/gallery/bitbucket.css) · [Approval workflow](UX.md)

On a white canvas, place the request number, title and author on a pale blue band (#e9f2fe) with an angled lower edge. The branch illustration at the right ends in a check or an exclamation mark. Repeat approval status in text beside the decision. Keep the source branch, arrow and target together above one file frame with a hairline border and 20 px corners. Use a geometric sans for the headline and a system monospace for source and branch names.

白底页面用浅蓝斜切横幅承载请求编号、标题和作者。右侧分支图以对勾或感叹号表示批准状态，决策区另有文字说明。来源分支、箭头和目标分支位于同一文件框上方。文件框使用细边线与 20 像素圆角。标题用几何无衬线体，代码和分支使用等宽字体。

## Review surfaces · 评审区域

| State | Visual cue |
| --- | --- |
| Revision loaded | Align file path, revision and short commit ID above the hunk. Show a minus on the pale red removal and a plus on the mint insertion. Keep both line numbers visible. Frame the focused code block in blue inside the file edge. |
| Approved comparison | Give the expanded trigger a filled blue tint. Place the approved seconds and signed delta on a blue strip immediately above the code. For an unchanged value, show a single unmarked line and “No change”. |
| Gateway check | Use a pale blue band for remaining time and amber when the gateway closes first. Set the result in bold above both durations. Keep seconds visible next to values. |
| Discussion | The collapsed control includes the message count. Its open state uses a tinted pill and Hide discussion. Stack author and message beneath it. |
| History and stale confirmation | Use a separate amber notice above the file, naming the displayed revision and the latest one or the superseded decision. Indicate a historical approval with text and a dark outlined return pill. |
| Approval | Keep one solid blue decision below the file. In the white confirmation dialog repeat the revision, commit ID, target and timeout over a navy scrim. Pair a dark outline for Cancel with a blue confirmation. Give the simulated update its own text button. |
| Approved or withdrawn | Show the accepted commit beside Withdraw approval. After withdrawal the blue approval action and pending label occupy the same row. |

行号和正负号配合增删底色。对照已批版本时，蓝底提示条显示基准和净变化，未变更时保留一行。余量用浅蓝，超时用琥珀色，均列出两项时长。讨论收起时显示条数，展开后按作者排列。历史和过期提示位于文件框上方。批准弹窗列出修订号、提交、目标和时长。已批准行显示提交及撤销按钮，撤销后原位显示待批准状态。

## Controls and width · 控件与宽度

Use 44 px pill targets. Primary blue (#1868db) deepens on hover and press. Quiet actions take a pale wash on hover and a stronger tint while pressed or expanded. Separate the blue keyboard outline from selected fills. In the standalone page, Change details opens a rounded white dialog with a blue return action.

At 740 px and below remove the decorative branch graph and breadcrumb. Keep the pull request number, target and code. At 490 px and below give comparison, decision and dialog buttons full rows. Wrap source within its column while keeping signs outside it.

按钮高度至少 44 像素，主按钮悬停和按下时蓝色逐级加深。次操作通过底色表示悬停、按下和展开，键盘焦点独立描边。独立页的详情弹窗使用白底与蓝色返回按钮。宽度不超过 740 像素时隐藏装饰图和面包屑，保留请求编号、目标分支与代码。到 490 像素时比较、决策和弹窗按钮各占一行，代码折行不挤占正负号。
