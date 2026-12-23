# Jenkins · Diagnose a build log

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md)

**构建日志诊断** — 目录按阶段跳转错误行，日志继续追加时保留原阅读位置。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Latest output hides the first error · 日志末尾无法定位首个错误

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Jenkins · Latest output hides the first error](../../docs/gallery/jenkins-before.png) | ![Jenkins · Jump to error](../../docs/gallery/jenkins-ui.png) | ![Jenkins · Line 082](../../docs/gallery/jenkins-ux.png) |

**Try · 试一试**　`Jump to error` → `Line 082`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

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
