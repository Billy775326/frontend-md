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

For inherited email styles reset one property at a time. Ask which instance overrides are still active.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Offer reset at the changed text property alongside the master. Reserve a whole-instance reset for an explicit review of all overrides.

只在被改文案旁重置，整实例重置先列出覆盖项。

## Design preservation · 视觉保护

Soft gray fields frame type samples, with black pill actions separated from serif headings.

Pair the master and instance at equal scale. Reset individual overrides beside their values.

**Trade-off** — A global reset risks replacing intentional customization.

## Reset one override

Offer independent resets for text and spacing with a live override count. The instance icon must survive either order of reset.

Track inherited and overridden properties separately. If the master changes during editing, preview the new inherited value before resetting. Keep independent undo targets for each override.

**交互取舍**　文字与间距可以分别还原，联动剩余覆盖数，两项都还原后仍保留星形图标。

## Acceptance

Reset only the label and verify custom spacing and icon remain.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sketch`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reset label** and check for **Label restored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Reset padding**. Look for **2 overrides**.
3. Use **Restore padding** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sketch) · [Profile](../../../profiles/creative/sketch.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
