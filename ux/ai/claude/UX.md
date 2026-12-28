# Claude · Revise a long draft

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L396) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L455)

**给参与者的任务**　把渡海那句写短一些，但让叙述者始终是“我们”。如果对第二处反悔，第一处会怎样？

**长文协作修改**　暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

## Author and purpose · 作者与目的

A writer is reviewing a short coastal essay on a laptop or phone. The first proposed change shortens a sentence. The second shifts the narrator away from “we”. The author should be able to keep the economy of the first edit and decline the change of voice independently.

**体验目标**　作者能发现第二条建议改变了叙述人称，在上下文里试读自己的改写，并在下载前说清楚哪一版会交稿。

## The draft is the working object

In *Letters from the coast*, two siblings carry a letter across the water. Replacing “We saw the last light on the pier” with “The last light faded from the pier” removes the witnesses. Is saving one word worth that change?

Both versions start with the same nine paragraphs. Only two sentences in paragraph two can change. In DESIGN.md, numbered references connect the passage to the notes below the essay. In DESIGN.md + UX.md, open one note in the paragraph and leave the other sentence readable. Keep the brief and draft download available during review.

| Decision | What changes | What must survive |
| --- | --- | --- |
| Accept revision | Apply the shorter crossing sentence | The second change remains pending |
| Suggestion 2 → Keep second original | Retain “We saw the last light on the pier.” | The accepted crossing sentence |
| Undo decision 2 | Reopen that suggestion and return focus | The first decision and all other paragraphs |
| Rewrite → Try in paragraph | Read the author’s provisional ending in context | The downloaded draft stays unchanged |
| Original / Current draft / With suggestions | Compare the starting text, export and provisional reading | Confirmed choices override suggestions in both later versions |
| Back to rewrite | Return focus to the field | The author’s unconfirmed words |
| Cancel or Escape in the field | Close the editor and allow Resume rewrite | Retain the local text separately from the draft |
| Apply my wording | Commit one nonblank sentence | The other decision and the surrounding text |

Count explicit choices to keep the original as reviewed. An open rewrite takes precedence over its preset suggestion in the preview. Cancel removes that wording from preview and retains it for **Resume rewrite**. Report blank input beside the field. Reloading clears the local session.

For this English exercise, count whitespace-separated words and check for the standalone word “we” without regard to case. A quotation can contain “we” even when the narrator changes. Leave the decision to the author. In a collaborative product, check the source revision before applying edits and preserve both texts on conflict.

**判断边界**　示例只按空白统计英文单词，检查句中是否有独立的 we。引语中也可能出现 we，作者仍需结合上下文判断。草稿只在本次页面会话中保留。

**试走路径**　采纳第一处，第二处改写为「We watched the light fade.」。在 Try in paragraph 里对照 Current draft 和 With suggestions。确认改写后再撤销第二处，下载检查第一处是否保留。

## Transfer and evaluation · 迁移与验证

For an AI-generated monitoring summary, review a proposed explanation beside its evidence. Preserve analyst wording on rejection and record which run generated the suggestion. For repetitive structured corrections, test a keyboard queue instead of prose.

Ask a writer to make the passage shorter while retaining first-person narration. Have them predict what remains after leaving preview and undoing their second choice. Check their final text, uncertainty about authorship and unintended changes. The simulation does not save to a server.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Let a writer audition one change against the surrounding serif paragraph. Clear the rewrite to check the [disabled controls](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/claude/DESIGN.md). Apply and preview stay inactive until the writer enters text. Cancel remains available. Move to a revision history when overlapping edits make an individual undo ambiguous.

段内试读、逐条撤销。清空改写后，应用和试读变为暖灰色并禁用，取消仍可使用。输入有效文字后再试读。多处修改重叠时改用版本对照。

## Design preservation · 视觉保护

Use the same warm paper, serif title, small coastal illustration and column measure across both versions. Keep the comparison inside the reading column on a phone. See the [local DESIGN.md](DESIGN.md) for available, focused, pressed and disabled states.

**Trade-off** — An accept button on every paragraph distracts from the argument.

## Protect the author's voice

Show how each edit changes the length and the narrator’s “we”. Let the author read their own wording in context before it enters the download.

Let the author try a sentence next to its neighbor without scrolling back to the title. Use **Back to rewrite** or Escape to return from that preview. Announce the selected reading and whether it contributes to the download.

**交互取舍**　在原段落中对照字数和人称，试读自己的改写。下载只包含已确认的修改，撤销只影响所选句。

## Recover from a blank rewrite · 空白改写与恢复

When the sentence contains only whitespace, keep focus in the editor and explain what to enter beside the field. Disable **Apply my wording** and, where available, **Try in paragraph**. Tab moves from the empty field to **Cancel**. Cancelling and resuming retains the text and its validation state. As soon as the author enters nonblank wording, restore the actions and replace the error with the count or voice feedback. Only applying the change updates the download.

清空句子或只输入空白时，在原处提示如何修正，禁用应用和试读，保留取消入口。按 Tab 可直接到取消。关闭后继续改写时保留输入和校验状态。补入有效文字后立即恢复操作和字数或人称提示，确认应用后才更新下载稿。

## Access and trust · 可访问性与信任

Read the old and proposed phrases with explicit labels. The author must be able to reject a voice change without relying on coral emphasis or strikethrough alone.

## Acceptance

On desktop and mobile, clear a rewrite and try spaces. Check the disabled actions at rest and under the pointer or finger. Cancel and resume, correct the sentence and confirm that a preview leaves the download unchanged.

Reject the second suggestion and verify the first accepted change survives and the cursor returns to the passage.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#claude`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Accept revision** and check for **Revision accepted**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Read revised paragraph**. Look for **Reading preview**.
3. Use **Show revision marks** to reverse the change. Repeat with the keyboard and on a phone.
4. Select **Suggestion 2** and **Rewrite**. Enter “We watched the light fade.” Choose **Try in paragraph** and compare **Current draft** with **With suggestions**. Download during preview. The file must still contain “We saw the last light on the pier.”
5. Return to the rewrite, apply it and download again. Only the second sentence should change. Undo that decision and compare the entire file with the first download.

Run `npm run claude:check` to export and exercise both single-file pages and both gallery modes. The [download checks](../../../tests/claude.mjs) compare complete text files. The suggestions are scripted.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-claude) · [Profile](../../../profiles/ai/claude.md) · [All UX specs](../../README.md#ai)

[Browser checks](../../../tests/journeys.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
