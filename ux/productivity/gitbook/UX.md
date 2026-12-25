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

For regional manuals offer the nearest applicable section. Ask if an unavailable topic was mistaken for a loading failure.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Hold the version selector above the white chapter column. Missing chapters return to the closest named parent with a route back to the exact version.

章节缺失回到最近父级，并保留返回原版本的入口。

## Design preservation · 视觉保护

White paper and a small orange emphasis favor a single reading path.

Keep the documentation version beside the page title. Link to the equivalent section when it exists.

**Trade-off** — Sending every version change to the home page loses the reader's task.

## Respect documentation versions

Open the nearest shared parent when a version lacks the topic. Keep the requested path so returning to v2 can recover the example.

Resolve the requested anchor against the selected release. Never substitute commands from a newer release silently. Keep the active version next to the page heading on a phone.

**交互取舍**　旧版缺页时查看最近的共有父级，返回新版仍定位到原章节。

## Acceptance

Select a version missing the current topic. Explain the gap and offer the nearest parent.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gitbook`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Version 1** and check for **Unavailable in v1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Open Imports overview**. Look for **Imports overview · v2**.
3. Use **Return to topic** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gitbook) · [Profile](../../../profiles/productivity/gitbook.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
