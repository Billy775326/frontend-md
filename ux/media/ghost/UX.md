# Ghost · Review a newsletter draft

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md?plain=1#L558) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md?plain=1#L623)

**邮件简报审稿**　正文与发送区分离，测试投递和全量发送显示不同受众与状态。

## Design fit

Bold editorial headings and contrasting slate bands separate reading from compact black actions.

Keep the reading column clean. Place audience and test delivery in a separate review strip before sending.

**Trade-off** — An identical button for test and full delivery obscures audience scope.

## Separate test and broadcast

Separate test delivery from the subscriber count. Keep the full audience visibly pending after the editor receives the test.

Give preview and subscriber delivery separate recipient summaries. Block duplicate submission while the provider confirms a send. A test failure must leave the editorial draft and subscriber list unchanged.

**交互取舍**　核对测试与正式收件范围，试发后订阅者投递数仍为零。

## Acceptance

Send a fixture preview to one address. Subscriber delivery remains pending and clearly distinct.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ghost`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Send test** and check for **Preview sent to editor**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Audit recipients**. Look for **0 of 1,208**.
3. Use **Close audit** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ghost) · [Profile](../../../profiles/media/ghost.md) · [All UX specs](../../README.md#media)
