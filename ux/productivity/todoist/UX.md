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

Ask a writer to save a Friday report without a reminder and then capture a title containing two weekdays. Check the saved text and due date independently. If people must retype the title or receive an unintended date, revise the inference. 请参与者保存一条不带提醒的周五简报，再记录含两个星期的标题。分别核对保存后的原文和日期。若需要重输标题或产生意外日期，应修改识别方式。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Let the red capture action accept a title alone. When date detection is wrong, remove only the interpretation and keep the original phrase. See [capture states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/todoist/DESIGN.md).

快速记录只需标题，取消日期识别保留原文。

## Design preservation · 视觉保护

A single tactile red action stands out on warm neutral surfaces and pastel tiles.

Focus the task name first. Offer date and project as optional chips, with a preview of interpreted dates.

**Trade-off** — A required multi-field form interrupts quick capture.

## Keep the typed title

Review the exact typed title and inferred date as separate values. Removing the suggestion should leave the word Friday in the original text.

Display the inferred date as a removable suggestion. Editing or rejecting it never erases title characters. If date parsing fails, let the user save the title alone.

**交互取舍**　把识别到的日期与标题分开复核，移除提醒不会删掉标题里的星期五。

## Separate date inference from text · 保留原文

1. Treat the title as the source of truth. The local example recognizes full English weekday names for May 3–9, 2027. Multiple matches require a choice to set a date. Unrecognized text and unresolved choices can be saved unscheduled.
2. Remove only the date and reminder. Keep that rejection while the same weekday remains in the draft. Restore suggestion reattaches it. Preview shows the exact text, project, date and reminder. Edit or Escape returns to the title.
3. Block blank titles. Enter adds one task, Shift plus Enter inserts a line break and composition keystrokes cannot submit. Clear the field only after adding. Checking a task changes completion independently of its stored date.
4. Undo last add restores the last title and its date decision. Protect any new draft by disabling undo until the field is cleared or saved. Reset restores the initial sample. Reminders are local labels only.

### 中文操作规则

1. 以输入原文为准。示例识别 2027 年 5 月 3 日至 9 日对应的完整英文星期名。多个候选时需明确选择才设日期。无法识别或尚未选择时允许无日期保存。
2. 移除日期只取消日期和提醒。同一星期仍在草稿中时保留取消决定，可用恢复建议重新安排。预览显示原文、项目、日期和提醒，编辑或按 Escape 回到标题框。
3. 空白标题不可提交。Enter 添加一项，Shift 加 Enter 换行，输入法组字期间禁止提交。添加成功后清空输入框。勾选完成不修改原日期。
4. 撤销最近添加可恢复标题和日期选择。有新草稿时禁用撤销，直到清空或保存。重置恢复初始示例。提醒只在本地展示。

[Example · 示例实现](../../../examples/gallery/todoist.js) · [Browser checks · 浏览器验证](../../../tests/todoist.mjs)

## Acceptance

Remove an inferred date before saving and verify the unmodified title survives.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#todoist`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Remove date** and check for **No due date**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview task**. Look for **Due · Friday**.
3. Use **Edit task** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-todoist) · [Profile](../../../profiles/productivity/todoist.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
