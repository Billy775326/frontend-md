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

For accessibility review keep issue identifiers stable when the list shrinks. Ask which two checks still block publishing.

## Control choice and limits · 控件与适用边界

[Workspace navigation · 工作区导航](../../../patterns/navigation/sidebar.md)　Keep the blocker list beside the white preview while navigating multiple faults. A single field error belongs at its input. Return to the next unresolved element after a fix.

多处发布阻塞可用边栏逐项定位，单个字段错误留在原位。

## Design preservation · 视觉保护

Dark framing contrasts with a white working area and a restrained spectral accent.

Keep the preview white and group outstanding issues in the surrounding frame. Link each issue to its exact element.

**Trade-off** — One unexplained disabled publish button hides the next useful action.

## Locate each blocker

Let the caption blocker open its exact field in context. Retain the caption draft when fixing the independent title issue.

Bind each validation result to its element. After correction, recheck only affected rules and move focus to the next blocker. Preserve other draft changes if publication fails.

**交互取舍**　从缺失说明定位到图片文本框，修复页面标题时不丢还未提交的说明。

## Acceptance

Fix the second of three problems and verify the panel retains the other two and current page.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#webflow`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Fix missing title** and check for **2 blockers left**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Inspect image 01**. Look for **Caption for image 01**.
3. Use **Close image field** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-webflow) · [Profile](../../../profiles/creative/webflow.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
