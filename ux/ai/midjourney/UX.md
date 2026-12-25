# Midjourney · Compare image variations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L511)

**给参与者的任务**　对比候选图的地平线位置。请说明你如何保证换图时参考画面和观察比例一致。

## 生成图变体评选 · User decision

An art director must judge a horizon against the same reference crop while switching between two candidates.

**体验目标**　浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。

## Journey · 操作路径

**试走路径**　放大成对画面，换到候选 B，再缩回全图，核对参考图与两侧种子。

`Zoom pair` → `Candidate B` → `Fit pair`

After **Candidate B** look for `Both crops` · After **Fit pair** look for `Seed 78`.

## Transfer and evaluation · 迁移与验证

In a print proof lock zoom only for equal page sizes. Record any vote made with unequal crops or a forgotten reference.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Pin the reference outside the candidate grid and couple zoom only for comparable crops. Free the two views when aspect ratios hide different regions.

同构图联动缩放。裁切范围不同，允许分别检查边缘。

## Design preservation · 视觉保护

The indigo ASCII landing treatment gives way to a light workspace that leaves room for image color.

Use the quiet workspace for a contact sheet. Pin one reference and synchronize zoom between it and the candidate.

**Trade-off** — Carrying the dark splash artwork into the comparison area would bias contrast judgments.

## Keep a comparable crop

Lock both crops to the same magnification so the horizon remains comparable as candidates change. Keep each seed with its image.

Use one normalized zoom center for both frames. On narrow screens stack the crops with their seed labels or alternate them at the same scale. If a candidate fails to load, retain the reference and identify the missing seed before allowing a comparison.

**交互取舍**　同步放大参考图和候选图，再切换候选图，保持取景和倍率一致，种子跟图走。

## Reference and proposed test · 参考依据与验证提案

[Midjourney inspiration images](https://docs.midjourney.com/hc/en-us/articles/32040250122381-Inspiration-Images)　An inspiration image can influence generation. Pair inspection is a separate proposal. Place a flaw near the edge of a portrait and compare it with a landscape crop. Record whether the reviewer can find the flaw without losing the reference.

参考图可影响生成。把瑕疵放在竖图边缘，与横图对比，观察审阅人能否保留参考图并找到瑕疵。

## Acceptance

Zoom and change the candidate. Verify the same crop, reference and seed labels remain identifiable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#midjourney`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Candidate B** and check for **Seed 78**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Zoom pair**. Look for **Both crops · 170%**.
3. Use **Fit pair** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-midjourney) · [Profile](../../../profiles/ai/midjourney.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
