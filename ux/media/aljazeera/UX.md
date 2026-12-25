# Al Jazeera · Follow a developing story

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L397) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L469)

**给参与者的任务**　先读十点半的报道，再补看后来的三条消息。回来后从哪条继续？

## 突发事件跟进 · User decision

A commuter reading an earlier dispatch wants to see what happened next without losing the update they were reading.

**体验目标**　橙色栏目条标出直播更新，阅读旧消息时先提示条数，主动加载后再插入。

## Journey · 操作路径

**试走路径**　标记十点半消息，载入三条更新，找回标记并收起新增内容。

`Mark 10:30` → `Show 3 updates` → `Hide new entries`

After **Show 3 updates** look for `Marked · 10:30` · After **Hide new entries** look for `Marked`.

## Transfer and evaluation · 迁移与验证

For live incident notes hold the reader’s anchor until they request fresh items. Count lost positions after insertion.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Collect arrivals in the orange live strip while the reader is deep in an update. Corrections to that update should appear beside it immediately.

新增消息在直播条排队，当前消息的勘误就地显示。

## Design preservation · 视觉保护

Dense Roboto headlines sit on white with a single orange section marker.

Separate verified updates by timestamp. Offer a new-updates control above the current reading position.

**Trade-off** — Prepending live paragraphs automatically can displace the reader mid-sentence.

## Prevent reading jumps

Let a reader mark the current bulletin before loading updates. Keep the earlier headline directly reachable as newer entries arrive.

Queue updates above the active bulletin. When loading them preserve the previous reading anchor. On a connection gap show the last update time and a retry without removing earlier entries.

**交互取舍**　先记住 10:30 的报道，再加载积压消息，仍可在原文旁找到阅读标记。

## Acceptance

Receive three updates while reading an older entry. They appear above it only on request.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#aljazeera`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Show 3 updates** and check for **10:45**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Mark 10:30**. Look for **Marked · 10:30**.
3. Use **Remove marker** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-aljazeera) · [Profile](../../../profiles/media/aljazeera.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
