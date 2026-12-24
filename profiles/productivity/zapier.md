# Zapier · Test an automation step

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md)

**自动化步骤验证** — 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/zapier/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-zapier) · [Run locally · 离线试用](../../examples/gallery/README.md)

An automation owner changes an input field and needs to know which downstream checks are stale.

**Same action · 同一步操作**　`Change source field` → `Retest required`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Zapier · DESIGN.md](../../docs/gallery/zapier-design.png)](../../docs/gallery/zapier-design.png) | [![Zapier · DESIGN.md + UX.md](../../docs/gallery/zapier-design-ux.png)](../../docs/gallery/zapier-design-ux.png) |

Follow the source field through the mapping before notifying. Mark stale downstream steps and suspend notification until the new mapping passes. 沿来源字段查看受影响步骤，改字段后旧测试失效，通知等待重测。

### Try it · 试一试

**给参与者的任务**　表单改用工作邮箱后，哪些结果还能信任？在通知发出前需要重新测试哪一段？

**试走路径**　显示依赖，替换来源字段，找出暂停步骤，恢复测试过的映射。

`Trace dependencies` → `Change source field` → `Restore tested mapping`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Trace dependencies` → `Email → Map`　·　Undo / 返回　`Hide dependency path`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 10. Asynchronous work](../../UX.md#10-asynchronous-work)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L605) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L192) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L237) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L142)

</details>

<!-- gallery:end -->

## Visual evidence

Warm cream sections and coffee-colored text make a sequence easy to divide into readable steps.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L418)

## Proposed interaction

Show a sample input, mapping and test result in the selected step. Mark dependent previews stale after upstream edits.

## Trade-off

One run-all action makes side effects difficult to isolate.

## Acceptance case

Change an upstream field and verify affected steps require a fresh test before activation.
