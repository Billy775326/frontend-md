# Slack · Reply inside a channel thread

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md?plain=1#L320) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md?plain=1#L366)

**频道内回复讨论串**　深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。

## Design fit

Aubergine anchors the workspace, with pale lavender contrast and blue inline references.

Keep the parent message above the thread composer. Separate replying in the thread from explicitly sharing a reply to the channel.

**Trade-off** — A single unlabeled composer can send a private draft to a wider audience than intended.

## Guard the audience

Preview channel sharing for one thread only. Keep each recipient and draft separate, and require a fresh decision after a thread switch.

Scope drafts to workspace, channel and thread. Return a canceled share to the reply box with the original text. On mobile keep the parent excerpt above the composer and make public sharing explicit for every thread.

**交互取舍**　只预览当前讨论串转到频道的内容，切换时关闭预览，分别保留给 Evan 和 Mina 的草稿。

## Acceptance

Switch between two threads with unsent drafts. Each draft returns under the correct parent and channel sharing stays off.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#slack`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Sprint notes** and check for **Thread 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview channel share**. Look for **Evan → #product**.
3. Use **Cancel preview** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-slack) · [Profile](../../../profiles/productivity/slack.md) · [All UX specs](../../README.md#productivity)
