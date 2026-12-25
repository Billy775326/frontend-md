# Dribbble · Shortlist design work

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dribbble/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dribbble/DESIGN.md?plain=1#L552) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dribbble/DESIGN.md?plain=1#L615)

**给参与者的任务**　再收藏一件作品，看看作者的其他设计，回来后只撤销刚才那次收藏。

## 设计作品初选 · User decision

A curator building a shortlist wants to check the author without losing a second saved design.

**体验目标**　白底画廊保留收藏入口，查看作者后回到原作品与选择。

## Journey · 操作路径

**试走路径**　收藏 Orbit，查看 Arun 的作品集，再返回并取消这次收藏。

`Save Orbit` → `View Arun` → `Back to results` → `Remove Orbit`

After **View Arun** look for `2 saved`.

## Transfer and evaluation · 迁移与验证

Transfer to mood boards with persistent selection. Ask which items were saved before visiting the author.

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Keep save on the white shot tile when opening a creator profile. Switching collections should return to the shot only if it still belongs there.

按作品回到画廊，换收藏夹后先核对归属。

## Design preservation · 视觉保护

A white gallery keeps art prominent. Pink directs attention to search and dark pills carry actions.

Put a save toggle beside each work and reveal creator details on inspection. Preserve gallery position.

**Trade-off** — Persistent contact forms per tile shrink the work being judged.

## Restore the gallery location

Let the artist credit open from the work without losing the shortlist. Keep the saved count in view during the detour.

Remember the artwork identifier and search phrase when opening a creator profile. On return restore focus by ID after images load. Revert only the affected save if syncing fails.

**交互取舍**　从作品署名进入作者视图，返回时保留搜索和收藏数量。

## Acceptance

Save two works with a keyboard, inspect one and return to its position with both marked.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#dribbble`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Save Orbit** and check for **2 saved**.
2. Reset, select **DESIGN.md + UX.md**, then choose **View Arun**. Look for **Arun · Identity portfolio**.
3. Use **Back to results** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-dribbble) · [Profile](../../../profiles/creative/dribbble.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
