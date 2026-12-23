# Anthropic · Review a research brief

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md?plain=1#L466) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md?plain=1#L524)

**研究简报审阅**　象牙色长文靠粗体引句定位结论，引用跳转后回到原句，避免卡片切断论证。

## Design fit

On ivory pages, a bold sans lead flows into serif prose. Small oat tabs keep navigation subordinate to reading.

Let reviewers jump from a finding to its evidence in the same reading column. Return to the cited sentence.

**Trade-off** — A tile per finding would separate qualifications from claims.

## Return to the exact citation

Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them.

Reconnect a footnote by finding ID after text reflows. If the appendix is unavailable, leave the claim readable and retry the citation in place. On a phone, expand beneath the clause and restore the link on collapse.

**交互取舍**　在引句旁就能核对样本范围，展开附录时仍看得见论点。

## Acceptance

Follow the third citation and return by keyboard. The third claim remains in view.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#anthropic`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Evidence [3]** and check for **Appendix C**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check study scope**. Look for **12 desktop sessions**.
3. Use **Hide scope** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-anthropic) · [Profile](../../../profiles/ai/anthropic.md) · [All UX specs](../../README.md#ai)
