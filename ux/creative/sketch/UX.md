# Sketch · Compare symbol overrides

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md?plain=1#L598) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sketch/DESIGN.md?plain=1#L666)

**给参与者的任务**　让标签跟随母版，但保留自己的图标。改动间距后，哪些覆盖项仍然有效？

## 组件覆盖值比较 · User decision

A component designer needs to reset copy while preserving an intentional icon override.

**体验目标**　灰底等比例并排展示母版与实例，单独重置文案时保留间距与图标。

## Journey · 操作路径

**试走路径**　恢复标签，再单独重置间距，恢复间距后确认图标与标签。

`Reset label` → `Reset padding` → `Restore padding` → `Restore label override`

After **Reset padding** look for `Icon kept` · After **Restore padding** look for `Label restored`.

## Transfer and evaluation · 迁移与验证

Ask a designer to predict which instance values will change before applying library v2, then recover just the local padding. If they confuse matching text with inheritance or reset the star, revisit the source labels. 请设计师在应用组件库 v2 前预测实例哪些值会改变，然后只还原本地间距。若把相同文字误认为继承关系或误重置星形图标，应重新检查来源标识。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Offer reset at the changed text property alongside the master. Reserve a whole-instance reset for an explicit review of all overrides. See [symbol, inspector and library preview states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/sketch/DESIGN.md).

只在被改文案旁重置，整实例重置先列出覆盖项。

## Design preservation · 视觉保护

Soft gray fields frame type samples, with black pill actions separated from serif headings.

Pair the master and instance at equal scale. Reset individual overrides beside their values.

**Trade-off** — A global reset risks replacing intentional customization.

## Reset one override

Offer independent resets for text and spacing with a live override count. The instance icon must survive either order of reset.

Track inherited and overridden properties separately. If the master changes during editing, preview the new inherited value before resetting. Keep independent undo targets for each override.

**交互取舍**　文字与间距可以分别还原，联动剩余覆盖数，两项都还原后仍保留星形图标。

## Preserve property ownership · 保留属性来源

1. Track the source of each property separately. Explicitly saving the same text as the master still creates a local label. Only Reset label switches it to inheritance.
2. Store each local value across resets. Resetting the label leaves the star and spacing intact. In the UX edition, reset spacing independently. Restore in either order and update both the specimen and count after each change.
3. Preview library v2 before applying it. The master changes from Continue to Next step and from 12 to 16 px. Explain which instance values will follow. Applying updates inherited properties only. Cancel, Close preview and Escape leave the library unchanged and return focus to the trigger.
4. While editing, keep the committed specimen visible. Reject whitespace-only input at the field and preserve the draft. Save trims outer spaces. Discard or Escape in the form returns to the prior value and focuses Edit label.
5. Opening settings or switching editions in the gallery keeps the draft and the library revision. A whole-instance reset would need a review of every property it will replace. This example exposes individual resets.

### 中文操作规则

1. 分别记录各属性来源。明确保存与母版相同的文字仍会创建本地标签。只有重置标签才改为继承。
2. 重置时保留对应的本地值。重置标签保留星形图标和间距。体验版可独立重置间距，按任意顺序恢复，每次同步更新样本和覆盖项数。
3. 应用组件库 v2 前预览母版从 Continue 到 Next step、从 12 到 16 px 的变化，并说明实例中哪些值会跟随。应用时只更新继承值。取消、关闭预览或按 Escape 均保留原版本，焦点返回入口。
4. 编辑时保留已生效的样本。纯空白输入在字段旁报错并保留草稿。保存时去除首尾空白。放弃或在表单内按 Escape 恢复原值，焦点返回编辑标签按钮。
5. 查看设置或切换画廊版本时保留草稿和组件库版本。若提供整实例重置，需要先列出将被替换的所有属性。本例逐项重置。

[Example · 示例实现](../../../examples/gallery/sketch.js) · [Browser checks · 浏览器验证](../../../tests/sketch.mjs)

## Acceptance

Reset only the label and verify custom spacing and icon remain.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sketch`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reset label** and check for **Label restored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reset padding**. Look for **2 overrides**.
3. Use **Restore padding** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sketch) · [Profile](../../../profiles/creative/sketch.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
