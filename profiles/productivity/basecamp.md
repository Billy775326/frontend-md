# Basecamp · Collect project check-ins

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/basecamp/DESIGN.md)

**项目进度汇报** — 彩纸式分组按日期归档，黄色标记待答问题，补答旧问题不影响本期。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L493) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L14)

[UX.md · 体验设计与取舍](../../ux/productivity/basecamp/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L16)

A teammate answering an overdue check-in needs to keep this week’s response private.

**给参与者的任务**　上周漏答了问题，这周只想先打草稿。补答并反悔一次，说明哪一期的内容仍然可见。

**试走路径**　先写本期草稿，再补答五月一日，撤销旧回复，核对五月八日草稿。

Both images follow **Reply to May 1**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L10)　`Draft May 8 reply` → `Reply to May 1` → `Undo reply`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Basecamp · DESIGN.md](../../docs/gallery/basecamp-design.png)](../../docs/gallery/basecamp-design.png) | [![Basecamp · DESIGN.md + UX.md](../../docs/gallery/basecamp-design-ux.png)](../../docs/gallery/basecamp-design-ux.png) |

**UX.md**　`Draft May 8 reply` → `May 8 draft`　·　Undo / 返回　`Hide May 8 draft`

Keep one reply draft per check-in date. Answering the previous question must leave this week’s question and unfinished response intact. 按日期隔离每周问答，补答上期后本周仍是未答，草稿可以接着写。

**Try · 试一试**　`Reply to May 1` → `May 1 · Answered`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-basecamp)

<!-- gallery:end -->

## Visual evidence

Pastel paper, blue actions and marker-like yellow highlights give updates a document rhythm.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/basecamp/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/basecamp/DESIGN.md?plain=1#L590)

## Proposed interaction

Group reports by question and date. Highlight unanswered items and offer a reply in context.

## Trade-off

A scorecard turns narrative updates into unexplained completion counts.

## Acceptance case

Reply to an older prompt and verify the latest prompt remains unanswered.
