# OpenAI · Research archive

[Visual source](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/openai/DESIGN.md) · [Local styles](../../../examples/gallery/openai.css) · [Interaction and acceptance](UX.md)

Use a white editorial page with black type. Give the first publication two thirds of the spread, with two shorter pieces stacked beside it. In a single result, move the headline and date beside the illustration. With two or more than three results, use equal columns for scanning dates. All artwork is drawn locally in [SVG](../../../examples/gallery/openai.js). The water, heat and contour illustrations carry the color. The following states are project decisions for this edition.

两版使用同一套黑白编辑版式。三篇时主稿占三分之二宽，右侧两篇纵向排列。单篇时保留大图，标题和日期置于一侧。两篇或超过三篇时改用等宽列。色彩集中在河流、热浪和地形插图中。

## Typography and spacing · 字体与间距

Use OpenAI Sans if installed, then Arial and the system sans-serif. Set a tightly spaced 44–76 px archive title, 14 px date labels and 19 px reading text within 660 px. Keep 24 px between columns and 6 px image corners. Separate the controls from the result count with a hairline.

标题使用紧凑字距，日期为 14 像素。阅读正文最大宽度 660 像素。插图使用 6 像素圆角，列间距 24 像素。细线分开筛选与结果数。

## Control states · 控件状态

| Element | Treatment |
| --- | --- |
| Edition and list | Light grey pills with dark text. Hover slightly deepens the fill and press darkens it again. The reading list label includes its count, including zero. The standalone edition dialog uses a white surface, a dim backdrop and a black close button. The gallery uses the shared brief. |
| Year, format and topic | Show every choice. Use white for idle, soft grey on hover and black with white text for the selected value. Keep a separate 2 px blue keyboard outline with space around it. Allow 44 px for touch. |
| Publication | Put a bold format next to the lighter publication date. The headline, short summary and read link belong to one image. Hover slightly dims the art and underlines the read action. Show a focus outline on that action when returning by keyboard. |
| Reader | Keep navigation above the title. In the enhanced reader, the return and save controls share a white sticky row with a thin lower edge. A black saved action reads Remove from list. Put the originating filters and position in subdued type. |
| Appendix | Separate the summary with thin rules. A plus marks the closed state and a minus marks the open state. Underline on hover. Display the text below the question in the same reading column. |
| No results or removed item | An empty collection uses a quiet grey area, a short explanation and a black recovery action. When an adjacent item takes focus, put the reason in the result count line. |

页头使用浅灰胶囊按钮。筛选项全部可见，黑底白字表示已选，独立蓝色描边表示键盘焦点。悬停文章时图片略变暗，阅读文字带下划线。阅读页顶部保留返回和收藏，收藏后按钮反黑并显示移除操作。附录用加减号区分收合与展开。空结果显示原因和恢复操作，移除后若仍有文章，在条数旁提示定位变化。

## Narrow layouts · 窄屏

At 800 px or less, put the lead image above the smaller stories and move topics to their own row. At 540 px or less, use a single column, a 34–48 px title and 17 px reading text. Keep full dates and allow the control groups to wrap independently. Check the reading toolbar with both save labels at 320 px.

不超过 800 像素时将主图置于其余文章上方，主题独占一行。不超过 540 像素时改为单列，日期保持完整，筛选分组换行。在 320 像素下分别检查收藏前后的阅读工具栏。
