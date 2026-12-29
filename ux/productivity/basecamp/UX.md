# Basecamp · Collect project check-ins

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/basecamp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/basecamp/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/basecamp/DESIGN.md?plain=1#L590)

**给参与者的任务**　上周漏答了问题，这周只想先打草稿。补答并反悔一次，说明哪一期的内容仍然可见。

## 项目进度汇报 · User decision

A teammate answering an overdue check-in needs to keep this week’s response private.

**体验目标**　彩纸式分组按日期归档，黄色标记待答问题，补答旧问题不影响本期。

## Journey · 操作路径

**试走路径**　先写本期草稿，再补答五月一日，撤销旧回复，核对五月八日草稿。

`Draft May 8 reply` → `Reply to May 1` → `Undo reply`

After **Reply to May 1** look for `May 8 draft` · After **Undo reply** look for `May 8 draft`.

## Transfer and evaluation · 迁移与验证

Ask which weekly update a teammate could read before and after undoing a late reply. If a reader expects the May 8 draft to be shared, revise the date and audience cues. 请说明撤销补答前后同事能看到哪一期内容。若认为 5 月 8 日的草稿也被分享，需要调整日期和可见范围提示。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Bind the yellow answer entry to a dated question. A recurring prompt with identical wording needs a fresh draft each period. See [check-in states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/basecamp/DESIGN.md).

回答绑定提问日期，同文案跨期各自保留草稿。

## Design preservation · 视觉保护

Pastel paper, blue actions and marker-like yellow highlights give updates a document rhythm.

Group reports by question and date. Highlight unanswered items and offer a reply in context.

**Trade-off** — A scorecard turns narrative updates into unexplained completion counts.

## Reply to the intended week

Keep one reply draft per check-in date. Answering the previous question must leave this week’s question and unfinished response intact.

Name the week in the submit action. A failed reply stays attached to that question and cannot mark the current week answered. Restore focus to the dated draft on retry.

**交互取舍**　按日期隔离每周问答，补答上期后本周仍是未答，草稿可以接着写。

## Dates and audience · 日期与可见范围

1. Key each draft to its own date even when the questions match. Closing the May 8 editor preserves its text. A blank answer cannot be submitted.
2. A reply affects only the named date. A failed submission leaves the text private, names the retry date and restores focus to that field. Retry only that occurrence.
3. The team view displays shared replies and omits draft bodies, failure messages and private controls. Return to personal view to continue editing. Escape exits the team view before closing the draft.
4. Undo removes that dated response from the simulated team view and returns its exact text to the editor. All replies stay local. The view demonstrates visibility without contacting a real team.

### 中文操作规则

1. 即使问题相同也按日期保存草稿。收起 5 月 8 日编辑区时保留文字。空白回复不能提交。
2. 回复只影响按钮指定的日期。提交失败时保留私密文本，写明重试日期，焦点回到该输入框。重试只作用于这一期。
3. 团队视图仅展示已分享回复，隐藏草稿正文、失败信息和个人操作。返回个人视图后可继续编辑。Escape 先退出团队视图，再关闭草稿。
4. 撤销后从模拟团队视图移除该期回复，原文回到对应编辑区。所有回复仅在本地演示可见范围，不会联系真实团队。

[Example · 示例实现](../../../examples/gallery/basecamp.js) · [Browser checks · 浏览器验证](../../../tests/basecamp.mjs)

## Acceptance

Reply to an older prompt and verify the latest prompt remains unanswered.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#basecamp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reply to May 1** and check for **May 1 · Answered**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Draft May 8 reply**. Look for **May 8 draft**.
3. Use **Hide May 8 draft** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-basecamp) · [Profile](../../../profiles/productivity/basecamp.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
