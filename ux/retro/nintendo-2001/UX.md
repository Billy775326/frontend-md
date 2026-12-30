# Nintendo.com (2001) · Browse a retro media library

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md?plain=1#L421) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md?plain=1#L489)

**给参与者的任务**　只使用键盘找到控制器设置说明。它有几页？切换到短片后如何确认所在栏目？

## 复古媒体库浏览 · User decision

A visitor using a keyboard wants to locate the controller manual without playing a clip.

**体验目标**　金属面板配琥珀色选中态和文字标识，减少动效时仍能用键盘切换。

## Journey · 操作路径

**试走路径**　打开文字菜单，切到手册，核对第七份说明的页数，再回到短片。

`Text menu` → `Manuals` → `Clips`

After **Manuals** look for `Selected · Manuals` · After **Clips** look for `Selected · Clips`.

## Transfer and evaluation · 迁移与验证

At a media kiosk ask a keyboard user to locate the setup booklet, name its length and return to a specific page after visiting another category. Verify the same task without artwork.

在媒体查询机上请参与者仅用键盘查找设置手册、说出页数，切换栏目再回到指定页。隐藏插图后重复验证。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep the two category selectors reachable with Tab. Scope directional keys to the selector group. If records require independent URLs, use links for those destinations. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/retro/nintendo-2001/DESIGN.md).

Tab 可进入两个栏目按钮。方向键仅在栏目按钮上生效。若要独立分享条目，应为条目提供链接。

## Design preservation · 视觉保护

Beveled periwinkle panels and amber active markers evoke console navigation.

Pair the illuminated section with a text label and visible focus. Offer direct links to categories without animation.

**Trade-off** — A hover-driven animated console makes category changes inaccessible on touch.

## Support direct navigation

Use a quiet text mode for the console menu. Preserve the selected media, its item code and duration or page count when artwork is hidden.

Use labeled selections alongside bevel and color. Honor reduced motion and provide a keyboard route through media types. If an item cannot load, keep its code visible and retain focus in the menu.

**交互取舍**　切到纯文字菜单，保留当前媒体编号、时长或页数，不依赖动效辨认选中态。

## Keep a place in the manual · 保留阅读位置

1. With focus on Clips or Manuals, use the arrow keys, Home or End to select the category. Update content immediately and keep focus on the selected button. Neither mode needs animation.
2. Text menu hides artwork without changing the item, page or transcript section. Track the selected item per category and the reading position per item. Opening a different category closes the reader.
3. Disable navigation past either end. Move focus to the available direction at a boundary. Escape closes the reader and restores the opening control. If a transcript is missing, show its code and offer the available clip without changing the selection automatically.

### 中文操作规则

1. 聚焦短片或手册按钮后，可用方向键、Home 或 End 切换。立即更新内容，焦点保留在选中按钮。两版都无需动画。
2. 隐藏插画时保留条目、手册页码和文字稿段落。按栏目记录选中项，按条目记录阅读位置。切换栏目时关闭阅读区。
3. 首尾页禁用越界操作，焦点移至可用方向。Escape 关闭阅读区并聚焦原入口。文字稿缺失时保留编号并提供可读短片入口，不自动替换选择。

[Example · 示例实现](../../../examples/gallery/nintendo-2001.js) · [Browser checks · 浏览器验证](../../../tests/nintendo-2001.mjs)

## Acceptance

Enable reduced motion and switch categories by keyboard. The active label and content stay synchronized.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nintendo-2001`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Manuals** and check for **Guide 07**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Text menu**. Look for **Selected · Clips**.
3. Use **Show artwork** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nintendo-2001) · [Profile](../../../profiles/retro/nintendo-2001.md) · [All UX specs](../../README.md#retro)

[Interaction path](../../../examples/gallery/routes/retro.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
