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

Ask an editor to revise the headline during a pending test. If they think the new draft reached the editor or any subscribers, revisit the revision label and audience counts. 请编辑在试发等待回执时修改标题。若误认为新稿已送达编辑或订阅者，应调整版本标记和收件计数。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Separate the editorial draft from test delivery. A real broadcast would require its own recipient review and explicit send action. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/ghost/DESIGN.md).

草稿和试发分开。真正群发需要独立的受众复核及发送操作。

## Design preservation · 视觉保护

Bold editorial headings and contrasting slate bands separate reading from compact black actions.

Keep the reading column clean. Place audience and test delivery in a separate review strip before sending.

**Trade-off** — An identical button for test and full delivery obscures audience scope.

## Separate test and broadcast

Separate test delivery from the subscriber count. Keep the full audience visibly pending after the editor receives the test.

Give preview and subscriber delivery separate recipient summaries. Block duplicate submission while the provider confirms a send. A test failure must leave the editorial draft and subscriber list unchanged.

**交互取舍**　核对测试与正式收件范围，试发后订阅者投递数仍为零。

## Testing a revision · 试发版本

1. The local sample has one editor and 1,208 subscribers. Test only the editor. Keep subscriber delivery pending and its delivered count at zero. The page sends no email and offers no broadcast action.
2. Edit headline accepts up to 120 characters. Reject whitespace alone and preserve the input. Enter saves except during composition. Cancel or Escape discards the edit. Return focus to Edit headline. Increase the revision only when the saved title changes.
3. Open Delivery simulation to choose a response. Immediate records a test receipt. Wait for receipt freezes the submitted headline and revision. Lock duplicate submission and the response options while pending. Allow further edits. Check receipt confirms the captured revision.
4. Audit recipients shows the tested headline independently of the draft. Warn if the current revision has changed. Fail once leaves both counts at zero. Retry with the current draft. Reset test clears the local test record while preserving the article and its revision.

### 中文操作规则

1. 本地样例包含一名编辑和 1,208 名订阅者。试发仅面向编辑。订阅者始终待发送，送达数为零。页面不会发送邮件，也没有群发操作。
2. 标题最多 120 个字符，纯空白报错并保留输入。Enter 保存，输入法选词期间不提交。取消或 Escape 放弃编辑，焦点返回入口。只有保存后的标题发生变化才增加版本号。
3. 在投递模拟区选择响应方式。立即确认会记录测试回执。等待回执时固定提交的标题和版本，锁定重复试发和响应选项，仍可继续改稿。查询回执只确认已提交版本。
4. 收件人审计独立显示试发标题。草稿版本已变化时提示旧回执不适用于新稿。单次失败后两组送达数均为零，重试使用最新草稿。重置试发只清除本地试发记录，保留稿件和版本。

[Example · 示例实现](../../../examples/gallery/ghost.js) · [Browser checks · 浏览器验证](../../../tests/ghost.mjs)

## Acceptance

Send a fixture preview to one address. Subscriber delivery remains pending and clearly distinct.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ghost`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Send test** and check for **Preview sent to editor**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Audit recipients**. Look for **0 of 1,208**.
3. Use **Close audit** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ghost) · [Profile](../../../profiles/media/ghost.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
