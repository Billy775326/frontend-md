# Anthropic · Review a research brief

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md)

**研究简报审阅** — 象牙色长文靠粗体引句定位结论，引用跳转后回到原句，避免卡片切断论证。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L13) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/anthropic.js#L1)

[Task UX.md · 专属规范](../../ux/ai/anthropic/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/anthropic.js#L1)

Read the third finding, check who was studied and return to the same sentence. Open the second citation to try a failed lookup. 从第三条结论核实样本范围，再回到原句。第二条引用可体验失败重试。

Both images follow **Evidence [3]**. 两版截图对应同一步操作。

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Anthropic · DESIGN.md](../../docs/gallery/anthropic-design.png)](../../docs/gallery/anthropic-design.png) | [![Anthropic · DESIGN.md + UX.md](../../docs/gallery/anthropic-design-ux.png)](../../docs/gallery/anthropic-design-ux.png) |

**UX.md**　`Check study scope` → `12 desktop sessions`　·　Undo / 返回　`Hide scope`

Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them. 在引句旁就能核对样本范围，展开附录时仍看得见论点。

**Try · 试一试**　`Evidence [3]` → `Appendix C`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-anthropic)

<!-- gallery:end -->

## Visual evidence

On ivory pages, a bold sans lead flows into serif prose. Small oat tabs keep navigation subordinate to reading.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md?plain=1#L466) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md?plain=1#L524)

## Proposed interaction

Let reviewers jump from a finding to its evidence in the same reading column. Return to the cited sentence.

## Trade-off

A tile per finding would separate qualifications from claims.

## Acceptance case

Follow the third citation and return by keyboard. The third claim remains in view.
