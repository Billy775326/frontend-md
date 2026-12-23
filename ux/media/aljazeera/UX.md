# Al Jazeera · Follow a developing story

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L397) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/aljazeera/DESIGN.md?plain=1#L469)

**突发事件跟进**　橙色栏目条标出直播更新，阅读旧消息时先提示条数，主动加载后再插入。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#aljazeera`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Show 3 updates** and check for **10:45**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Mark 10:30**. Look for **Marked · 10:30**.
3. Use **Remove marker** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-aljazeera) · [Profile](../../../profiles/media/aljazeera.md) · [All UX specs](../../README.md#media)
