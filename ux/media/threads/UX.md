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

In a support thread ask who will receive an unfinished response after two older notes appear. Check both the recipient and the insertion point. If the reader is browsing without a draft, let earlier notes occupy the normal reading order.

在支持讨论串中插入两条旧记录，询问未完成的回复会发给谁，核对收件人和光标位置。未起草回复时按正常阅读顺序展开旧记录。

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Keep the original question reachable from Robin, and offer a direct way back. Preserve the active draft across changes above it. A different conversation needs independent state. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/threads/DESIGN.md).

Robin 的回复可回看原问题并直接返回。上方内容变化时保留当前草稿，跨讨论独立管理。

## Design preservation · 视觉保护

System typography and hairline divisions make the post the dominant element.

Show the parent above a focused reply chain. Expand intervening replies on demand and preserve the reading anchor.

**Trade-off** — Flattening all replies obscures who answered whom.

## Maintain reply context

Attach the composer to Robin’s reply. Keep the author and the in-progress text together when older replies expand above it.

Keep the parent visible or accessible by link. Compensate for height added above the selected reply. If the parent is removed, retain the draft and explain why posting is blocked.

**交互取舍**　把回复框绑定 Robin，展开上方旧回复后保留收件人和草稿。

## Follow the reply target · 跟随回复对象

1. Open the footbridge photo in place. Closing it with the button or Escape returns focus to the photo. Likes toggle independently, including on hidden replies.
2. Expanding older replies while drafting measures Robin before and after insertion. Compensate for the actual displacement within available scroll space. Do the same on collapse. Keep the selection, recipient and body intact.
3. Use the quoted question to visit Eli and return to Robin. Hide reply or Escape in the field keeps the draft in this session. Preserve composition keystrokes and multiline text.
4. Simulate removal of Robin’s post. Keep the draft editable, explain the block and reject submission. Restoring the post allows a nonblank reply to appear once under Robin. The example never publishes to a service.

### 中文操作规则

1. 在原页打开步桥照片。通过关闭按钮或 Escape 返回照片焦点。各帖点赞彼此独立，旧回复收起再展开后保留状态。
2. 起草时展开前文，测量插入前后 Robin 的位置，在可滚动范围内按实际位移补偿。收起时同样处理。选区、收件人和正文保持不变。
3. 通过引用回看 Eli 的问题并返回 Robin。收起或在输入框按 Escape 保留本次会话的草稿。尊重输入法组字和多行文本。
4. 模拟移除 Robin 的帖子。保留草稿编辑，说明原因并拒绝提交。恢复帖子后允许非空回复在 Robin 下方出现一次。示例不会向外部服务发送内容。

[Example · 示例实现](../../../examples/gallery/threads.js) · [Browser checks · 浏览器验证](../../../tests/threads.mjs)

## Acceptance

Expand a hidden branch above the current reply and verify the same parent and reply remain identifiable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#threads`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Show earlier replies** and check for **Nora replied**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reply to Robin**. Look for **Draft for Robin**.
3. Use **Hide reply** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-threads) · [Profile](../../../profiles/media/threads.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
