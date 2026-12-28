# Character.AI · Try a conversation persona

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md?plain=1#L377) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md?plain=1#L433)

**给参与者的任务**　想在京都找个歇脚喝茶的地方，又暂时不想注册。问到建议后离开保存流程，还能接着聊吗？

## 角色试聊 · User decision

A curious visitor wants a local tea recommendation before deciding whether the conversation merits an account.

**体验目标**　浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。

## Journey · 操作路径

**试走路径**　选吃喝话题，追问后尝试保存，取消登录，换到清晨再回来看追问。

`Local flavors` → `Ask Mika for a tip` → `Keep conversation` → `Keep exploring` → `Morning walks` → `Local flavors`

After **Local flavors** look for `Mika suggests`.

## A tea stop between trains · 换乘间隙找茶馆

A visitor has twenty minutes before a train. They want to keep Mika’s suggestion without sharing an unfinished message. Both versions accept typed questions, keep separate topic histories, and download the current conversation. The guide uses local, fictional replies. There is no account or live travel service.

| Decision | DESIGN.md | DESIGN.md + UX.md |
| --- | --- | --- |
| What can I ask? | Pick a topic below the composer and type a question. | Show the current topic above the messages. Offer a topic-specific follow-up without replacing the draft. |
| What will I keep? | Download the open conversation. | Preview its topic, count and last reply. To take just one suggestion, bookmark the reply and open **Trip notes**. |
| Where did Mika say that? | Return to the relevant topic and scroll. | **Show in chat** restores the original message, including a hidden tip. Bind bookmarks to the topic and message, regardless of their order on screen. |
| What if I change my mind? | Dismiss the account prompt. | Restore draft selection and the chat’s scroll position. Allow undo after removing a trip note. |

**浏览器复核**　在 Local flavors 发送 `I have 20 minutes`。Mika 给出外带茶的建议。再询问安静的座位，收藏庭院建议。留下一段未发送的草稿后打开保存预览，下载内容只能包含当前话题中的消息。取消后检查选中文字和滚动位置。切换话题，打开 Trip notes，移除后撤销，再用 Show in chat 回到对应回复。刷新会清空试聊和收藏。

## Transfer and evaluation · 迁移与验证

In a guest tour keep saved places separate from trial history. Ask which advice survived and whether an account now exists.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Delay account choice until the visitor tries to keep the sample. A private conversation needs an identity check before its first message. See [Kyoto conversation states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/character/DESIGN.md).

公开试聊可延后登录。私人对话先确认身份。

## Design preservation · 视觉保护

A pale zinc shell recedes behind a white sign-up card and one near-black pill.

On wide screens the white conversation card overlaps the left edge of Mika’s illustration. Keep her face outside the card. At 800 px and below, crop the scene to a shallow banner above the conversation. Give the transcript its own scroll area so the composer stays within reach. Keep the same persona, material and information hierarchy in the save view. This example uses original still artwork in place of the reference’s video.

Give a sample exchange the foreground. Offer a clearly labeled sign-in step when a visitor chooses to keep a conversation.

**Trade-off** — A registration overlay on entry hides the tone people came to sample.

## Guest trial and retention

Let visitors steer a sample conversation before committing. Put the optional follow-up under the reply and keep it attached to its own topic through sign-in.

Offer two or three short starters inside the chat. Scope the transcript by persona and topic. If saving requires an account, explain what will be retained before requesting sign-in. On dismissal restore the last message, draft and keyboard position. Let the artwork yield space to the reply on a phone.

**交互取舍**　用话题胶囊切换试聊，把追问留在当前对话。取消保存后，继续刚才的话题。

## Acceptance

Dismiss sign-in and verify the sample, selected persona and scroll position remain intact.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#character`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Keep conversation** and check for **Sign in to keep this chat**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Ask Mika for a tip**. Look for **Mika suggests**.
3. Use **Hide follow-up** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-character) · [Profile](../../../profiles/ai/character.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
