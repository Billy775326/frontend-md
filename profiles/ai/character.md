# Character.AI · Try a conversation persona

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md)

**角色试聊** — 浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L21) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/workspace.js#L52)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Character.AI · DESIGN.md](../../docs/gallery/character-design.png)](../../docs/gallery/character-design.png) | [![Character.AI · DESIGN.md + UX.md](../../docs/gallery/character-design-ux.png)](../../docs/gallery/character-design-ux.png) |

Move the topics beside the chat. Choose Local flavors, open the save prompt and dismiss it. The tea conversation stays selected. 把话题移到对话旁。选 Local flavors，打开保存提示后关闭，核对茶馆话题是否保留。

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
