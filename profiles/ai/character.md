# Character.AI · Try a conversation persona

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md)

**角色试聊** — 浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L21) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/workspace.js#L45)

[Task UX.md · 专属规范](../../ux/ai/character/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L17)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Character.AI · DESIGN.md](../../docs/gallery/character-design.png)](../../docs/gallery/character-design.png) | [![Character.AI · DESIGN.md + UX.md](../../docs/gallery/character-design-ux.png)](../../docs/gallery/character-design-ux.png) |

**UX.md**　`Ask Mika for a tip` → `Mika suggests`　·　Undo / 返回　`Hide follow-up`

Let visitors steer a sample conversation before committing. Put the optional follow-up under the reply and keep it attached to its own topic through sign-in. 用话题胶囊切换试聊，把追问留在当前对话。取消保存后，继续刚才的话题。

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
