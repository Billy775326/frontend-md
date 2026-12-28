# GitHub · Follow an issue thread

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md?plain=1#L592) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md?plain=1#L650)

**给参与者的任务**　有人分享了 Jo 的验证结果。她验证的是谁提出的问题，前一个回复做了什么修改？

## 问题讨论追踪 · User decision

A maintainer arriving through a link needs to understand what Jo verified in a resolved thread.

**体验目标**　细线组织讨论时间轴，直达已折叠回复时展开上下文，避免多层滚动。

## Journey · 操作路径

**试走路径**　展开回复，跳至 Jo，返回讨论并折叠，确认父问题仍在。

`Reveal 2 replies` → `Jump to Jo` → `Return to thread` → `Collapse resolved thread`

After **Jump to Jo** look for `Linked reply`.

## Transfer and evaluation · 迁移与验证

Ask someone opening Jo’s link to name the original reporter, the code change and the record she tested. Observe whether they can return without losing another expanded discussion. In long conversations, test whether a short parent excerpt suffices before adding a separate navigation view.

从分享链接开始，让读者说出提问者、修改方法和验证对象。观察返回时能否保留其他已展开的讨论。对于长讨论，先验证简短的父级摘要是否够用，再决定是否增加独立导航。

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Open only ancestors of the linked reply in the thin timeline. A deleted parent needs a stable placeholder so the deep link still makes sense. See [thread and focus states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/github/DESIGN.md).

深链只展开目标回复的祖先，父帖删除保留定位标记。

## Design preservation · 视觉保护

Fine grid lines frame both bright and dark sections without heavy containers.

Align comments along one timeline. Link directly to a comment and collapse resolved tangents in place.

**Trade-off** — Independent cards with their own scrolling fragment the conversation.

## Restore discussion context

Keep the parent question in the timeline when jumping to the last reply. Unfold only this thread and mark the destination.

Resolve deep links before scrolling. If a comment was removed, land at its parent with an explanation. On collapse return keyboard focus to the parent toggle.

**交互取舍**　从讨论串直达最后一条回复，自动展开父级并标记落点，返回后恢复原展开状态。

## Follow a verification · 跟进验证结论

In [fictional issue #62](../../../examples/gallery/github.js), Mira reports a keyboard problem in comment 16. Eli changes the focus target from a position to a task ID in comment 17. Jo verifies task #43 in comment 18. Both pages let the reader reproduce the claim inside the reply.

| Starting point | DESIGN.md | DESIGN.md + UX.md |
| --- | --- | --- |
| Closed discussion | Reveal both replies and find Jo’s verification. | Jump to Jo temporarily opens these replies. Keep the layout discussion as the reader left it. |
| Already expanded | Read down the timeline. | Highlight the target, summarize its parent and previous change, then return to the open conversation. |
| Removed comment | Read the remaining discussion. | Open comment 19 lands at Mira’s question and explains the missing reply. Never substitute the nearest author’s message. |
| Verify the fix | Open the task reproduction and filter to open records. | Do the same from the highlighted reply. Keep the filter while hiding and reopening the reproduction. |

虚构问题 #62 中，Mira 在评论 16 提出键盘焦点问题，Eli 在评论 17 改用任务编号恢复焦点，Jo 在评论 18 验证任务 #43。两版都能原位复现。增强版支持从分享入口直达评论，单独保留其他讨论的展开状态。评论 19 已移除，定位父问题并说明原因。

1. In the enhanced standalone page, open `#comment-18` or `#comment-19` directly, including after a reload. Respect browser history. The gallery reserves `#github` for template selection and uses the in-page controls for the same destinations.
2. Returning removes the temporary highlight, restores the original expansion state and focuses the jump button. Explicit collapse closes the thread and focuses its disclosure. Dismissing the missing reply notice returns to its own link.
3. Choose **Open tasks only**. Task #43 moves from third to second. Open it by keyboard, close with Escape and verify the same ID receives focus. The status line reports the filtered position. Escape first closes an active dialog, then the reproduction, then the linked view.

**操作与恢复**

1. 增强版独立页可在地址末尾添加 `#comment-18` 或 `#comment-19`，支持刷新和历史导航。图库保留 `#github`，通过页内控件到达相同位置。
2. 返回后移除临时高亮，恢复原展开状态，焦点回到跳转按钮。主动折叠则关闭讨论并聚焦展开按钮。关闭删除提示后返回原链接。
3. 筛选未关闭任务后，任务 #43 从第三行变成第二行。键盘打开后按 Escape，焦点应回到同一编号，状态栏显示筛选后的位置。依次按 Escape 可关闭详情、复现区域和链接视图。

## Acceptance

Open a link inside a collapsed discussion. Reveal the target and retain surrounding replies. The [browser checks](../../../tests/github.mjs) also cover removed targets, filter changes, history traversal and the return to task #43.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#github`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reveal 2 replies** and check for **Comment 18**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Jump to Jo**. Look for **Linked reply**.
3. Use **Return to thread** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-github) · [Profile](../../../profiles/developer-tools/github.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
