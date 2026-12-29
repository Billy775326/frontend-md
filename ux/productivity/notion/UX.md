# Notion · Organize a shared outline

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md?plain=1#L557) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md?plain=1#L604)

**给参与者的任务**　将发布计划放到规划之下，再移回来。哪两项内容应该始终跟着发布计划？

## 共享文档大纲整理 · User decision

A document owner nesting a launch plan needs to move its children as one subtree.

**体验目标**　文档块聚焦后显示操作，移动时预览层级，撤销保留整棵子树。

## Journey · 操作路径

**试走路径**　先预览层级，缩进发布计划，再撤销，核对子项顺序。

`Preview hierarchy` → `Indent launch` → `Undo indent`

After **Indent launch** look for `Applied`.

## Transfer and evaluation · 迁移与验证

Ask a handbook editor to update a rollout date after moving Launch, then undo just the indent. Check for missing notes, reordered children and lost edits. For a file tree with multiple potential parents, test a destination picker with the descendants excluded.

请手册编辑者在移动发布计划后修改日期，再只撤销缩进。检查子块缺失、顺序变化与内容丢失。若文件树有多个候选父级，另测排除子孙节点的目标选择器。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Show the destination parent beside a moving block. For a nested document, prevent choosing one of its descendants as the new parent. See [outline states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/notion/DESIGN.md).

移动时预览目标父级，禁止把块移入自己的子树。

## Design preservation · 视觉保护

Illustrative note motifs and an assertive navy opening establish a hierarchy of blocks.

Keep editing actions local to the focused block. Show indentation and a destination preview for moves.

**Trade-off** — An always-visible toolbar on every block breaks reading continuity.

## Protect descendants

Preview the entire subtree before changing indentation. Show the resulting path and keep both child blocks in their original order on undo.

Prevent nesting a block inside itself or its descendants. Keep focus on the moved block and make its new depth audible. Limit visual indentation on narrow screens.

**交互取舍**　缩进前预览整棵子树，改变层级时保留两个子块，撤销后回原位置。

## Change the parent without rolling back edits · 仅改变父级

1. Keep Launch and its two child notes together. In this example the only destinations are the handbook root and Planning. The UX preview shows the ordered checklist and current completion states without changing the document.
2. Indenting expands Planning and focuses Launch. Announce the new level and keep Launch’s own disclosure state. Undo restores the original sibling position without rolling back any text or checks.
3. Lock Planning to prevent either hierarchy change. Keep content editable, explain the lock, and check it for shortcuts too. Unlocking preserves the proposed hierarchy and does not commit it.
4. On Launch controls use Ctrl or Command with the right bracket to indent and the left bracket to undo. Leave text editing shortcuts alone. Escape outside the editors closes an open preview and restores its trigger.

### 中文操作规则

1. 发布计划与两个子块作为整体。示例仅允许根目录和规划作为父级。体验版预览列出子块顺序及完成状态，不改动文档。
2. 缩进后展开规划并聚焦发布计划。播报新层级，保留发布计划自身的折叠状态。撤销只恢复原同级位置，保留文字与勾选。
3. 锁定规划后阻止两个方向的层级变化。保留内容编辑与锁定原因，快捷键也检查锁定状态。解锁后保留预览，不自动应用。
4. 在发布计划的控件上，用 Ctrl 或 Command 加右方括号缩进、加左方括号撤销。保留文本编辑快捷键。在编辑框外按 Escape 关闭预览并归还焦点。

[Example · 示例实现](../../../examples/gallery/notion.js) · [Browser checks · 浏览器验证](../../../tests/notion.mjs)

## Acceptance

Indent a heading with children and undo. The subtree returns to its original position.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#notion`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Indent launch** and check for **Nested under planning**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview hierarchy**. Look for **Planning / Launch**.
3. Use **Close hierarchy** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-notion) · [Profile](../../../profiles/productivity/notion.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
