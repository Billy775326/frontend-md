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

For production boards confirm each update by row ID. Ask which owner needs to retry and check unrelated rows.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Keep the status picker on the colored cell. A transition that triggers external work needs a consequence preview before saving the row.

状态就地编辑，会触发外部任务时先预览后果。

## Design preservation · 视觉保护

Multiple status colors coexist with a distinct indigo action accent.

Put a labeled status picker directly in the status cell. Announce the result and restore the old value on rejection.

**Trade-off** — A full editor for each routine change slows sequential updates.

## Scope write failures

Rehearse a failed status save only on Preview. Restore that cell and keep the other owner and status untouched, then allow retry.

Announce saving on the affected cell. On failure restore its previous value, keep retry attached to that row and leave other rows editable. Communicate status with words as well as color.

**交互取舍**　模拟单行保存失败，恢复原状态并保留重试，另一行无需回滚。

## Acceptance

Change two rows and reject the second. Only its previous status returns.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#monday`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Mark ready** and check for **Preview · Ready**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Simulate save failure**. Look for **Preview unchanged**.
3. Use **Retry editing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-monday) · [Profile](../../../profiles/productivity/monday.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
