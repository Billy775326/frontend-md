# DJI · Match a camera to a shot

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md?plain=1#L612) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md?plain=1#L682)

**给参与者的任务**　同事想重拍海岸那一帧。告诉他对应的设备和镜头参数，避免拿到山顶照片的设置。

## 摄影设备选型 · User decision

A videographer choosing a coastal shot needs the lens details that belong to that frame.

**体验目标**　方形样片紧邻拍摄参数，切换场景后设备与镜头同步变化。

## Journey · 操作路径

**试走路径**　切到海岸画面，对照两台设备，回到山顶检查镜头和曝光值。

`Coast` → `Compare shots` → `Summit`

After **Compare shots** look for `Coast · Air 2`.

## Transfer and evaluation · 迁移与验证

For stock imagery bind metadata to the actual asset. Ask for the camera and focal length together.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Bind capture settings to the selected square sample. A composite assembled from several cameras needs per-shot metadata.

样片与参数成对切换，多机拼接按镜头标注。

## Design preservation · 视觉保护

Square photographic tiles with clear gutters separate hardware families while rounded actions invite inspection.

Pair a sample shot with its capture settings and link to the matching hardware configuration.

**Trade-off** — A gallery without settings makes visually similar examples hard to reproduce.

## Keep metadata with the frame

Keep the frame and its capture settings together. Use a contact sheet to compare focal lengths without losing which camera took each shot.

Replace the image, body and lens as one selection. If metadata is absent display unavailable values rather than inheriting the previous shot. Keep captions readable without hover.

**交互取舍**　对照样片时把机身和镜头参数固定在各自照片下，当前场景单独标记。

## Acceptance

Switch sample scenes and verify the device, lens and settings follow the selected image.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#dji`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Coast** and check for **24 mm**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare shots**. Look for **Coast · Air 2**.
3. Use **Single frame** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-dji) · [Profile](../../../profiles/media/dji.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
