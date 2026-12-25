# Todoist · Capture a task quickly

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L508) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L569)

**给参与者的任务**　标题写的是周五简报，但你还没定截止日。怎样保留这几个字并取消日程安排？

## 快速记录待办 · User decision

A writer uses Friday in the title of a recurring report without intending to set a due date.

**体验目标**　暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。

## Journey · 操作路径

**试走路径**　去掉自动日期，预览任务，恢复建议后核对标题中的 Friday 没有丢。

`Remove date` → `Preview task` → `Edit task` → `Restore suggestion`

After **Preview task** look for `No due date`.

## Transfer and evaluation · 迁移与验证

For travel notes keep extracted destinations independent of prose. Ask which calendar date would actually be set.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Let the red capture action accept a title alone. When date detection is wrong, remove only the interpretation and keep the original phrase.

快速记录只需标题，取消日期识别保留原文。

## Design preservation · 视觉保护

A single tactile red action stands out on warm neutral surfaces and pastel tiles.

Focus the task name first. Offer date and project as optional chips, with a preview of interpreted dates.

**Trade-off** — A required multi-field form interrupts quick capture.

## Keep the typed title

Review the exact typed title and inferred date as separate values. Removing the suggestion should leave the word Friday in the original text.

Display the inferred date as a removable suggestion. Editing or rejecting it never erases title characters. If date parsing fails, let the user save the title alone.

**交互取舍**　把识别到的日期与标题分开复核，移除提醒不会删掉标题里的星期五。

## Acceptance

Remove an inferred date before saving and verify the unmodified title survives.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#todoist`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Remove date** and check for **No due date**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview task**. Look for **Due · Friday**.
3. Use **Edit task** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-todoist) · [Profile](../../../profiles/productivity/todoist.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
