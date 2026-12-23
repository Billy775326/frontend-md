# Perplexity · Check answer citations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md?plain=1#L574) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md?plain=1#L638)

**回答引用核验**　细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。

## Design fit

Teal-black text, subtle translucent dividers and a quiet rail keep the answer in the foreground.

Tie each claim to a numbered source. Open evidence alongside the passage or in a returnable sheet on phones.

**Trade-off** — A bibliography alone forces readers to reconstruct which source supports a claim.

## Check support clause by clause

Attach each source to the exact clause it supports. Highlight that clause when evidence opens, and return focus to the citation when dismissed.

Number references in reading order. Keep source title and passage together. If the source cannot be retrieved, flag that citation and leave the answer accessible. Escape closes the active excerpt and returns focus to its number.

**交互取舍**　让两条主张各自带出处，展开后标记对应语句，关闭来源时焦点回到原引用。

## Acceptance

Open the second source of a claim and close it. Focus returns to that exact citation.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#perplexity`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **[2] Leaf pigments** and check for **Source 02**.
2. Reset, select **DESIGN.md + UX.md**, then choose **[1] Daylight**. Look for **Source 01**.
3. Use **Return to daylight** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-perplexity) · [Profile](../../../profiles/ai/perplexity.md) · [All UX specs](../../README.md#ai)
