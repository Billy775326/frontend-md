# Threads · Read a reply chain

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L370)

**给参与者的任务**　给 Robin 起草回复，再读上方更早的两条发言。现在回复对象是谁？

## 社交回复链阅读 · User decision

A participant replying to Robin wants to read older contributions without retargeting the draft.

**体验目标**　细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。

## Journey · 操作路径

**试走路径**　起草给 Robin 的回复，展开前文再收起，核对草稿对象。

`Reply to Robin` → `Show earlier replies` → `Hide earlier replies`

After **Show earlier replies** look for `Draft for Robin` · After **Hide earlier replies** look for `Draft for Robin`.

## Transfer and evaluation · 迁移与验证

For threaded case notes pin the recipient instead of the row index. Ask who would receive the reply after insertion.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Preserve the parent marker and visible reply when expanding earlier branches. A link to an unrelated conversation needs its own reading position.

展开上方分支不挤走当前回复，跨讨论独立记忆位置。

## Design preservation · 视觉保护

System typography and hairline divisions make the post the dominant element.

Show the parent above a focused reply chain. Expand intervening replies on demand and preserve the reading anchor.

**Trade-off** — Flattening all replies obscures who answered whom.

## Maintain reply context

Attach the composer to Robin’s reply. Keep the author and the in-progress text together when older replies expand above it.

Keep the parent visible or accessible by link. Compensate for height added above the selected reply. If the parent is removed, retain the draft and explain why posting is blocked.

**交互取舍**　把回复框绑定 Robin，展开上方旧回复后保留收件人和草稿。

## Acceptance

Expand a hidden branch above the current reply and verify the same parent and reply remain identifiable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#threads`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Show earlier replies** and check for **Nora replied**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reply to Robin**. Look for **Draft for Robin**.
3. Use **Hide reply** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-threads) · [Profile](../../../profiles/media/threads.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
