# Midjourney · Compare image variations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L511)

**生成图变体评选**　浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。

## Design fit

The indigo ASCII landing treatment gives way to a light workspace that leaves room for image color.

Use the quiet workspace for a contact sheet. Pin one reference and synchronize zoom between it and the candidate.

**Trade-off** — Carrying the dark splash artwork into the comparison area would bias contrast judgments.

## Keep a comparable crop

Lock both crops to the same magnification so the horizon remains comparable as candidates change. Keep each seed with its image.

Use one normalized zoom center for both frames. On narrow screens stack the crops with their seed labels or alternate them at the same scale. If a candidate fails to load, retain the reference and identify the missing seed before allowing a comparison.

**交互取舍**　同步放大参考图和候选图，再切换候选图，保持取景和倍率一致，种子跟图走。

## Acceptance

Zoom and change the candidate. Verify the same crop, reference and seed labels remain identifiable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#midjourney`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Candidate B** and check for **Seed 78**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Zoom pair**. Look for **Both crops · 170%**.
3. Use **Fit pair** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-midjourney) · [Profile](../../../profiles/ai/midjourney.md) · [All UX specs](../../README.md#ai)
