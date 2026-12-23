# Enterprise source reader · 企业源码阅读器

[Case index](README.md) · [Styles](styles.css) · [Reader](shell.js) · [Browser checks](../tests/enterprise.mjs)

The reader helps product designers, developers and operators compare decisions in public projects. Each DESIGN.md identifies a page structure and the source that defines it. Each UX.md separates suggested changes from upstream behavior. Each WORKFLOW.md provides a path through that evidence.

阅读器供产品设计、开发与业务人员核对实际页面规则。DESIGN.md 说明结构与阅读顺序，UX.md 区分实现和建议，WORKFLOW.md 提供源码核对路径。

## Reading and comparison · 阅读与对照

- Group cases by domain. Use the project and page title together. Keep the same category, source revision and fields visible across both reading modes.
- In DESIGN.md mode show source observations and exact identifiers. In DESIGN.md + UX.md mode add the proposal immediately after the affected evidence and end with a source check. Use text labels and color together.
- Keep the reader visually distinct from vendor products. The screenshots show the reading modes. Never populate a business interface with invented, private or unlicensed records.
- Source links include line ranges. Open them in a separate tab to preserve position. A historical file change can predate the pinned revision.
- A hash identifies a page or comparison. Preserve language and mode during navigation. Keep keyboard focus on the mode switch and move focus to the main content after route changes.

同类案例可并排阅读。两版共用同一版本的字段与来源，增加体验建议时就近标注，保留判断依据。图片只展示阅读器。外链另开标签，保留阅读位置。历史提交与当前引用版本分开标明。

## Display · 显示

Use the system font, 16px body text and 14px source identifiers. Use semantic light and dark colors from styles.css. At 940px and below, stack the comparison panels and source columns. Long identifiers must wrap. Keyboard controls have visible focus rings. Nothing depends on hover or animation.

正文使用系统字体，深浅主题跟随系统。窄屏纵向排列，长标识换行。验收覆盖中英文、键盘切换、源码锚点、同类对照和无网络加载。
