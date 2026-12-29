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

Open a creator from their second shot, narrow the gallery to one column and go back. Ask which work held focus and which remained saved. If the first work by that artist receives focus, check the artwork identifier. 从同一作者的第二件作品进入作品集，缩窄到单列再返回。请参与者指出焦点和收藏分别在哪件作品上。若误回同一作者的首件作品，检查作品标识。

## Control choice and limits · 控件与适用边界

[Return to an item · 原位返回](../../../patterns/navigation/return.md)　Keep save on the white shot tile when opening a creator profile. Switching collections should return to the shot only if it still belongs there. See [shot and portfolio states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/dribbble/DESIGN.md).

按作品回到画廊，换收藏夹后先核对归属。

## Design preservation · 视觉保护

A white gallery keeps art prominent. Pink directs attention to search and dark pills carry actions.

Put a save toggle beside each work and reveal creator details on inspection. Preserve gallery position.

**Trade-off** — Persistent contact forms per tile shrink the work being judged.

## Restore the gallery location

Let the artist credit open from the work without losing the shortlist. Keep the saved count in view during the detour.

Remember the artwork identifier and search phrase when opening a creator profile. On return restore focus by ID after images load. Revert only the affected save if syncing fails.

**交互取舍**　从作品署名进入作者视图，返回时保留搜索和收藏数量。

## Return to the invoking shot · 返回原作品

1. Keep the submitted search and saved-only filter separate from the typed query. Count saves across the full collection. Clear filters restores all work and focuses search.
2. In the UX edition open the artist from a specific shot. Remember its ID and focus Back to results. The creator view includes both works and shares the same saves.
3. On Back or Escape, reapply the filters before focusing the original credit. If the shot left the results, explain why and focus the nearest remaining shot by collection order. If none remain, focus search.
4. On sync failure keep the original save state and count. Show the failure at the affected work and allow retry without changing other saves. Reset restores Sierra as the only saved piece.

### 中文操作规则

1. 分开保存已提交的搜索条件、仅看收藏筛选和输入框草稿。计数覆盖整个收藏夹。清空筛选后展示全部作品并聚焦搜索框。
2. 体验版从具体作品进入作者页。记住作品编号，焦点移至返回按钮。作品集展示该作者的两件作品，收藏与原列表共享。
3. 点返回或按 Escape 时先重建筛选结果，再聚焦原作品署名。若作品已离开结果，解释原因并按作品顺序聚焦最近的结果。无结果时聚焦搜索框。
4. 同步失败时保留原收藏状态和总数。在受影响的作品旁说明失败，允许单独重试。重置后仅保留 Sierra。

[Example · 示例实现](../../../examples/gallery/dribbble.js) · [Browser checks · 浏览器验证](../../../tests/dribbble.mjs)

## Acceptance

Save two works with a keyboard, inspect one and return to its position with both marked.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#dribbble`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Save Orbit** and check for **2 saved**.
2. Reset, select **DESIGN.md + UX.md**, then choose **View Arun**. Look for **Arun · Identity portfolio**.
3. Use **Back to results** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-dribbble) · [Profile](../../../profiles/creative/dribbble.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
