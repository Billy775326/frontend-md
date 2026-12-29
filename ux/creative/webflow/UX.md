# Webflow · Check a site before publishing

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/webflow/DESIGN.md?plain=1#L467)

**给参与者的任务**　正在写图片说明时先解决标题问题。回来说明还剩哪些发布障碍，图注是否还在。

## 站点发布检查 · User decision

A publisher needs to fix the title while keeping separate caption and footer problems visible.

**体验目标**　深色边栏列出阻塞项，点击定位白色预览中的元素，修复后保留其他问题。

## Journey · 操作路径

**试走路径**　先定位图注问题，修复标题，确认仍有两个阻塞项，再关掉图注编辑。

`Inspect image 01` → `Fix missing title` → `Close image field`

After **Fix missing title** look for `2 blockers left`.

## Transfer and evaluation · 迁移与验证

Ask a publisher to pause a caption edit, fix the title and resume the caption on a phone. Check whether they can name the two remaining issues and distinguish the last local copy from a later edit after a retry. 请发布者在手机上暂时离开图注编辑，修复标题后继续填写。观察能否说出余下两项，并在重试后区分上次本地副本和后续编辑。

## Control choice and limits · 控件与适用边界

[Workspace navigation · 工作区导航](../../../patterns/navigation/sidebar.md)　Keep the blocker list beside the white preview while navigating multiple faults. A single field error belongs at its input. Return to the next unresolved element after a fix. See [checklist, canvas and local preview states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/webflow/DESIGN.md).

多处发布阻塞可用边栏逐项定位，单个字段错误留在原位。

## Design preservation · 视觉保护

Dark framing contrasts with a white working area and a restrained spectral accent.

Keep the preview white and group outstanding issues in the surrounding frame. Link each issue to its exact element.

**Trade-off** — One unexplained disabled publish button hides the next useful action.

## Locate each blocker

Let the caption blocker open its exact field in context. Retain the caption draft when fixing the independent title issue.

Bind each validation result to its element. After correction, recheck only affected rules and move focus to the next blocker. Preserve other draft changes if publication fails.

**交互取舍**　从缺失说明定位到图片文本框，修复页面标题时不丢还未提交的说明。

## Preflight one page · 检查单页

1. Keep 01 tied to the courtyard image, 02 to page metadata and 03 to the footer destination. Fixing or undoing the title affects only 02. Recompute the remaining count and move to the next unresolved target.
2. In the UX edition, inspect 01 beside the image. Resume caption focuses the input. Escape or closing the field preserves the draft. Discard restores the saved caption. Reject blank submissions at the field. A changed draft blocks publishing until saved or discarded.
3. Inspect the broken #tickets link, choose the existing #visit section and test the resulting link. Keep the gallery route intact. Escape from the destination returns to the link. Undoing the repair reopens 03.
4. Enable local publishing only with no unresolved issues. Fail next attempt applies once and can be canceled. On failure preserve the draft, checks and previous successful copy. Retry explicitly. A later successful submission replaces the local copy.
5. Open the copy to review the committed title, caption and visit details. Close the dialog with its button or Escape and return focus to the opener. This exercise keeps a snapshot in page memory and makes no deployment request.

### 中文操作规则

1. 01 始终对应庭院图，02 对应页面标题元数据，03 对应页脚目标。修复或撤销标题只改变 02。重新计算剩余数量，定位下一处未解决的问题。
2. 在体验版从 01 进入图片旁的编辑区，继续编辑可直接聚焦输入框。按 Escape 或关闭字段保留草稿，放弃则恢复已保存图注。空白提交在字段旁报错。修改后的草稿在保存或放弃前阻止发布。
3. 检查失效的 #tickets 链接，改指向现有的 #visit 区域并实际点击。画廊路由保持不变。在目标处按 Escape 回到链接。撤销修复后 03 再次出现。
4. 仅在没有未解决问题时启用本地发布。下一次失败的测试开关只生效一次，可取消。失败后保留草稿、检查结果与上一次成功的副本。明确重试，下一次成功后才替换副本。
5. 打开副本核对生效的标题、图注与到访信息。按钮或 Escape 关闭弹窗并将焦点送回入口。示例只在当前页面内存保存快照，不发出部署请求。

[Example · 示例实现](../../../examples/gallery/webflow.js) · [Browser checks · 浏览器验证](../../../tests/webflow.mjs)

## Acceptance

Fix the second of three problems and verify the panel retains the other two and current page.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#webflow`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Fix missing title** and check for **2 blockers left**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Inspect image 01**. Look for **Caption for image 01**.
3. Use **Close image field** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-webflow) · [Profile](../../../profiles/creative/webflow.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
