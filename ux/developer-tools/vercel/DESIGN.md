# Vercel · Atlas deployments

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md) · [Project styles](../../../examples/gallery/vercel.css) · [Review behavior](UX.md)

Use a white project bar, black triangle and near-white project canvas. Set headings in Geist with Arial fallback and deployment details in Geist Mono or monospace. Keep the cyan, blue, pink and amber mesh inside the sample site so the deployment controls retain a monochrome hierarchy.

白色项目栏配黑色三角标记，工作区使用近白底。标题使用 Geist 或 Arial，部署信息使用 Geist Mono 或等宽字体。青、蓝、粉与琥珀色的网状渐变只出现在示例站点内，外层部署控件保持黑白层级。

## Environment states · 环境状态

| Surface | Appearance |
| --- | --- |
| Project | A white pill opens project details. The standalone file uses a white dialog over a dim backdrop with a dark return button. The gallery uses the shared reader. |
| Production | Keep the visitor domain, main branch and full sample ID on an ink band. Pair the green dot with Production. Keep this band visible above all preview rows. |
| Builds | Each row shows the branch, ID and host together. Give the selected row an ink leading edge, a soft gray background and a black Close preview button. |
| Preview | Repeat the commit above the site. Use a black pill for the current page. In the enhanced edition place a pale blue summary of visitor differences above the preview. |
| Comparison | An expanded black pill heads the comparison. Align link names, current visibility and predicted changes in three columns, using words for additions and removals. On narrow screens wrap headers without losing identifying suffixes. |
| Review | Place source, target and domain above separate cancel and save actions. An amber warning replaces the export link when the target changes. Give the renewed review action the black primary treatment. |

| 区域 | 视觉表现 |
| --- | --- |
| 项目 | 白色胶囊按钮打开项目详情。独立版为带遮罩的白色弹窗和深色返回按钮，图库使用共用阅读页。 |
| 生产环境 | 深色横幅并列展示访客域名、主分支和完整示例编号，绿色圆点配环境文字。预览展开后横幅仍位于列表上方。 |
| 构建 | 分支、编号和地址同组展示。选中行使用黑色起始边线、浅灰底和黑色关闭按钮。 |
| 预览 | 站点上方再次标明提交编号。当前导航页使用黑色胶囊。增强版在预览前提供浅蓝底的访客差异说明。 |
| 对比 | 展开按钮使用黑底。三列对齐入口、当前可见性和预计变化，增减均有文字。窄屏标题可换行，保留区分版本的后缀。 |
| 复核 | 来源、目标和域名位于取消与保存操作之前。目标变化时以琥珀色警告替换导出入口，重新复核使用黑色主按钮。 |

Use 44 px minimum targets. Hover darkens the edge, a press deepens the fill and keyboard focus gets a blue outline. At 650 px and below reduce padding and let actions wrap. Compact the project mark below 401 px.

操作高度至少 44 像素。悬停时加深边线，按下时加深底色，键盘焦点显示蓝色外框。容器不超过 650 像素时缩小内边距并允许操作换行，低于 401 像素时缩小项目标记。
