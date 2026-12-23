# Character.AI · Try a conversation persona

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md)

**角色试聊** — 浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Registration blocks the sample · 注册遮住试聊内容

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Character.AI · Registration blocks the sample](../../docs/gallery/character-before.png) | ![Character.AI · Keep conversation](../../docs/gallery/character-ui.png) | ![Character.AI · Sign in to keep this chat](../../docs/gallery/character-ux.png) |

**Try · 试一试**　`Keep conversation` → `Sign in to keep this chat`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-character)

<!-- gallery:end -->

## Visual evidence

A pale zinc shell recedes behind a white sign-up card and one near-black pill.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md?plain=1#L377) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md?plain=1#L433)

## Proposed interaction

Give a sample exchange the foreground. Offer a clearly labeled sign-in step when a visitor chooses to keep a conversation.

## Trade-off

A registration overlay on entry hides the tone people came to sample.

## Acceptance case

Dismiss sign-in and verify the sample, selected persona and scroll position remain intact.
