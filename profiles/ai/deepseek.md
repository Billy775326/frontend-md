# DeepSeek · Submit a first question

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md)

**首次提问** — 浅蓝背景突出单一输入框，中文选词不触发发送，失败保留问题。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/deepseek/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-deepseek) · [Run locally · 离线试用](../../examples/gallery/README.md)

A commuter on intermittent Wi-Fi needs to revise a question after losing the connection without sending it twice.

**Same action · 同一步操作**　`Send question` → `Offline`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![DeepSeek · DESIGN.md](../../docs/gallery/deepseek-design.png)](../../docs/gallery/deepseek-design.png) | [![DeepSeek · DESIGN.md + UX.md](../../docs/gallery/deepseek-design-ux.png)](../../docs/gallery/deepseek-design-ux.png) |

Keep the failed question editable. Separate a saved version from the one queued for delivery and let the writer change or cancel it before reconnecting. 断网后在原输入框改写。草稿可以还原，待发问题只有一份，重连前可以修改或取消。

### Try it · 试一试

**给参与者的任务**　通勤时网络中断了。把问题换个说法再试一次，说明现在有几份问题、分别在哪里。

**试走路径**　保存初稿，断网后改写并重试。检查待发内容，重连后只收一份回答。

`Save a draft here` → `Send question` → `Retry` → `Reconnect & send`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Save a draft here` → `Saved in this preview`　·　Undo / 返回　`Remove saved copy`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L45) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/deepseek.js#L80) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L41) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L30)

</details>

<!-- gallery:end -->

## Visual evidence

The translucent composer dominates a pale sky. Thin headings leave cobalt to signal submission.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L444) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L505)

## Proposed interaction

Keep the question and its two answer options in one composer. On failure, let the writer revise in place and confirm which version is waiting to go out.

## Trade-off

A launcher full of templates would displace the first input on a phone.

## Acceptance case

Confirm an input candidate without sending. Go offline, change the question, queue it and edit it again. After reconnection, the download contains only the last wording and one reply.
