# Character.AI · Try a conversation persona

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md)

**角色试聊** — 浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/character/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-character) · [Run locally · 离线试用](../../examples/gallery/README.md)

A curious visitor wants a local tea recommendation before deciding whether the conversation merits an account.

**Same action · 同一步操作**　`Keep conversation` → `Sign in to keep this chat`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Character.AI · DESIGN.md](../../docs/gallery/character-design.png)](../../docs/gallery/character-design.png) | [![Character.AI · DESIGN.md + UX.md](../../docs/gallery/character-design-ux.png)](../../docs/gallery/character-design-ux.png) |

Let visitors steer a sample conversation before committing. Put the optional follow-up under the reply and keep it attached to its own topic through sign-in. 用话题胶囊切换试聊，把追问留在当前对话。取消保存后，继续刚才的话题。

### Try it · 试一试

**给参与者的任务**　想在京都找个歇脚喝茶的地方，又暂时不想注册。问到建议后离开保存流程，还能接着聊吗？

**试走路径**　选吃喝话题，追问后尝试保存，取消登录，换到清晨再回来看追问。

`Local flavors` → `Ask Mika for a tip` → `Keep conversation` → `Keep exploring` → `Morning walks` → `Local flavors`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Ask Mika for a tip` → `Mika suggests`　·　Undo / 返回　`Hide follow-up`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L21) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/character.js#L75) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L1)

</details>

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
