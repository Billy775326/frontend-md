# DeepSeek · Submit a first question

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L444) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deepseek/DESIGN.md?plain=1#L505)

**给参与者的任务**　通勤时网络中断了。把问题换个说法再试一次，说明现在有几份问题、分别在哪里。

## 首次提问 · User decision

A commuter on intermittent Wi-Fi needs to revise a question after losing the connection without sending it twice.

**体验目标**　通勤途中修改课堂提问，确认选词不会发出问题，知道哪一版仍在本地，能够在恢复连接前纠正或撤回。

## Journey · 操作路径

**试走路径**　保存初稿，断网后改写并重试。检查待发内容，重连后只收一份回答。

`Save a draft here` → `Send question` → `Retry` → `Reconnect & send`

A teacher is preparing a science lesson on a train. The first question asks why many coasts have two high tides each day. During a connection loss the teacher changes it to a question about breaking waves. Which wording and which answer options will be used?

| Moment | What the teacher can do | What leaves the draft |
| --- | --- | --- |
| Writing | Confirm a Chinese candidate, enter a newline with Shift+Enter, choose DeepThink or Search notes | Nothing. A blank question cannot be sent |
| Save a draft here | Keep the wording and both choices together. Restore them or undo the restore | One local copy, outside the queue |
| Offline | Keep typing at the same position. Review the previous wording while editing | No delivery. The simulated failure occurs before transmission |
| Retry | Inspect the exact question waiting for reconnection | **Queued locally** means one frozen copy, with no reply yet |
| Edit queued question | Remove it from the queue and reopen the editor. Retry after revising | The new copy replaces the previous one |
| Cancel send | Keep the text in the composer | No queued copy remains |
| Reconnect & send | Read one simulated reply and download the Q&A | Only the queued version and its reply appear in the text file |

Both versions use a local classroom exercise. The first send fails, Retry queues one question, and explicit reconnection delivers it. New questions in the connected session go straight to the sample reply. The UX version also separates a restorable copy from the pending message and offers editing and cancellation before delivery.

**验证方法**　把潮汐问题改成海浪问题，切换两个回答选项，恢复初稿后再撤销恢复。重试后先修改或取消，再重新排队。下载的文本应只有最后一版和对应回答。刷新清空本次会话。

## Transfer and evaluation · 迁移与验证

Ask the teacher to point to the exact text due to be sent before reconnecting. Record any mistaken belief that the saved draft was also queued. Repeat with a software keyboard and a long question. If the status disappears behind the keyboard, keep the editable line and the current action together before adding any further controls.

For a live chat, distinguish a known failure before transmission from an unknown acknowledgment. Reconcile the original message ID before retrying an uncertain delivery. A server and a durable outbox would need their own duplicate prevention and recovery tests.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　After trying a sample, **Undo sample** brings back the last unsaved question and its options. **Restore draft** retrieves the separate saved copy. Keep errors beside the question and lock the queued copy until editing resumes. A shared or multi-message outbox needs a stable identity and separate controls per message.

选择示例后，用 **Undo sample** 找回被替换的改写和回答选项，用 **Restore draft** 取回手动保存的初稿。入队后切回编辑才能修改。多条消息同时等待时，分别标明发送状态和操作对象。

## Design preservation · 视觉保护

The translucent composer dominates a pale sky. Thin headings leave cobalt to signal submission.

Keep the question and its two answer options in one composer. On failure, let the writer revise in place and confirm which version is waiting to go out.

**Trade-off** — A launcher full of templates would displace the first input on a phone.

See the [local DESIGN.md](DESIGN.md) for the visual states of the composer, recovery actions and queue.

## Try a sample without losing the question · 试用示例并找回改写

In both versions, choosing a sample fills the composer without sending. Keep one temporary copy of the latest unsaved question, its answer options and text selection. Browsing unedited samples keeps that same copy. **Undo sample** returns focus to the question and restores the selection. If the sample was edited, **Swap back** retrieves that edit. A new sample chosen over another edit replaces the temporary copy with the latest edit.

In the UX version, **Restore draft** retrieves the manually saved copy. **Undo restore** reverses that action even on an immediate second tap. Removing the saved copy leaves the temporary edit available. Queueing hides recovery actions until editing resumes or the send is cancelled. Starting a new question or reloading ends this history.

两版都只保留最近一次被示例替换的改写，连续浏览未改动的示例不会覆盖它。撤销时恢复文字、回答选项、焦点和选区。若修改了示例，返回后仍能切回刚写的内容。增强版的手动保存副本独立保留，快速连续操作恢复与撤销也应生效。排队时暂停改写，取消或重新编辑后可继续找回。新建问题或刷新会清除历史。

## Keep control of sending

Keep the failed question editable. Separate a saved version from the one queued for delivery and let the writer change or cancel it before reconnecting.

Keep the top edge of the composer stable as feedback appears below it. Respect composition events and key code 229. Ignore a held Enter key and prevent a double-click on Retry from activating a newly exposed queue action. Announce offline, waiting and received separately. Use a read-only question for the queue so a late edit cannot diverge from the pending copy.

**交互取舍**　断网后在原输入框改写。草稿可以还原，待发问题只有一份，重连前可以修改或取消。

## Acceptance

Save question A, type B, change both options and select part of B. Try Moon phases and Waves. Restore A and immediately undo the restore. Expect Waves, then use **Undo sample** to recover B, both options and the original selection. Repeat by touch and keyboard. No step should enqueue a question.

Confirm an input candidate without sending. Go offline, change the question, queue it and edit it again. After reconnection, the download contains only the last wording and one reply.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#deepseek`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Send question** and check for **Offline**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Save a draft here**. Look for **Saved in this preview**.
3. Use **Remove saved copy** to reverse the change. Repeat with the keyboard and on a phone.
4. After a failed send, change the text and press **Retry** twice quickly. The question should remain queued. Choose **Edit queued question** or **Cancel send** before trying again.
5. Choose **Reconnect & send** and **Download Q&A**. Compare the file with the final text. Try a new question without reloading the page.

Run `npm run deepseek:check` for the [offline and gallery checks](../../../tests/deepseek.mjs). Composition events are simulated. Verify a real device keyboard separately. The [local lesson](../../../examples/gallery/deepseek.js) uses scripted replies for tides, waves and Moon phases. It makes no external requests.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-deepseek) · [Profile](../../../profiles/ai/deepseek.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
