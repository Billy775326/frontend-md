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

Offer a locally saved draft before sending. Keep the cobalt action for submitting and leave the editable question in place during an offline retry. 在输入框里先保存草稿，断网后可继续修改和重试。中文输入法选词时不能误发。

### Try it · 试一试

**给参与者的任务**　通勤时网络中断了。把问题换个说法再试一次，说明现在有几份问题、分别在哪里。

**试走路径**　保存初稿，尝试发送，离线时改写再重试，分清本地排队和已收到回答。

`Save a draft here` → `Send question` → `Retry`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Save a draft here` → `Saved in this preview`　·　Undo / 返回　`Remove saved copy`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L45) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L17) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L41) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L30)

</details>

<!-- gallery:end -->

## Visual evidence

The translucent composer dominates a pale sky. Thin headings leave cobalt to signal submission.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L444) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L505)

## Proposed interaction

Expose one editable prompt and a visible Send action. Keep a failed question in place with a retry explanation.

## Trade-off

A launcher full of templates would displace the first input on a phone.

## Acceptance case

With a Chinese input method, confirm a candidate without submitting. Then send once and simulate a failure.
