# Zapier · Test an automation step

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L418)

**给参与者的任务**　表单改用工作邮箱后，哪些结果还能信任？在通知发出前需要重新测试哪一段？

## 自动化步骤验证 · User decision

An automation owner changes an input field and needs to know which downstream checks are stale.

**体验目标**　暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

## Journey · 操作路径

**试走路径**　显示依赖，替换来源字段，找出暂停步骤，恢复测试过的映射。

`Trace dependencies` → `Change source field` → `Restore tested mapping`

After **Change source field** look for `stale` · After **Restore tested mapping** look for `Email → Map`.

## Transfer and evaluation · 迁移与验证

Change the address field while the notification preview is open. Ask which results remain valid and what must happen before another preview. If people trust the old address or retest the independent region lookup, reconsider the path and status labels. 在通知预览打开时更改地址字段，请参与者指出仍有效的结果和重新预览的前提。若仍信任旧地址或重测无关的地区查询，应调整路径和状态文字。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Keep mapping and sample output together in the warm step sequence. After an upstream edit, mark only dependent steps for another test. See [workflow states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/zapier/DESIGN.md).

映射与样本同一步展示，上游变更只标记受影响的下游。

## Design preservation · 视觉保护

Warm cream sections and coffee-colored text make a sequence easy to divide into readable steps.

Show a sample input, mapping and test result in the selected step. Mark dependent previews stale after upstream edits.

**Trade-off** — One run-all action makes side effects difficult to isolate.

## Invalidate downstream tests

Follow the source field through the mapping before notifying. Mark stale downstream steps and suspend notification until the new mapping passes.

Invalidate sample results only on dependent steps. If retesting fails, keep the corrected mapping and identify the first failed dependency. Show the paused notification state even when steps stack.

**交互取舍**　沿来源字段查看受影响步骤，改字段后旧测试失效，通知等待重测。

## Retest the affected steps · 重测受影响步骤

1. Match each test to its source field and sample. Changing either closes the notification preview, clears the dependent output and pauses Notify. Retain the independent region result.
2. Trace dependencies to inspect Source, Map or Notify. Move keyboard focus to the requested stage. Escape closes the notification preview first, then the path, restoring focus to the corresponding control.
3. An empty Work email in sample A fails Map. Preserve that field, identify the failure and focus the sample switch. Loading B supplies a value but still requires a new test.
4. After a passing test, preview the verified address without sending a notification. Restoring the original mapping also restores its tested sample A. Reset clears the local edits and previews.

### 中文操作规则

1. 测试结果同时绑定来源字段和样本。任一变化即关闭通知预览，清空相关输出并暂停通知，保留独立地区查询结果。
2. 展开依赖路径，可定位来源、映射或通知，键盘焦点随之移动。按 Escape 先关闭通知预览，再收起依赖路径，分别恢复触发控件的焦点。
3. 样本 A 的工作邮箱为空时映射失败。保留字段选择，说明失败原因，焦点移至切换样本按钮。载入 B 后有值，仍需重新测试。
4. 测试通过后可预览已验证的地址，不对外发通知。恢复原映射时一起恢复已测试的样本 A。重置清除本地修改与预览。

[Example · 示例实现](../../../examples/gallery/zapier.js) · [Browser checks · 浏览器验证](../../../tests/zapier.mjs)

## Acceptance

Change an upstream field and verify affected steps require a fresh test before activation.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#zapier`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Change source field** and check for **Retest required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace dependencies**. Look for **Email → Map**.
3. Use **Hide dependency path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-zapier) · [Profile](../../../profiles/productivity/zapier.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
