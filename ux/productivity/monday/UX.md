# monday.com · Update work status inline

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L455) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L530)

**给参与者的任务**　把预览任务标成就绪，但这次保存没成功。谁需要重试，文案任务有变化吗？

## 工作状态快速更新 · User decision

A project lead needs to distinguish a locally chosen status from a confirmed update.

**体验目标**　多色状态格直接切换并显示文字，保存失败只还原对应行。

## Journey · 操作路径

**试走路径**　标记就绪，模拟保存失败，重回编辑，检查另一行状态未变化。

`Mark ready` → `Simulate save failure` → `Retry editing`

After **Simulate save failure** look for `Save failed` · After **Retry editing** look for `Ready`.

## Transfer and evaluation · 迁移与验证

Ask a release lead to save Copy, then reject a change to Preview. Check which task they retry and whether they can identify the saved total. If changing status triggers external work, add a consequence review before saving.

请发布负责人先保存文案任务，再让预览任务更新失败。记录重试目标和对已存数量的判断。若状态变更触发外部任务，保存前需复核后果。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Keep the status picker on the colored cell. A transition that triggers external work needs a consequence preview before saving the row. See [status picker states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/monday/DESIGN.md).

状态就地编辑，会触发外部任务时先预览后果。

## Design preservation · 视觉保护

Multiple status colors coexist with a distinct indigo action accent.

Put a labeled status picker directly in the status cell. Announce the result and restore the old value on rejection.

**Trade-off** — A full editor for each routine change slows sequential updates.

## Scope write failures

Rehearse a failed status save only on Preview. Restore that cell and keep the other owner and status untouched, then allow retry.

Announce saving on the affected cell. On failure restore its previous value, keep retry attached to that row and leave other rows editable. Communicate status with words as well as color.

**交互取舍**　模拟单行保存失败，恢复原状态并保留重试，另一行无需回滚。

## Save one row at a time · 按行保存

1. Open the colored cell at its current choice. Use Up, Down, Home or End to move focus. Choosing a value returns to the trigger. Escape, Close options or clicking outside dismisses the panel without choosing.
2. Keep each proposed value separate from the saved status. Mark ready stages Preview. A save restricts only the affected row. Compute release progress from saved values, including while a change is pending.
3. In the UX edition simulate a rejection on Preview. Restore the saved color and retain the rejected choice for Retry editing. Retrying restores a draft. Only Save Preview commits it. Without a pending change, the simulation leaves the saved record intact.
4. A save finishing while the other picker is open preserves its focused option. Discard removes the draft. Undo restores only that task’s previous saved status. The exercise sends no notifications.

### 中文操作规则

1. 展开彩色状态格时聚焦当前项。上下方向键及 Home、End 移动焦点。选值后返回原按钮。Escape、关闭选项或点击外部均可关闭，不改变选值。
2. 每行分别保存候选值和已存值。快捷标记就绪只修改预览草稿。保存期间只限制对应行，发布进度始终按已存值统计。
3. 体验版可模拟预览行保存失败。恢复已存颜色并保留失败选择。重试编辑只恢复草稿，仍需保存才生效。无候选值时模拟失败不改已存记录。
4. 另一行菜单展开时，保存完成保留该菜单的选项焦点。放弃只清除草稿，撤销只恢复当前任务的上次已存状态。演练不发送通知。

[Example · 示例实现](../../../examples/gallery/monday.js) · [Browser checks · 浏览器验证](../../../tests/monday.mjs)

## Acceptance

Change two rows and reject the second. Only its previous status returns.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#monday`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Mark ready** and check for **Preview · Ready**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Simulate save failure**. Look for **Preview unchanged**.
3. Use **Retry editing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-monday) · [Profile](../../../profiles/productivity/monday.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
