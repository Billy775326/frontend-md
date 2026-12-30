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

Ask a videographer to inspect Summit and send the Coast settings. If they export the last enlarged frame or report a lens for a stripped copy, revisit the selection indicator and missing-data state. 请摄影师查看山顶细节后发送海岸参数。若导出了刚放大的山顶，或误把缺失参数当成有效数据，应调整选择标记及缺失提示。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Pair each photo and its capture settings. Zooming an adjacent photo must leave the export target alone. Composite images need metadata for each source. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/dji/DESIGN.md).

照片与参数成对展示。放大相邻照片不改变导出目标，多机合成需按来源分别记录参数。

## Design preservation · 视觉保护

Square photographic tiles with clear gutters separate hardware families while rounded actions invite inspection.

Pair a sample shot with its capture settings and link to the matching hardware configuration.

**Trade-off** — A gallery without settings makes visually similar examples hard to reproduce.

## Keep metadata with the frame

Keep the frame and its capture settings together. Use a contact sheet to compare focal lengths without losing which camera took each shot.

Replace the image, body and lens as one selection. If metadata is absent display unavailable values rather than inheriting the previous shot. Keep captions readable without hover.

**交互取舍**　对照样片时把机身和镜头参数固定在各自照片下，当前场景单独标记。

## Preparing a reshoot · 重拍准备

1. Select Summit for SUM-018, Studio 3, 70 mm, f/2.8 and ISO 400. Select Coast for CST-042, Air 2, 24 mm, f/4 and ISO 100. The images are generated illustrations and the equipment records are fictional, with no measured EXIF data.
2. In comparison keep the two frames in fixed order. Switching the current shot changes the marked tile and download together. Close comparison to see only that shot. Inspecting the other image does not select it.
3. Open a preview from the photo. Inspect at 2× starts in the center. Pan with touch or arrow keys. Home and End jump to the top and bottom. Fit frame restores the full photo. Close or Escape restores focus to the opener. Start each new preview at fit.
4. View shared copy hides only that frame’s camera and settings in the tile and viewer. Block download for the selected copy. Restore original to recover that frame’s values. The text download names the selected ID and includes just its camera, settings and field note.

### 中文操作规则

1. 山顶对应 SUM-018、Studio 3、70 mm、f/2.8 和 ISO 400。海岸对应 CST-042、Air 2、24 mm、f/4 和 ISO 100。照片为生成示意图，设备与参数为虚构样本，并非实测 EXIF。
2. 对比时固定两张照片的顺序。场景选择同时改变当前标记与下载目标。退出对比仅显示当前样片。放大另一帧不更改选择。
3. 点击照片打开预览。两倍放大从中心开始，可用触摸或方向键移动，Home 和 End 分别定位顶部和底部，适应画面可恢复整图。关闭或按 Escape 后焦点返回照片。下次打开默认显示整图。
4. 查看分享副本时，只清除该帧在样片与预览中的设备和参数。当前副本不可下载。恢复原件后重新显示这一帧的参数。下载的文本按所选帧编号命名，仅含其拍摄信息和场景说明。

[Example · 示例实现](../../../examples/gallery/dji.js) · [Browser checks · 浏览器验证](../../../tests/dji.mjs)

## Acceptance

Switch sample scenes and verify the device, lens and settings follow the selected image.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#dji`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Coast** and check for **24 mm**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare shots**. Look for **Coast · Air 2**.
3. Use **Single frame** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-dji) · [Profile](../../../profiles/media/dji.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
