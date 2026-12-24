# Jenkins · Diagnose a build log

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md)

**构建日志诊断** — 目录按阶段跳转错误行，日志继续追加时保留原阅读位置。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/jenkins/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-jenkins) · [Run locally · 离线试用](../../examples/gallery/README.md)

A build owner wants a stable failure line while a log continues to grow.

**Same action · 同一步操作**　`Jump to error` → `Line 082`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Jenkins · DESIGN.md](../../docs/gallery/jenkins-design.png)](../../docs/gallery/jenkins-design.png) | [![Jenkins · DESIGN.md + UX.md](../../docs/gallery/jenkins-design-ux.png)](../../docs/gallery/jenkins-design-ux.png) |

Bookmark the failed line independently of the latest output. Preserve line numbers when switching between the error and the tail. 把失败行固定为书签，切回实时日志后仍保留原行号和错误上下文。

### Try it · 试一试

**给参与者的任务**　构建日志还在增长。找到最初缺少的文件，读完最新输出后再回到那一行。

**试走路径**　定位第 82 行并固定，返回最新日志，再用阶段入口核对文件名。

`Jump to error` → `Pin failure` → `Back to latest` → `Jump to error`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Pin failure` → `082 · missing sample.csv`　·　Undo / 返回　`Remove bookmark`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L237) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L61) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L86) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L54)

</details>

<!-- gallery:end -->

## Visual evidence

Document-like white pages pair a dark header with a contents list and code listings.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md?plain=1#L425) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md?plain=1#L487)

## Proposed interaction

Use stage anchors in the contents list. Jump to the first error with neighboring lines and a stable line link.

## Trade-off

A modal per log section makes adjacent context hard to compare.

## Acceptance case

Append output while reading an error. Its line anchor and scroll position stay fixed.
