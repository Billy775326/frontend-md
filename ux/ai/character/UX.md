# Character.AI · Try a conversation persona

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md?plain=1#L377) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/character/DESIGN.md?plain=1#L433)

**角色试聊**　浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。

## Design fit

A pale zinc shell recedes behind a white sign-up card and one near-black pill.

Give a sample exchange the foreground. Offer a clearly labeled sign-in step when a visitor chooses to keep a conversation.

**Trade-off** — A registration overlay on entry hides the tone people came to sample.

## Guest trial and retention

Let visitors steer a sample conversation before committing. Put the optional follow-up under the reply and keep it attached to its own topic through sign-in.

Offer two or three short starters inside the chat. Scope the transcript by persona and topic. If saving requires an account, explain what will be retained before requesting sign-in. On dismissal restore the last message, draft and keyboard position. Let the artwork yield space to the reply on a phone.

**交互取舍**　用话题胶囊切换试聊，把追问留在当前对话。取消保存后，继续刚才的话题。

## Acceptance

Dismiss sign-in and verify the sample, selected persona and scroll position remain intact.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#character`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Keep conversation** and check for **Sign in to keep this chat**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Ask Mika for a tip**. Look for **Mika suggests**.
3. Use **Hide follow-up** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-character) · [Profile](../../../profiles/ai/character.md) · [All UX specs](../../README.md#ai)
