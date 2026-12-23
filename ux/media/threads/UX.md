# Threads · Read a reply chain

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/threads/DESIGN.md?plain=1#L370)

**社交回复链阅读**　细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#threads`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Show earlier replies** and check for **Nora replied**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reply to Robin**. Look for **Draft for Robin**.
3. Use **Hide reply** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-threads) · [Profile](../../../profiles/media/threads.md) · [All UX specs](../../README.md#media)
