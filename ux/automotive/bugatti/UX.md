# Bugatti · Inspect craftsmanship details

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md?plain=1#L295) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md?plain=1#L342)

**给参与者的任务**　放大前轮花纹，再回到侧面。哪一个视角和标记能把你带回同一处细节？

## 工艺细节鉴赏 · User decision

A collector inspecting an alloy detail wants to return to the same side view and marker.

**体验目标**　黑底大图配编号索引，放大工艺细节后回到原角度和标记。

## Journey · 操作路径

**试走路径**　显示部件索引，检查前轮花纹，回侧视图核对相机编号。

`Show inspection key` → `Inspect wheel` → `Return to side profile`

After **Inspect wheel** look for `Front alloy` · After **Return to side profile** look for `Camera 2`.

## Transfer and evaluation · 迁移与验证

For a museum viewer, ask someone to alternate between two details, then reopen the enlarged one. Check which object and scale they recall. Omit the key when the object has only one feature.

博物馆展品可用同样方式验证。请参与者在两个部位之间切换，再次打开曾放大的部位，核对其记住的位置与倍率。只有一处细节时可省略索引。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Pair the two numbered points with a text key outside the photograph. The coordinates belong to Camera 2. A second angle needs its own mapping. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/automotive/bugatti/DESIGN.md).

在照片外提供两处编号对应的文字索引。定位坐标只属于相机 2，新增视角需重新标定。

## Design preservation · 视觉保护

Widely spaced uppercase text and restrained black framing reserve space for vehicle photographs.

Offer a small numbered detail index and full-resolution inspection with a return to the same view.

**Trade-off** — Permanent text overlays compete with surface finishes.

## Return to the same angle

Expose a numbered inspection key outside the photograph. Retain the camera number when moving between the silhouette and wheel.

Number hotspots with text counterparts. If a detail asset fails, retain the camera view and retry only the crop. On dismissal focus the corresponding inspection point.

**交互取舍**　在照片外按编号定位工艺细节，进出轮毂特写保留相机角度。

## Inspect two finishes · 查看两处工艺

1. Open the alloy or the C-line from a direct action, a pin or the text key. Keep the camera and part visible alongside the enlarged crop.
2. Remember each part’s magnification separately. Return or Escape restores focus to the opening control. If the key has since closed, focus the equivalent direct action.
3. If the image cannot load, disable zoom, keep the part and offer a local retry. Restore its magnification on success. Leave the return action available throughout.

### 中文操作规则

1. 可从直接操作、图上标记或文字索引查看轮毂和车身弧线。特写旁保留相机编号与部件名。
2. 两处部件分别记录倍率。返回或按 Escape 后焦点回到原入口。若索引已关闭，回到对应的直接操作。
3. 图片加载失败时禁用缩放，保留部件选择并提供原位重试。成功后恢复原倍率。始终允许返回。

[Example · 示例实现](../../../examples/gallery/bugatti.js) · [Browser checks · 浏览器验证](../../../tests/bugatti.mjs)

## Acceptance

Open a detail, zoom and close. The original exterior angle and selected marker return.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bugatti`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect wheel** and check for **Detail 01**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show inspection key**. Look for **01 · Front alloy**.
3. Use **Hide key** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bugatti) · [Profile](../../../profiles/automotive/bugatti.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
