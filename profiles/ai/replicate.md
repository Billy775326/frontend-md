# Replicate · Reproduce an inference result

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md)

**推理结果复现** — 代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/replicate/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-replicate) · [Run locally · 离线试用](../../examples/gallery/README.md)

A designer tweaking a seed wants to send a colleague the parameters that produced the saved image.

**Same action · 同一步操作**　`Change seed to 92` → `Unsaved seed 92`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Replicate · DESIGN.md](../../docs/gallery/replicate-design.png)](../../docs/gallery/replicate-design.png) | [![Replicate · DESIGN.md + UX.md](../../docs/gallery/replicate-design-ux.png)](../../docs/gallery/replicate-design-ux.png) |

Keep the saved run immutable. Compare pending parameters against the snapshot and flag exactly what a new run would change. 把已生成图片的参数锁定为快照，调整种子后可逐项比较，恢复后差异归零。

### Try it · 试一试

**给参与者的任务**　你改了下次实验的种子，但同事想重现已经保存的那幅山景。该把哪套参数发给他？

**试走路径**　改变种子，对比快照与草稿，再还原并确认没有差异。

`Change seed to 92` → `Diff parameters` → `Revert to 41`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Diff parameters` → `No changes`　·　Undo / 返回　`Close diff`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L149) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L184) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L285) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L164)

</details>

<!-- gallery:end -->

## Visual evidence

Warm paper, monospaced code wells and square example images make parameters and outputs easy to pair.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L459)

## Proposed interaction

Bind each preview to a frozen input snapshot. Offer a copyable invocation for that snapshot and mark subsequent edits as pending.

## Trade-off

A live code block bound only to current controls can misrepresent an earlier result.

## Acceptance case

Change the seed after generation. Copying the previous run still yields its original seed and version.
