# Nintendo.com (2001) · Browse a retro media library

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md?plain=1#L421) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nintendo-2001/DESIGN.md?plain=1#L489)

**复古媒体库浏览**　金属面板配琥珀色选中态和文字标识，减少动效时仍能用键盘切换。

## Design fit

Beveled periwinkle panels and amber active markers evoke console navigation.

Pair the illuminated section with a text label and visible focus. Offer direct links to categories without animation.

**Trade-off** — A hover-driven animated console makes category changes inaccessible on touch.

## Support direct navigation

Use a quiet text mode for the console menu. Preserve the selected media, its item code and duration or page count when artwork is hidden.

Use labeled selections alongside bevel and color. Honor reduced motion and provide a keyboard route through media types. If an item cannot load, keep its code visible and retain focus in the menu.

**交互取舍**　切到纯文字菜单，保留当前媒体编号、时长或页数，不依赖动效辨认选中态。

## Acceptance

Enable reduced motion and switch categories by keyboard. The active label and content stay synchronized.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nintendo-2001`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Manuals** and check for **Guide 07**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Text menu**. Look for **Selected · Clips**.
3. Use **Show artwork** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nintendo-2001) · [Profile](../../../profiles/retro/nintendo-2001.md) · [All UX specs](../../README.md#retro)
