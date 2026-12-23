# Jenkins · Diagnose a build log

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md)

**构建日志诊断** — 目录按阶段跳转错误行，日志继续追加时保留原阅读位置。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L237) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L61)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Jenkins · DESIGN.md](../../docs/gallery/jenkins-design.png)](../../docs/gallery/jenkins-design.png) | [![Jenkins · DESIGN.md + UX.md](../../docs/gallery/jenkins-design-ux.png)](../../docs/gallery/jenkins-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Jump to error` → `Line 082`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-jenkins)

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
