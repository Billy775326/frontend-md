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

Ask readers to name the platform in the correction, read the latest arrival and return to their place. If they need to search the page after loading updates, check the original heading position and the return link. 请读者说出勘误中的站台号，查看最新到站消息后回到原文。若加载后仍需在页面中搜索，应复查原文标题位置和返回入口。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Count waiting dispatches beside the earlier entry. Show corrections to that entry immediately. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/aljazeera/DESIGN.md).

新报道在原文附近显示待加载条数，当前消息的勘误直接在原文下方显示。

## Design preservation · 视觉保护

Dense Roboto headlines sit on white with a single orange section marker.

Separate verified updates by timestamp. Offer a new-updates control above the current reading position.

**Trade-off** — Prepending live paragraphs automatically can displace the reader mid-sentence.

## Prevent reading jumps

Let a reader mark the current bulletin before loading updates. Keep the earlier headline directly reachable as newer entries arrive.

Queue updates above the active bulletin. When loading them preserve the previous reading anchor. On a connection gap show the last update time and a retry without removing earlier entries.

**交互取舍**　先记住 10:30 的报道，再加载积压消息，仍可在原文旁找到阅读标记。

## Reading through an interruption · 中断后续读

1. Open the local report at 10:30. Show the corrected platform beside the dispatch before the reader requests more news. Expanding the correction reveals which platform was originally reported. Preserve this disclosure while inserting entries.
2. Load the 10:45, 10:38 and 10:33 entries only on request. In the enhanced edition measure the 10:30 heading before insertion or collapse, restore its viewport position and keep focus on the same control. The reader can load news without adding a marker.
3. Mark 10:30 adds a return action to the latest dispatch. Read latest focuses its headline. Back to 10:30 returns focus to the original headline. Removing the marker removes the return action but leaves the reports intact.
4. Before the first load, a simulated interruption blocks retrieval. Preserve the article, marker and last receipt time while retrying. Once received, the three reports remain available during a gap even when collapsed. Do not roll the last receipt time back or duplicate reports on retry. The railway, reports and interruptions are fictional.

### 中文操作规则

1. 初始显示 10:30 报道。站台勘误直接放在对应消息旁，展开可见此前误报的站台。插入新消息时保留勘误展开状态。
2. 只有主动加载才按倒序插入 10:45、10:38、10:33 三条报道。体验版在插入或收起前测量 10:30 标题的位置，操作后恢复其视口位置和按钮焦点。无需先标记就能加载。
3. 标记 10:30 后，最新报道出现返回入口。跳到最新时焦点移至最新标题，返回时聚焦原文标题。移除标记只撤去返回入口，保留消息。
4. 首次接收前模拟中断，暂停加载。重试保留正文、标记和最后接收时间。已接收的三条报道在断线期间仍可重新展开。收起不回拨接收时间，重试不重复插入。线路、报道和中断均为模拟。

[Example · 示例实现](../../../examples/gallery/aljazeera.js) · [Browser checks · 浏览器验证](../../../tests/aljazeera.mjs)

## Acceptance

Receive three updates while reading an older entry. They appear above it only on request.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#aljazeera`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Show 3 updates** and check for **10:45**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Mark 10:30**. Look for **Marked · 10:30**.
3. Use **Remove marker** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-aljazeera) · [Profile](../../../profiles/media/aljazeera.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
