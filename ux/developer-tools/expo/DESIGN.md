# Expo · Internal build distribution

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/expo/DESIGN.md) · [Device styles](../../../examples/gallery/expo.css) · [Handoff workflow](UX.md)

Center the headline over a pale sky gradient. Use white for the distribution dashboard, #171717 for text and black for the primary action. The laptop holds the build, link and scan target. A phone overlaps its right edge and repeats the app, device and build ID. Keep that illustration clear of the QR code and every control. Use a sans serif for headings and a monospace for the link, identifier and downloadable note.

标题位于浅蓝天空渐变上方。白色笔记本界面展示构建、链接和二维码，右侧叠放的手机显示应用、平台与编号。设备轮廓避开二维码与操作区。正文近黑，主操作纯黑，链接、编号和交接说明使用等宽字体。

## Platform and channel · 平台与渠道

| Surface | Appearance |
| --- | --- |
| Release notes | Quiet outlined button in the white masthead. In the standalone view, show a rounded white dialog and dark return action on a dimmed backdrop. |
| Platform | Put iOS and Android inside one bordered white segment. Fill the selected button black with a white label. Keep a distinct blue focus outline. |
| Channel, closed | Show the applied channel and downward chevron on a white button. Keep the width stable across both names. |
| Channel, open | Reverse the chevron and tint the trigger. Use a white panel with an outlined edge and shadow above the devices. Each radio row includes a channel and its audience. Distinguish the tentative selection with a checked dot, blue border and pale blue background. Keep a separate ink focus outline. |
| QR and link | Use black modules on white with four clear modules on each edge. Set the symbol at 148 px and place the platform and build ID directly underneath. Present the same address in a wrapping blue read-only field beside Select link. |
| Missing package | Replace the link and QR area with the missing platform, availability text and a black recovery action. The phone reads Unavailable. |

平台选中项黑底白字。渠道收起时显示已应用名称和向下箭头，展开后箭头反转，浮层位于设备上方。单选项显示渠道和适用人员，暂选项用圆点、蓝边及浅蓝底表示，焦点另有深色描边。二维码四边各留四个模块的白边，码下标注平台和编号，蓝色只读地址允许换行。缺包时原位显示原因与恢复入口。

## Tester note · 交接说明

Place the enhanced handoff below the device pair. Use a near-black inset with wrapped white text for a prepared note. The download uses a white button. A paused note contains a reason in place of the address. On a mismatch, keep the entered ID visible and pair the red field border with a text explanation. Show the matched device and ID in words on success.

增强版在设备下方展示交接区。已生成的说明采用深底白字，下载按钮白底。暂停时用原因替代链接。编号不匹配时保留输入，以红色描边和文字解释问题。匹配后明确显示平台和编号。

Use at least 44 px for actionable rows. Darken light controls slightly on hover, tint on press and mute unavailable actions. Keep focus visibly offset. Below the 981 px layout reduce the phone width. At 760 px and below remove the overlapping phone and laptop base, stack the code under the link and give the note trigger a full row. At 520 px and below stack the two selectors and center the open panel within the viewport.

操作行高度至少 44 像素，悬停、按下、禁用与键盘焦点分开表示。宽度不超过 980 像素时缩小手机。到 760 像素时隐藏叠放手机和电脑底座，二维码移到链接下方。到 520 像素时平台和渠道上下排列，展开面板在可见范围内居中。
