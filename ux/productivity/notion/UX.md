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

In a file tree preserve descendants and their relative paths. Ask which items moved and which stayed at root.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Show the destination parent beside a moving block. For a nested document, prevent choosing one of its descendants as the new parent.

移动时预览目标父级，禁止把块移入自己的子树。

## Design preservation · 视觉保护

Illustrative note motifs and an assertive navy opening establish a hierarchy of blocks.

Keep editing actions local to the focused block. Show indentation and a destination preview for moves.

**Trade-off** — An always-visible toolbar on every block breaks reading continuity.

## Protect descendants

Preview the entire subtree before changing indentation. Show the resulting path and keep both child blocks in their original order on undo.

Prevent nesting a block inside itself or its descendants. Keep focus on the moved block and make its new depth audible. Limit visual indentation on narrow screens.

**交互取舍**　缩进前预览整棵子树，改变层级时保留两个子块，撤销后回原位置。

## Acceptance

Indent a heading with children and undo. The subtree returns to its original position.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#notion`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Indent launch** and check for **Nested under planning**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview hierarchy**. Look for **Planning / Launch**.
3. Use **Close hierarchy** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-notion) · [Profile](../../../profiles/productivity/notion.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
