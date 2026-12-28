# Perplexity · Check answer citations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md?plain=1#L574) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/perplexity/DESIGN.md?plain=1#L638)

**给参与者的任务**　叶子变黄的解释来自哪份材料？请把支持色素变化的依据与日照变化的依据分开。

## 回答引用核验 · User decision

A student writing about leaf color needs to distinguish the claim about light from the claim about pigments.

**体验目标**　细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。

## Journey · 操作路径

**试走路径**　打开第二条证据，再核对第一条，收起后回到色素引用。

`[2] Leaf pigments` → `[1] Daylight` → `Return to daylight` → `Return to citation`

After **[1] Daylight** look for `Source 01`.

## Transfer and evaluation · 迁移与验证

For a fact check bind each source to the exact clause. Ask the student to identify which source supports yellow pigments.

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Keep source numbers beside each assertion across line wraps. If sources disagree, expose both excerpts under the claim before collapsing them. See the [citation control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/perplexity/DESIGN.md).

引文跟随主张换行，来源冲突时并列呈现分歧。

## Design preservation · 视觉保护

Teal-black text, subtle translucent dividers and a quiet rail keep the answer in the foreground.

Tie each claim to a numbered source. Open evidence alongside the passage or in a returnable sheet on phones.

**Trade-off** — A bibliography alone forces readers to reconstruct which source supports a claim.

## Check support clause by clause

Attach each source to the exact clause it supports. Highlight that clause when evidence opens, and return focus to the citation when dismissed.

Number references in reading order. Keep source title and passage together. If the source cannot be retrieved, flag that citation and leave the answer accessible. Escape closes the active excerpt and returns focus to its number.

**交互取舍**　让两条主张各自带出处，展开后标记对应语句，关闭来源时焦点回到原引用。

## Evidence and notes · 证据与笔记

1. The reference edition groups three sources at the end. In the enhanced edition, attach each citation to its own sentence and expand the excerpt directly below it on both desktop and mobile. Keeping multiple excerpts open lets the reader compare a seasonal cue with a pigment explanation.
2. A return action closes only its own excerpt. Escape closes the most recently opened one and returns focus to that citation. Keep other excerpts, saved notes and the desktop navigation preference intact. Use the same toggle location for both directions. The phone layout always exposes the section links.
3. The third source models a missing original. Keep its claim readable and offer the saved copy. Saving is available only after a passage can be inspected. Carry the saved-copy label into the notebook and text export.
4. Save each source once, in reading order. A notebook entry jumps to the matching passage. Removing it leaves that passage open for review. Hide the download action when no entries remain. Reset or reload clears this local notebook.

1. 基础版在文末列出三条来源。体验版在桌面和手机上都将引用紧贴对应原句，原位展开材料，允许同时比较日照和色素两条证据。
2. 返回操作只收起对应摘录。Esc 关闭最近打开的一条，焦点回到原引用。保留其余摘录、笔记和桌面导航偏好。收起与展开使用同一位置，手机端始终显示章节入口。
3. 第三条模拟原文缺失，保留原句并提供已保存的副本。只有能够查看材料后才允许加入笔记。笔记和导出文件都保留副本标识。
4. 同一来源只保存一次，按正文顺序整理。笔记可跳回原句。移除笔记时保持原材料展开，最后一条移除后隐藏下载入口。重置或刷新清空本地笔记。

## Acceptance

Open the second source of a claim and close it. Focus returns to that exact citation.

Open Leaf pigments followed by Daylight. Press Escape and verify that only Leaf pigments remains open. Collapse the desktop navigation, resize through 768 px and return. Verify the same citation stays open. Save the field note from its copy, download the notebook and check the attribution with the [browser tests](../../../tests/perplexity.mjs).

先打开色素再打开日照，按 Esc 后仅保留色素证据。收起桌面导航，跨过 768 像素再返回，核对展开状态。读取田野记录副本并保存，下载笔记检查来源标识。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#perplexity`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **[2] Leaf pigments** and check for **Source 02**.
2. Reset, select **DESIGN.md + UX.md**, then choose **[1] Daylight**. Look for **Source 01**.
3. Use **Return to daylight** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-perplexity) · [Profile](../../../profiles/ai/perplexity.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
