# Lovable · Turn a brief into a prototype

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md?plain=1#L173) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md?plain=1#L78)

**给参与者的任务**　想借一个园艺示例了解生成结果，但最后仍做自己的项目。怎样确认样例没有混进原方案？

## 需求转原型 · User decision

A first-time builder needs an example of a good brief without sacrificing a half-written idea.

**体验目标**　暖色画布先收集简短想法，生成前确认提纲，试用样例后可找回自己的输入。

## Journey · 操作路径

**试走路径**　试用园艺样例并查看提纲，回到自己的需求，核对提纲随之恢复。

`Try a sample` → `Review outline` → `Return to editing` → `Back to my brief` → `Review outline`

After **Review outline** look for `Planting dates` · After **Review outline** look for `Reading list`.

## Transfer and evaluation · 迁移与验证

Ask a first-time builder to inspect the gardening reminder, remove the meeting page from their own plan and recover a failed preview. Check the final pages and the original wording. Reconsider the separate example view if readers lose their place or think a sample can be submitted. 请参与者查看园艺提醒、取消自身项目的会议页并恢复生成失败的预览。核对最终页面和原文。如果用户迷失编辑位置或以为示例可直接提交，应重新评估示例视图。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Treat a sample in the warm prompt area as a reversible preview. Ask before replacing an outline that the author has already edited. See [editor and sample states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/lovable/DESIGN.md).

示例可撤回，覆盖手改提纲前先确认。

## Design preservation · 视觉保护

A warm parchment ground softens the entry into an unfamiliar creation tool.

Start with a short brief and optional examples. Let a person inspect a proposed outline before generating screens.

**Trade-off** — A mandatory configuration wizard demands decisions before the idea is clear.

## Separate examples from drafts

Let the author inspect the plan in a quiet reading view before generating. Keep the sample separate from the editable personal brief.

Keep personal input and the sample outline in distinct buffers. Never submit a sample from a preview click. On generation failure return to the same editable brief with its outline.

**交互取舍**　生成前单独检查提纲，示例和自己的方案使用不同清单，关闭后继续编辑原草稿。

## From a sample to a personal project · 从样例到个人项目

1. Keep both versions on the same local reading-club exercise. Preserve the personal brief, including line breaks, text selection and scroll position, when opening the garden sample. The sample has no create action. If a future version offers to replace an edited plan, show the proposed changes and ask for confirmation first.
2. In the enhanced sample, select **Audience**, **Actions** or **Timing**. Highlight just that phrase and relate it to the book club. Keep the personal text under its own heading. The garden outline is read-only. Escape closes the outline first, then the sample.
3. Reject a blank personal brief at the editor. In the base edition, create all three pages directly. In the enhanced edition, review the personal plan first. Keep Reading list required. Update the count as Notes or Next meeting is included or excluded. Return to editing without losing those choices.
4. **Simulate next build failure** affects one personal build and can be cancelled. On failure focus the unchanged editor. Allow edits, review the same page choices and retry. Keep excluded pages out of the preview. Preserve local field edits when moving between pages or reopening them during the exercise.
5. The prototype uses a fixed book-club page set and shows the author's brief verbatim. The exercise runs without a model or publication step. Reloading clears drafts. Test actual project creation, persistence and retry behavior separately before adopting this flow.

### 中文操作规则

1. 两版使用相同的本地读书会练习。打开园艺示例时保存原文、换行、选区和输入框滚动位置。示例没有生成入口。后续如允许替换已编辑提纲，应先展示改动并征求确认。
2. 增强版可按受众、操作或时间查看示例，突出对应短语并提示如何应用到读书会。个人原文保留独立标题，园艺提纲只读。按 Esc 先关提纲，再退出样例。
3. 空白需求在编辑区提示修改。基础版直接生成三个页面。增强版先核对个人提纲，阅读清单必选，笔记和下次会议可选，数量随之更新。返回编辑后保留选择。
4. 可模拟下一次生成失败，也可在生成前取消。失败时焦点回到原输入框。允许修改文案、核对已选页面并重试。预览不包含已取消的页面。切换和重新打开页面时，保留本次练习中的字段修改。
5. 本地原型使用固定的读书会页面，原样显示个人需求。演示不调用模型、不发布项目，刷新后草稿清除。实际接入时另行验证项目创建、持久化和重试。

[Studio implementation · 页面实现](../../../examples/gallery/lovable.js) · [Browser checks · 浏览器验证](../../../tests/lovable.mjs)

## Acceptance

Try a sample, return to the original brief and confirm personal edits were preserved.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#lovable`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Try a sample** and check for **Sample outline**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review outline**. Look for **1 · Reading list**.
3. Use **Return to editing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-lovable) · [Profile](../../../profiles/developer-tools/lovable.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
