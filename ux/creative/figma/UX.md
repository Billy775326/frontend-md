# Figma · Review spatial annotations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md?plain=1#L359) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md?plain=1#L419)

**给参与者的任务**　处理标题上的第三条批注。缩小画布后又想讨论，能否找到同一条意见？

## 设计稿批注审阅 · User decision

A collaborator needs to resolve one comment on a heading at high zoom and find it again.

**体验目标**　黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。

## Journey · 操作路径

**试走路径**　放大到第三条批注，解决后缩回画板，再打开同一条。

`Zoom to pin 3` → `Resolve pin 03` → `Fit artboard` → `Reopen pin 03`

After **Resolve pin 03** look for `03 ✓`.

## Transfer and evaluation · 迁移与验证

In a PDF review use page-relative coordinates. Check whether the resolved pin still points to the heading after scaling.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Attach comment pins to element coordinates within the color canvas. If the element is deleted, surface its thread in a detached list with the old name.

批注跟随元素，元素被删后仍能按原名称查看讨论。

## Design preservation · 视觉保护

Black-and-white framing separates the interface from large irregular pastel regions.

Anchor numbered comments to the selected element. Synchronize a side thread with the canvas marker.

**Trade-off** — Absolute screen coordinates detach feedback when the viewport changes.

## Anchor annotations to layers

Bind resolution to pin 03 on the heading layer. Carry the state into close-up and allow reopening the discussion from the same pin.

Map the pin through canvas transforms. If the layer is deleted, retain the discussion as detached and offer explicit reassignment. Make each pin reachable from a keyboard list.

**交互取舍**　把解决状态绑定到标题图层的 03 号批注，缩放后仍可重开该条讨论。

## Acceptance

Zoom, pan and resize. Selecting the third comment still reveals its intended element.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#figma`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Zoom to pin 3** and check for **200% · Heading**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Resolve pin 03**. Look for **03 ✓**.
3. Use **Reopen pin 03** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-figma) · [Profile](../../../profiles/creative/figma.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
