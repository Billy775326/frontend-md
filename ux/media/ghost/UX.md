# Ghost · Review a newsletter draft

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md?plain=1#L558) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ghost/DESIGN.md?plain=1#L623)

**给参与者的任务**　正式发给订阅者之前先给编辑看一封。现在分别有多少人收到了邮件？

## 邮件简报审稿 · User decision

An editor testing a newsletter needs confirmation that subscribers have yet to receive it.

**体验目标**　正文与发送区分离，测试投递和全量发送显示不同受众与状态。

## Journey · 操作路径

**试走路径**　发送测试邮件，核对正式受众计数，再重置测试。

`Send test` → `Audit recipients` → `Close audit` → `Reset test`

After **Audit recipients** look for `0 of 1,208`.

## Transfer and evaluation · 迁移与验证

For campaign previews log test destinations separately. Any claim of full delivery disqualifies the confirmation.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Put test delivery beside the draft audience summary. Changing to the full list requires an explicit recipient count and a separate send decision.

测试投递紧邻草稿，群发另核对人数与发送意图。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ghost`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Send test** and check for **Preview sent to editor**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Audit recipients**. Look for **0 of 1,208**.
3. Use **Close audit** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ghost) · [Profile](../../../profiles/media/ghost.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
