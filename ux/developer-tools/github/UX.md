# GitHub · Follow an issue thread

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md?plain=1#L592) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/github/DESIGN.md?plain=1#L650)

**问题讨论追踪**　细线组织讨论时间轴，直达已折叠回复时展开上下文，避免多层滚动。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#github`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Reveal 2 replies** and check for **Comment 18**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Jump to Jo**. Look for **Linked reply**.
3. Use **Return to thread** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-github) · [Profile](../../../profiles/developer-tools/github.md) · [All UX specs](../../README.md#developer-tools)
