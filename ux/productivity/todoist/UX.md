# Todoist · Capture a task quickly

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L508) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/todoist/DESIGN.md?plain=1#L569)

**快速记录待办**　暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#todoist`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Remove date** and check for **No due date**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview task**. Look for **Due · Friday**.
3. Use **Edit task** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-todoist) · [Profile](../../../profiles/productivity/todoist.md) · [All UX specs](../../README.md#productivity)
