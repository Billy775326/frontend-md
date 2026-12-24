# Netlify · Review a site preview

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md)

**站点预览验收** — 白色预览区固定构建版本，出现新构建也不替换正在验收的页面。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/netlify/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-netlify) · [Run locally · 离线试用](../../examples/gallery/README.md)

A reviewer writing feedback must keep the preview attached to the build originally inspected.

**Same action · 同一步操作**　`Finish newer build` → `Build 42 ready`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Netlify · DESIGN.md](../../docs/gallery/netlify-design.png)](../../docs/gallery/netlify-design.png) | [![Netlify · DESIGN.md + UX.md](../../docs/gallery/netlify-design-ux.png)](../../docs/gallery/netlify-design-ux.png) |

Record review notes against build 41. A newer build may announce readiness but must never inherit a draft for the older preview. 验收意见绑定固定的构建 41，新构建就绪时不迁移草稿。

### Try it · 试一试

**给参与者的任务**　正在给预览提意见时新构建完成了。你刚写的批注会交给哪一版？

**试走路径**　先在 41 上写批注，再让 42 完成，确认原预览和批注归属后重放。

`Annotate build 41` → `Finish newer build` → `Replay build`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Annotate build 41` → `Review for #41`　·　Undo / 返回　`Hide review note`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L413) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L120) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L148) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L90)

</details>

<!-- gallery:end -->

## Visual evidence

Large rounded white stages frame content, with cyan reserved for the strongest action.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L556)

## Proposed interaction

Show a preview and its build status together. Open the selected preview in a separate tab with its version visible.

## Trade-off

A global latest link can replace the build under review.

## Acceptance case

Finish a newer build while reviewing an older one. The active preview remains pinned.
