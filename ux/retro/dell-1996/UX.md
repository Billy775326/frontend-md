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

For archival product lists ensure keyboard navigation survives blocked images. Ask for the notebook model instead of its position.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Keep a text model index beneath the retro bands when images fail. For reused model names, add a year before the destination link.

图片不可用仍能按文字查找，同名型号加年份。

## Design preservation · 视觉保护

A black frame surrounds flat, differently colored category ribbons reminiscent of early web directories.

Keep a text index and model identifiers inside the period styling. Stack categories in reading order when space is narrow.

**Trade-off** — An image map would make names unsearchable and keyboard navigation unreliable.

## Navigate without images

Make the notebook code a direct keyboard destination from the colored directory. Retain text identification when imagery is unavailable.

Maintain a text equivalent for each category link. If an image fails, preserve model number and catalog reference. Keep keyboard order consistent with the visible directory.

**交互取舍**　在彩色目录里可用键盘直接定位笔记本型号，关闭图片仍可核对分类。

## Acceptance

Disable images and find a model by keyboard using its text identifier.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#dell-1996`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Text index** and check for **Model D-440**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Find notebook**. Look for **Notebook matched**.
3. Use **Back to directory** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-dell-1996) · [Profile](../../../profiles/retro/dell-1996.md) · [All UX specs](../../README.md#retro)

[Interaction path](../../../examples/gallery/routes/retro.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
