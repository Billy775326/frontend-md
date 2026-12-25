# DeepSeek · Submit a first question

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L444) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L505)

**给参与者的任务**　通勤时网络中断了。把问题换个说法再试一次，说明现在有几份问题、分别在哪里。

## 首次提问 · User decision

A commuter on intermittent Wi-Fi needs to revise a question after losing the connection without sending it twice.

**体验目标**　浅蓝背景突出单一输入框，中文选词不触发发送，失败保留问题。

## Journey · 操作路径

**试走路径**　保存初稿，尝试发送，离线时改写再重试，分清本地排队和已收到回答。

`Save a draft here` → `Send question` → `Retry`

After **Retry** look for `Queued locally`.

## Transfer and evaluation · 迁移与验证

In a support form separate the outbox from delivery. Ask how many messages reached the agent and watch for repeat submissions.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Give the blue composer one send action. Accept a composition candidate with Enter without submitting. A multiline code prompt should expose an explicit run shortcut.

中文选词留在输入框，多行代码另设明确执行方式。

## Design preservation · 视觉保护

The translucent composer dominates a pale sky. Thin headings leave cobalt to signal submission.

Expose one editable prompt and a visible Send action. Keep a failed question in place with a retry explanation.

**Trade-off** — A launcher full of templates would displace the first input on a phone.

## Keep control of sending

Offer a locally saved draft before sending. Keep the cobalt action for submitting and leave the editable question in place during an offline retry.

Handle composition before Enter and reserve Shift+Enter for a newline in multiline editors. Guard against a second request while sending. If delivery is uncertain, check the request before retrying. Keep the composer above the software keyboard and announce offline or queued separately from sent.

**交互取舍**　在输入框里先保存草稿，断网后可继续修改和重试。中文输入法选词时不能误发。

## Acceptance

With a Chinese input method, confirm a candidate without submitting. Then send once and simulate a failure.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#deepseek`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Send question** and check for **Offline**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Save a draft here**. Look for **Saved in this preview**.
3. Use **Remove saved copy** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-deepseek) · [Profile](../../../profiles/ai/deepseek.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
