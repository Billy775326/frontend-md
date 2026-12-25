# Anthropic · Review a research brief

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md)

**研究简报审阅** — 象牙色长文靠粗体引句定位结论，引用跳转后回到原句，避免卡片切断论证。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/anthropic/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-anthropic) · [Run locally · 离线试用](../../examples/gallery/README.md)

Read the third finding, check who was studied and return to the same sentence. Open the second citation to try a failed lookup.

**Same action · 同一步操作**　`Evidence [3]` → `Appendix C`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Anthropic · DESIGN.md](../../docs/gallery/anthropic-design.png)](../../docs/gallery/anthropic-design.png) | [![Anthropic · DESIGN.md + UX.md](../../docs/gallery/anthropic-design-ux.png)](../../docs/gallery/anthropic-design-ux.png) |

Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them. 在引句旁就能核对样本范围，展开附录时仍看得见论点。

### Try it · 试一试

**给参与者的任务**　你准备在简报里写“手机读者也能轻松回到原文”。这句话有证据吗？请指出依据，再接着读刚才的段落。

**试走路径**　先问“这项观察适用于手机吗”，再查看第三条引证、回答问题并返回原句。打开第二条引证，重试后核对来源仍是 B。

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check phone evidence` → `No phone sessions`　·　Undo / 返回　`Show desktop result`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L13) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/journeys/anthropic.js#L1)

</details>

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
