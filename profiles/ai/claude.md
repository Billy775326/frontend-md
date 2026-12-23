# Claude · Revise a long draft

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md)

**长文协作修改** — 暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Repeated decisions interrupt reading · 段段都要处理操作

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Claude · Repeated decisions interrupt reading](../../docs/gallery/claude-before.png) | ![Claude · Accept revision](../../docs/gallery/claude-ui.png) | ![Claude · Revision accepted](../../docs/gallery/claude-ux.png) |

**Try · 试一试**　`Accept revision` → `Revision accepted`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-claude)

<!-- gallery:end -->

## Visual evidence

Cream and serif headings favor reading. Coral stands out against the darker embedded examples.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L396) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/claude/DESIGN.md?plain=1#L455)

## Proposed interaction

Keep prose in a single column and reveal a before-and-after view for a selected passage. Reserve coral for accepting the revision.

## Trade-off

An accept button on every paragraph distracts from the argument.

## Acceptance case

Reject the second suggestion and verify the first accepted change survives and the cursor returns to the passage.
