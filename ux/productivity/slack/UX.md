# Slack · Reply inside a channel thread

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md?plain=1#L320) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/slack/DESIGN.md?plain=1#L366)

**给参与者的任务**　分别给两个讨论写不同回复。其中一条考虑发到频道，切回另一条后说明谁会看到它。

## 频道内回复讨论串 · User decision

A contributor drafting two replies must know whether a message will reach the thread or the entire channel.

**体验目标**　深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。

## Journey · 操作路径

**试走路径**　预览第一条的频道分享，换到冲刺讨论，核对收件人，再回到发布计划。

`Preview channel share` → `Sprint notes` → `Launch plan` → `Preview channel share`

After **Sprint notes** look for `Thread 2` · After **Preview channel share** look for `Evan`.

## Transfer and evaluation · 迁移与验证

In group support chat keep draft and broadcast intent distinct. Ask who could read each message and count accidental audience switches.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Keep the reply field under its parent message with the purple channel cue in view. Sharing to the channel needs a fresh audience choice on each thread.

回复框归属原消息，切讨论串时分别保存草稿并重新核对分享范围。

## Design preservation · 视觉保护

Aubergine anchors the workspace, with pale lavender contrast and blue inline references.

Keep the parent message above the thread composer. Separate replying in the thread from explicitly sharing a reply to the channel.

**Trade-off** — A single unlabeled composer can send a private draft to a wider audience than intended.

## Guard the audience

Preview channel sharing for one thread only. Keep each recipient and draft separate, and require a fresh decision after a thread switch.

Scope drafts to workspace, channel and thread. Return a canceled share to the reply box with the original text. On mobile keep the parent excerpt above the composer and make public sharing explicit for every thread.

**交互取舍**　只预览当前讨论串转到频道的内容，切换时关闭预览，分别保留给 Evan 和 Mina 的草稿。

## Reference and proposed test · 参考依据与验证提案

[Slack threads](https://slack.com/help/articles/115000769927-Use-threads-to-organize-discussions)　Threads organize discussion around a parent message. Try two parents with identical opening words. After a switch, ask the writer to identify the intended audience without revealing the thread ID.

用相同开头的两条消息测试。切换后不用编号提示，让撰写人指出接收范围。

## Acceptance

Switch between two threads with unsent drafts. Each draft returns under the correct parent and channel sharing stays off.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#slack`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sprint notes** and check for **Thread 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview channel share**. Look for **Evan → #product**.
3. Use **Cancel preview** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-slack) · [Profile](../../../profiles/productivity/slack.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
