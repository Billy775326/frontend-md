# Starbucks · Cold coffee pickup

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md) · [Styles](../../../examples/gallery/starbucks.css) · [Interaction rules](UX.md)

Set the iced latte and white title on House Green #1e3932. Repeat that color on the pickup ticket. Use a white masthead, Starbucks Green #006241 lettering, a simple cup drawing and the same generated drink image in both editions. Set SoDoSans with Helvetica Neue and Arial fallbacks. Keep the drink name tight and the ingredient labels easy to scan.

冰拿铁主图区和自取小票共用深绿 #1e3932，主标题白色。白色页眉搭配 #006241 绿色字标与杯形线稿。两版使用同一张生成的饮品图。字体首选 SoDoSans，后备为 Helvetica Neue 和 Arial。饮品名紧排，配料标签留足间隔。

| Surface | Visible states |
| --- | --- |
| Cup, ice and store | Mint rules separate groups. Show three progressively taller cup outlines with volume labels. Enclose the selected cup in a mint disk with a green ring. Fill selected pills in #00754a. Unselected options have a white surface and green outline. |
| Milk | Mark an unavailable choice with gray fill and adjacent red text. In the recovery view place a rust rule, ingredient name, retained choices and two pill actions on cream #f2f0eb. Keep the cup and ice groups visible. |
| Comparison and details | Use a white 12 px radius sheet over a dark translucent scrim. Align totals on the right. Empty radio circles become green dots on mint rows. Keep the inactive confirmation gray. In the gallery, details use the shared reader. |
| Pickup ticket | Keep the store bold, the recipe mint and the total white. Show pending text instead of a figure during conflict. An expanded ticket adds the cost breakdown. A filled green bag button has a soft shadow. Show a receipt and muted controls for a bagged drink. |
| Input and width | Underline on hover. Darken on press with a 0.95 scale when motion is allowed. Use a blue focus ring on light surfaces and white on dark. At 700 px or less, stack choices above pickup, wrap the ticket and keep 44 px minimum targets. |

| 区域 | 视觉状态 |
| --- | --- |
| 杯型、冰量和门店 | 薄荷色分隔线区分各组。三种杯形依次增高，标明容量。选中杯型用薄荷底圆形与绿色描边标识。已选胶囊填充 #00754a，其余白底绿边。 |
| 奶类 | 缺货项置灰并在近处用深红文字点名。恢复区用奶油色 #f2f0eb、锈红竖线、配料名、保留项及两个胶囊操作。杯型与冰量分组仍可见。 |
| 比较与详情 | 深色半透明遮罩配 12 像素圆角白色弹窗，总价右对齐。未选单选框为空心圆，选中后为薄荷底和绿色圆点。不可确认时按钮置灰。图库详情沿用共享阅读区。 |
| 自取小票 | 门店加粗，配方薄荷色，总价白色。冲突时金额位置显示待定文字。展开小票增加费用明细。绿色加袋按钮带柔和投影。加入后展示回执，选项弱化。 |
| 输入与宽度 | 悬停加下划线，按下变暗，允许动效时缩至 0.95。浅底用蓝色焦点环，深底用白色。宽度不超过 700 像素时定制与取餐分组上下排列，小票换行，操作区至少高 44 像素。 |
