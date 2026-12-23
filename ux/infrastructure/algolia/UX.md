# Algolia · Tune search relevance

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L544) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L605)

**搜索相关性调优**　深色区固定查询，浅色双列对照排名，调权时保留原基线。

## Design fit

Midnight bands separate query context from pale, tightly headed result sections.

Pin a query above paired rankings. Mark moved results with their old and new ranks.

**Trade-off** — Reordering a single list hides regressions outside the top result.

## Inspect displacement

Keep the original ranks fixed and expose directional changes for all hits. A boost should reveal displaced products as well as the winner.

Freeze query and baseline while tuning. Ignore results for an older query. On a narrow screen keep product, old rank and new rank together even when hiding supplemental metrics.

**交互取舍**　按原排名对齐每项变化，调权后同时看出提升项和被挤下去的结果。

## Acceptance

Change a weight twice and verify both comparisons use the same baseline query.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#algolia`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Boost title** and check for **Moved up 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show movement**. Look for **No rank changes**.
3. Use **Hide movement** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-algolia) · [Profile](../../../profiles/infrastructure/algolia.md) · [All UX specs](../../README.md#infrastructure)
