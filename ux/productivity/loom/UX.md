# Loom · Comment on a recording

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md?plain=1#L403) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md?plain=1#L469)

**给参与者的任务**　在一个演示画面写下意见，再去看后半段。别人打开这条评论会落到哪里？

## 录屏时间点评论 · User decision

A teammate writing a comment wants to inspect a later frame without moving the original annotation.

**体验目标**　蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。

## Journey · 操作路径

**试走路径**　固定十六秒评论，跳到一分十秒，再回到评论时刻。

`Pin comment time` → `Seek to 01:10` → `Return to comment`

After **Seek to 01:10** look for `Pinned · 00:16`.

## Transfer and evaluation · 迁移与验证

Ask a reviewer to draft at 00:16, inspect 01:10 and predict where a colleague will land. Compare wrong timestamps and unnecessary seeks. If reviewers routinely need to refer to an interval, test a range annotation.

请审阅人在第 16 秒起草，跳到 1 分 10 秒，再预测同事会看到的画面。比较时间误绑和多余跳转次数。若反馈常涉及连续片段，改测区间批注。

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Anchor the comment action to the video time at draft creation. Seeking during composition only changes the anchor on explicit request. See [player and comment states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/loom/DESIGN.md).

评论锚定起草时刻，拖动后需主动重定时间。

## Design preservation · 视觉保护

Cobalt actions and generous rounded media surfaces make the video the primary object.

Anchor comments to playback time. Pause when drafting and offer a link back to the exact frame.

**Trade-off** — A general discussion below the video forces people to describe positions manually.

## Preserve temporal context

Let reviewers return from a seek to the original comment time. Leave the editable comment pinned to its creation instant.

Capture the time when the draft starts and offer an explicit way to change it. If posting fails retain both timestamp and comment. Make the timestamp a keyboard-accessible seek target.

**交互取舍**　时间戳可直接定位评论起点，拖动播放器后返回原时间继续输入。

## Playback and comment time · 播放位置与评论时间

1. Start with a sample draft at 00:16. Focus or typing pauses playback. A new draft takes its time from the first nonblank input. Clearing the text releases the old anchor.
2. Seeking changes the frame and caption. Return to comment seeks back without discarding text. In the UX edition Pin locks retiming. Unpin preserves the anchor until Use current time explicitly replaces it.
3. On a simulated failure retain the draft and its timestamp. A successful retry creates one local comment, clears the draft and focuses the editor. Opening the posted time leaves any new draft attached to its own moment.
4. Stop playback on chapter lookup, navigation and redraw. End at 01:30. Replay starts at zero. The silent local walkthrough uses one-second positions.

### 中文操作规则

1. 初始草稿位于第 16 秒。聚焦或输入时暂停播放。新草稿以首次非空输入的时刻为准，清空文字释放原绑定。
2. 跳转仅改变画面和说明。返回评论定位原时刻并保留内容。体验版可锁定时间，解锁后保留原时刻，直到主动选择使用当前时间。
3. 模拟失败保留草稿与时间。重试成功仅新增一条本地评论，清空草稿并聚焦编辑器。打开旧评论时间不改变新草稿的绑定。
4. 查看章节、离开页面或重绘时停止播放。演示在 1 分 30 秒结束，重播从零开始。无声本地演示按秒定位。

[Example · 示例实现](../../../examples/gallery/loom.js) · [Browser checks · 浏览器验证](../../../tests/loom.mjs)

## Acceptance

Start a comment, seek elsewhere and verify the draft keeps its original timestamp.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#loom`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Seek to 01:10** and check for **Player · 01:10**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin comment time**. Look for **Pinned · 00:16**.
3. Use **Unpin time** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-loom) · [Profile](../../../profiles/productivity/loom.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
