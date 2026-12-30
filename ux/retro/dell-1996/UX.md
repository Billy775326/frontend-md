# Dell (1996) · Navigate an archival catalogue

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dell-1996/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dell-1996/DESIGN.md?plain=1#L422) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dell-1996/DESIGN.md?plain=1#L492)

**给参与者的任务**　图片没有加载出来时，怎样从目录里找出笔记本型号，避免误选台式机？

## 复古产品目录导航 · User decision

A visitor with images disabled wants to locate a portable model through text alone.

**体验目标**　复古色带配文本目录，关闭图片仍可按型号查找和键盘访问。

## Journey · 操作路径

**试走路径**　进入文字索引，查找笔记本，返回目录后切回图片版。

`Text index` → `Find notebook` → `Back to directory` → `Picture catalogue`

After **Find notebook** look for `N-220`.

## Transfer and evaluation · 迁移与验证

For a scanned parts catalogue, remove the images and ask for the model and printed reference. A successful lookup should identify the family without relying on position or colour.

扫描件目录可关闭插图，请参与者找出型号与纸质编号，确认无需依靠位置和颜色就能辨认类别。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Keep a direct notebook shortcut alongside exact code lookup. If another edition reuses a code, ask for its year before opening the record. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/retro/dell-1996/DESIGN.md).

笔记本快捷入口与完整编号查询并列。若其他版本复用编号，应先选择年份。

## Design preservation · 视觉保护

A black frame surrounds flat, differently colored category ribbons reminiscent of early web directories.

Keep a text index and model identifiers inside the period styling. Stack categories in reading order when space is narrow.

**Trade-off** — An image map would make names unsearchable and keyboard navigation unreliable.

## Navigate without images

Make the notebook code a direct keyboard destination from the colored directory. Retain text identification when imagery is unavailable.

Maintain a text equivalent for each category link. If an image fails, preserve model number and catalog reference. Keep keyboard order consistent with the visible directory.

**交互取舍**　在彩色目录里可用键盘直接定位笔记本型号，关闭图片仍可核对分类。

## Locate a printed model · 定位纸质目录型号

1. Keep both model actions in reading order. The notebook shortcut opens N-220 with print reference B16 from either catalogue format.
2. Match full model or reference codes, ignoring surrounding spaces and case. Keep failed queries editable. Never substitute a partial match. Clear restores the input focus.
3. Return or Escape restores the picture or text catalogue, query and opening control. Treat illustrations as optional. A failed illustration must leave the correct link usable.

### 中文操作规则

1. 两个型号入口按阅读顺序排列。无论图文或文字目录，笔记本快捷入口都打开 N-220，并显示纸质编号 B16。
2. 型号或纸质编号要求完整匹配，忽略首尾空格和大小写。保留失败的输入，不自动选中部分匹配项。清除后焦点回到输入框。
3. 返回或按 Escape 后恢复原目录形式、查询内容和入口焦点。插图加载失败时仍能操作对应链接。

[Example · 示例实现](../../../examples/gallery/dell-1996.js) · [Browser checks · 浏览器验证](../../../tests/dell-1996.mjs)

## Acceptance

Disable images and find a model by keyboard using its text identifier.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#dell-1996`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Text index** and check for **Model D-440**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Find notebook**. Look for **Notebook matched**.
3. Use **Back to directory** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-dell-1996) · [Profile](../../../profiles/retro/dell-1996.md) · [All UX specs](../../README.md#retro)

[Interaction path](../../../examples/gallery/routes/retro.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
