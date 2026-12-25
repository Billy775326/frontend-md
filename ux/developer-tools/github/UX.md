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

In a design review retain the linked annotation and parent frame. Ask which row was tested and who confirmed it.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Open only ancestors of the linked reply in the thin timeline. A deleted parent needs a stable placeholder so the deep link still makes sense.

深链只展开目标回复的祖先，父帖删除保留定位标记。

## Design preservation · 视觉保护

Fine grid lines frame both bright and dark sections without heavy containers.

Align comments along one timeline. Link directly to a comment and collapse resolved tangents in place.

**Trade-off** — Independent cards with their own scrolling fragment the conversation.

## Restore discussion context

Keep the parent question in the timeline when jumping to the last reply. Unfold only this thread and mark the destination.

Resolve deep links before scrolling. If a comment was removed, land at its parent with an explanation. On collapse return keyboard focus to the parent toggle.

**交互取舍**　从讨论串直达最后一条回复，自动展开父级并标记落点，返回后恢复原展开状态。

## Acceptance

Open a link inside a collapsed discussion. Reveal the target and retain surrounding replies.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#github`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reveal 2 replies** and check for **Comment 18**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Jump to Jo**. Look for **Linked reply**.
3. Use **Return to thread** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-github) · [Profile](../../../profiles/developer-tools/github.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
