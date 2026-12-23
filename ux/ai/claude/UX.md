# Claude · Revise a long draft

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L396) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L455)

**长文协作修改**　暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

## Design fit

Cream and serif headings favor reading. Coral stands out against the darker embedded examples.

Keep prose in a single column and reveal a before-and-after view for a selected passage. Reserve coral for accepting the revision.

**Trade-off** — An accept button on every paragraph distracts from the argument.

## Protect the author's voice

Give the editor a clean reading pass between reviewing the diff and accepting it. Protect both surrounding sentences and keep undo within the passage.

Show original and proposed wording in reading order, with explicit deletion and insertion labels for assistive technology. If the passage changed during generation, require a new comparison. On a narrow page keep Accept and Undo adjacent to the affected paragraph.

**交互取舍**　在原段落里切换修订标记和连读预览。通读不等于采纳，采纳后仍可撤回。

## Acceptance

Reject the second suggestion and verify the first accepted change survives and the cursor returns to the passage.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#claude`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Accept revision** and check for **Revision accepted**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Read revised paragraph**. Look for **Reading preview**.
3. Use **Show revision marks** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-claude) · [Profile](../../../profiles/ai/claude.md) · [All UX specs](../../README.md#ai)
