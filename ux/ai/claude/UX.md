# Claude · Revise a long draft

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L396) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L455)

**给参与者的任务**　把渡海那句写短一些，但让叙述者始终是“我们”。如果对第二处反悔，第一处会怎样？

**长文协作修改**　暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

## Author and purpose · 作者与目的

A writer is reviewing a short coastal essay on a laptop or phone. The first proposed change shortens a sentence. The second shifts the narrator away from “we”. The author should be able to keep the economy of the first edit and decline the change of voice independently.

**体验目标**　作者掌握最后决定权。能看懂建议为什么出现、哪些文字已生效、哪些还可以单独撤销。

## The draft is the working object

Keep the editorial brief one step away. Read the original passage, inspect a suggestion, listen for the narrator's voice in context and decide one sentence at a time. Leave the opening and closing sentences outside the editable range. The base puts both changes below the draft. UX brings the selected change into the paragraph and offers a clean reading pass.

| Decision | State transition | What must survive |
| --- | --- | --- |
| Read revised paragraph | Preview pending language without committing it | Original wording, prior choices and review count |
| Accept revision | Apply the shorter crossing sentence | The second change remains pending |
| Suggestion 2 → Keep second original | Retain “We saw the last light on the pier.” | The accepted crossing sentence |
| Undo decision 2 | Reopen only that suggestion | Its focus, the first decision and both framing sentences |

The review count reports decisions, including rejections. Reading mode explicitly says it includes pending edits. On a phone place each decision directly beneath its text. In a live collaborative draft, compare the base revision again before applying. Preserve conflicting work and ask for a fresh review.

**试走路径**　通读预览后返回，确认尚未采纳。接受第一条、保留第二条原文，再撤销第二次决定。整个过程不应改变首尾句。

## Transfer and evaluation · 迁移与验证

For an AI-generated monitoring summary, review a proposed explanation beside its evidence. Preserve analyst wording on rejection and record which run generated the suggestion. For repetitive structured corrections, test a keyboard queue instead of prose.

Ask a writer to make the passage shorter while retaining first-person narration. Have them predict what remains after leaving preview and undoing their second choice. Check their final text, uncertainty about authorship and unintended changes. The simulation does not save to a server.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Let a writer audition one change against the surrounding serif paragraph. Move to a revision history when overlapping edits make an individual undo ambiguous.

段内试读、逐条撤销。多处修改重叠时改用版本对照。

## Design preservation · 视觉保护

Cream and serif headings favor reading. Coral stands out against the darker embedded examples.

Keep prose in a single column and reveal a before-and-after view for a selected passage. Reserve coral for accepting the revision.

**Trade-off** — An accept button on every paragraph distracts from the argument.

## Protect the author's voice

Give the editor a clean reading pass between reviewing the diff and accepting it. Protect both surrounding sentences and keep undo within the passage.

Show original and proposed wording in reading order, with explicit deletion and insertion labels for assistive technology. If the passage changed during generation, require a new comparison. On a narrow page keep Accept and Undo adjacent to the affected paragraph.

**交互取舍**　在原段落里切换修订标记和连读预览。通读不等于采纳，采纳后仍可撤回。

## Access and trust · 可访问性与信任

Read the old and proposed phrases with explicit labels. The author must be able to reject a voice change without relying on coral emphasis or strikethrough alone.

## Acceptance

Reject the second suggestion and verify the first accepted change survives and the cursor returns to the passage.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#claude`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Accept revision** and check for **Revision accepted**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Read revised paragraph**. Look for **Reading preview**.
3. Use **Show revision marks** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-claude) · [Profile](../../../profiles/ai/claude.md) · [All UX specs](../../README.md#ai)

[Browser checks](../../../tests/journeys.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
