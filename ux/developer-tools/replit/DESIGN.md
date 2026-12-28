# Replit · Notebook API

[Visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md) · [Studio styles](../../../examples/gallery/replit.css) · [Recovery rules](UX.md)

Use a cream canvas (#faf6f1), a tightly tracked display heading and a white editor with a soft apricot glow. Prefer Replit Diatype when installed and fall back to Arial or system sans-serif. The peach tile identifies the project and environment. Keep the service status on the adjacent white surface so a failed launch can coexist with a ready workspace.

奶油色画布上方使用紧字距大标题，白色编辑区带杏色微光。优先使用本机安装的 Replit Diatype，缺少时回退 Arial 或系统无衬线字体。桃色块展示项目与环境，服务状态位于相邻白色区域，能同时表达环境就绪与启动失败。

## Workspace states · 工作区状态

| Element | Appearance |
| --- | --- |
| Project switch | Keep both projects visible. Use a charcoal pill with white type for the selected project and an outlined pill for the other. |
| Editor | Repeat the current workspace ID beside the brief label. A template without an ID shows its type. Keep the text area on a soft neutral fill. Use a rust border and an inline message for an empty submission. |
| Launch control | Use a 52 px orange (#ff3c00) button with 8 px corners and dark text for contrast. Keep it in the same position through creation, setup, first run, retry, process check and preview. |
| Environment | Put the package illustration, project title and assigned ID on peach. Show Template, Preparing and Ready as words. |
| First run | Name the unavailable port, uncertain status or listening port in the heading. The enhanced edition adds a recovery explanation. Show the history toggle as an orange outline and give it a blush fill while expanded. |
| History and preview | Use a dark monospace window for attempts. Keep the response in a second window below a GET heading. Wrap long output within the panel. Put the draft change message and update action above the last response. |
| Environment details | In the standalone view show a warm modal surface over a dimmed canvas with a dark orange return action. In the gallery use the shared reference view. |

保留两个项目入口，选中项使用深底白字。编辑区标题旁展示工作区编号，未创建时显示模板类型。空白提交用锈红色描边和就近提示。主按钮高 52 像素，橙色底和深色文字保持对比度，圆角 8 像素。创建、准备、首次运行、重试、检查进程与预览沿用同一位置。

桃色块中用文字标明模板、准备中和就绪。运行区标题明确写出失败端口、状态待核实或监听端口。展开历史后橙色描边按钮增加浅粉底。深色等宽日志和响应各自成段，长文本在区内折行。草稿变化提示和运行入口位于旧响应上方。

## Input and width · 操作与宽度

Give controls at least 44 px of height. Use warm gray hover and press fills for secondary actions, brighter apricot for the primary action and a blue focus outline 3 px outside the target. Keep simulation controls underlined below the workspace.

At 760 px and below stack environment and service, with the package illustration beside its title. At 470 px and below give the action in each row full width. Preserve readable line breaks in history and JSON at 320 px.

控件至少高 44 像素。次操作悬停与按下使用暖灰色，主操作逐渐变亮，焦点用外移 3 像素的蓝色描边。模拟事件入口带下划线，放在工作区下方。宽度不超过 760 像素时环境和服务纵向排列，包裹图标移至标题旁。不超过 470 像素时行内按钮独占一行，320 像素下历史与 JSON 仍可完整阅读。
