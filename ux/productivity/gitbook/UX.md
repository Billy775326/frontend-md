# GitBook · Navigate versioned documentation

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md?plain=1#L456) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitbook/DESIGN.md?plain=1#L522)

**给参与者的任务**　你维护的旧版缺少当前章节。找到旧版最接近的可用说明，再回新版原主题。

## 版本化文档查阅 · User decision

A maintainer reading older documentation needs a valid ancestor when the selected topic is missing.

**体验目标**　白色阅读区固定版本，旧版缺少章节时说明并返回最近父级。

## Journey · 操作路径

**试走路径**　切到旧版，打开导入概览，回到主题并恢复新版，核对原路径。

`Version 1` → `Open Imports overview` → `Return to topic` → `Return to v2`

After **Open Imports overview** look for `overview · v1`.

## Transfer and evaluation · 迁移与验证

For a regional manual, ask a reader to find the closest applicable instructions, then return to the original example. Count wrong-version choices. If the parent offers no usable alternative, test a release comparison instead.

在地区版手册中，请读者找到当地可用的最近说明，再回到原示例。记录误选版本的次数。若父级没有可用替代方案，改测版本差异说明。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Hold the version selector above the white chapter column. Missing chapters return to the closest named parent with a route back to the exact version. See [guide and topic browser states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/gitbook/DESIGN.md).

章节缺失回到最近父级，并保留返回原版本的入口。

## Design preservation · 视觉保护

White paper and a small orange emphasis favor a single reading path.

Keep the documentation version beside the page title. Link to the equivalent section when it exists.

**Trade-off** — Sending every version change to the home page loses the reader's task.

## Respect documentation versions

Open the nearest shared parent when a version lacks the topic. Keep the requested path so returning to v2 can recover the example.

Resolve the requested anchor against the selected release. Never substitute commands from a newer release silently. Keep the active version next to the page heading on a phone.

**交互取舍**　旧版缺页时查看最近的共有父级，返回新版仍定位到原章节。

## Keep the requested example · 保留原示例

1. Resolve each topic against the selected release. File source and Run history keep their topic but change examples. Scheduled runs has no v1 command. Show the requested path and explain manual imports without retaining the v2 code.
2. In the UX edition let readers open Imports without overwriting their topic and interval. Return to topic closes the overview in the same release. Return to v2 restores the original cadence. Keep a separate way back to that v2 schedule after reading a supported v1 guide.
3. Filter only the selected release. Preserve the query when closing the list. Clear restores all results and focuses the field. Choosing a result clears the query, closes the list and focuses the article heading.
4. Escape closes the topic list first and returns focus to Browse topics. A second Escape leaves an open overview. Keep the version, requested topic and daily or weekly interval intact through the related-guides reader.

### 中文操作规则

1. 按当前版本解析主题。文件来源和运行记录保留主题并更换示例。v1 没有定时运行命令，标明请求路径与手动导入限制，移除 v2 代码。
2. 体验版打开导入概览时保留原主题与周期。返回主题停留在当前版本，返回 v2 则恢复原周期。即便已经阅读 v1 可用章节，仍保留独立入口回到原来的 v2 定时配置。
3. 仅筛选当前版本的主题。关闭列表保留关键词。清空后恢复全部结果并聚焦输入框。选择结果清空关键词、关闭列表并聚焦文章标题。
4. Escape 优先关闭主题列表并归还焦点，再按一次退出已打开的概览。往返关联指南时保留版本、请求主题以及每天或每周的选择。

[Example · 示例实现](../../../examples/gallery/gitbook.js) · [Browser checks · 浏览器验证](../../../tests/gitbook.mjs)

## Acceptance

Select a version missing the current topic. Explain the gap and offer the nearest parent.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gitbook`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Version 1** and check for **Unavailable in v1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Open Imports overview**. Look for **Imports overview · v2**.
3. Use **Return to topic** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gitbook) · [Profile](../../../profiles/productivity/gitbook.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
