# Intercom · Hand a case to support

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/intercom/DESIGN.md?plain=1#L408)

**客服会话转接**　暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。

## Design fit

Soft cream, charcoal text and vivid orange give the main decision clear priority.

Keep the transcript beside a short handoff summary. Show recipient and included messages before transfer.

**Trade-off** — An instant transfer button may pass an incomplete conversation.

## Separate private notes

Isolate the customer view from the internal handoff. Render only the current unsent customer reply and restore both drafts on return.

Scope drafts by case and audience. If transfer fails, retain the private summary without leaking it into the customer composer. On narrow screens name the audience above each editor.

**交互取舍**　切到客户可见预览时只显示对外回复，内部联系摘要留在原处，返回后分别恢复。

## Acceptance

Cancel a transfer and verify the draft summary and unsent customer reply remain separate.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#intercom`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Cancel transfer** and check for **Transfer canceled**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview customer message**. Look for **Customer preview**.
3. Use **Back to handoff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-intercom) · [Profile](../../../profiles/productivity/intercom.md) · [All UX specs](../../README.md#productivity)
