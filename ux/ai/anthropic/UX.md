# Anthropic · Review a research brief

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md?plain=1#L466) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/anthropic/DESIGN.md?plain=1#L524)

**给参与者的任务**　你准备在简报里写“手机读者也能轻松回到原文”。这句话有证据吗？请指出依据，再接着读刚才的段落。

**研究简报审阅**　象牙色长文靠粗体引句定位结论，引用跳转后回到原句，避免卡片切断论证。

## Reader and purpose · 读者与目的

A policy analyst opens a link to a finding while drafting a brief. They need to decide whether it applies to phone readers, record a defensible qualification and resume the argument. We assume losing the sentence costs more effort than scanning a short inline note. A long methods appendix could reverse that trade-off.

**体验目标**　让读者分清研究观察与适用范围，查证后接着读。示例中的 12 次桌面阅读均为虚构数据，无法据此推断手机上的表现。

## From a question to a qualified claim

| Moment | Reader's decision | Information and response |
| --- | --- | --- |
| Arrive | Is this the right report? | The title, summary and study number precede interpretation. Preserve a source ID for each finding. |
| Scan | Which result needs support? | Three numbered findings share a column. Each citation names its number. The closing paragraph distinguishes reading position from understanding. |
| Check | Does the evidence support a mobile claim? | Open Evidence [3]. Both versions use the same evidence. The base puts it after the article. The UX abstract states the desktop sample and phone exclusion up front. Its citation opens under Finding 03, with the selected audience already applied. |
| Resume | Where was I? | Return to finding 03 or press Escape. Close only the active citation. Restore the exact entry point, either the summary or the numbered finding. |

**Recovery and trust**　Evidence [2] simulates a failed first lookup. The claim remains readable. Retry resolves the same source. Do not fill a missing source with a nearby one. With live documents, tie the note to the report revision and invalidate it on change.

**试走路径**　先问“这项观察适用于手机吗”，再查看第三条引证、回答问题并返回原句。打开第二条引证，重试后核对来源仍是 B。

## Reading without losing the line · 保持阅读位置

Lead with the observation and the missing population. The abstract states both before a reader opens any appendix. Checking phone coverage switches the question and the proposed wording together. Put the two actions on their own line. Reserve space for the longer answer and keep the illustration beside the title on small screens. Align citations with their section titles so wrapping body text cannot move the links to an orphan line.

**实测修正**　原版在 390 像素宽度下切换按钮文字会改变署名行的高度。新版将署名、摘要、操作分行。切换研究对象后，三个段落的纵向位置应保持不变。点击摘要的引用入口直达第三条引证，从这里返回时焦点应回到摘要。通过正文进入时则返回原脚注。

## Drafting a citation · 引用到简报

Keep the finding, the study population and the wording saved to the brief distinct. In Appendix C, let an editor try **Desktop** and **Phone** against the same study. The desktop tally encodes twelve sessions, eight unaided returns. For phones, remove the tally entirely. An empty sample has no return rate. Offer a sentence that states the limit and keep its appendix reference in the downloaded text.

**复核与落笔**　切换读者群体只改变待引用的句子。选中 **Add to brief** 后才写入笔记。再次切换时，已保存的引文保留到主动替换或移除。关闭附录后，行内笔记留在第三条论点下，方便对照原句。替换或移除后都能撤销上一次操作。刷新会清除笔记，需要保留时下载文本。

**Browser check · 浏览器实测**　The endnote in the base version follows the closing paragraph. In the UX version, the note opens under the cited sentence. Choosing Phone replaces the desktop tally with “No phone sessions”. Returning restores focus to Evidence [3]. In both versions the downloaded phone note names Appendix C and leaves phone performance unknown.

## Transfer and evaluation · 迁移与验证

A compliance manual can keep this reading pattern and substitute effective dates and clauses. For two long standards that need parallel reading, test a separate comparison view. The journal rhythm, mixed type lead and quiet links should survive either choice.

Give participants the mobile question without naming the link. Record the answer, whether they identify the desktop restriction, and which sentence receives focus after returning. An incorrect confident generalization is a failure even when navigation succeeds.

## Control choice and limits · 控件与适用边界

[Reading in context · 连续阅读](../../../patterns/layout/reading.md)　Open a short source under its numbered sentence in the ivory column. For a methods appendix spanning several pages, offer a separate reading route with a return link to that finding. See [research brief states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/anthropic/DESIGN.md).

短引证随句展开。长附录单独阅读，返回时定位原论点。

Run `npm run anthropic:check` at the repository root to export both editions into `dist/` and test the saved citation offline.

在仓库根目录运行 `npm run anthropic:check`，可将两版页面导出到 `dist/` 并离线验证保存的引文。

## Design preservation · 视觉保护

On ivory pages, a bold sans lead flows into serif prose. Small oat tabs keep navigation subordinate to reading.

Let reviewers jump from a finding to its evidence in the same reading column. Return to the cited sentence.

**Trade-off** — A tile per finding would separate qualifications from claims.

## Return to the exact citation

Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them.

Reconnect a footnote by finding ID after text reflows. If the appendix is unavailable, leave the claim readable and retry the citation in place. On a phone, expand beneath the clause and restore the link on collapse.

**交互取舍**　在引句旁就能核对样本范围，展开附录时仍看得见论点。

## Access and trust · 可访问性与信任

Ask a screen reader user to identify which sentence owns Appendix C. On return, announce the citation number and restore focus even if the paragraph has wrapped.

## Reference and proposed test · 参考依据与验证提案

[Claude citations](https://platform.claude.com/docs/en/build-with-claude/citations)　Citations provide source references. The reading position is a local decision. Cite one passage twice, open it from the second sentence and verify the return point after increasing the text size.

同段材料引用两次，从第二处进入，放大文字后仍应回到第二处。

## Acceptance

Follow the third citation and return by keyboard. The third claim remains in view.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#anthropic`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Evidence [3]** and check for **Appendix C**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check phone evidence**. Look for **No phone sessions**. Use **Show desktop result** to switch back without shifting the findings.
3. From the phone summary, choose **Cite limitation**. Confirm Phone is selected in Appendix C. Add the note, switch to Desktop, replace the note and undo the replacement. Download the restored phone text and check its citation.
4. Press Escape to return to the summary. Reopen Evidence [3] in the article and check that Escape now returns to that link.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-anthropic) · [Profile](../../../profiles/ai/anthropic.md) · [All UX specs](../../README.md#ai)

[Browser checks](../../../tests/journeys.mjs) · [Offline checks](../../../tests/anthropic.mjs) · [How to evaluate](../../../FRONTEND.md) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
