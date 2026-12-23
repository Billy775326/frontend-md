# Loom · Comment on a recording

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md?plain=1#L403) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md?plain=1#L469)

**录屏时间点评论**　蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。

## Design fit

Cobalt actions and generous rounded media surfaces make the video the primary object.

Anchor comments to playback time. Pause when drafting and offer a link back to the exact frame.

**Trade-off** — A general discussion below the video forces people to describe positions manually.

## Preserve temporal context

Let reviewers return from a seek to the original comment time. Leave the editable comment pinned to its creation instant.

Capture the time when the draft starts and offer an explicit way to change it. If posting fails retain both timestamp and comment. Make the timestamp a keyboard-accessible seek target.

**交互取舍**　时间戳可直接定位评论起点，拖动播放器后返回原时间继续输入。

## Acceptance

Start a comment, seek elsewhere and verify the draft keeps its original timestamp.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#loom`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Seek to 01:10** and check for **Player · 01:10**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin comment time**. Look for **Pinned · 00:16**.
3. Use **Unpin time** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-loom) · [Profile](../../../profiles/productivity/loom.md) · [All UX specs](../../README.md#productivity)
