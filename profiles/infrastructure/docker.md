# Docker · Select a container image

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md)

**容器镜像选择** — 深色命令区联动平台和标签，切换架构后核对复制的摘要。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L381) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L73)

[UX.md · 体验设计与取舍](../../ux/infrastructure/docker/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L85)

A developer pulling a sample image for an ARM laptop needs its matching immutable digest.

**给参与者的任务**　换到 ARM 设备后要重新准备镜像。你怎样确认当前命令和摘要对应这台设备？

**试走路径**　先核对目标架构，切到 ARM64，再回 AMD64，检查摘要和命令始终对应。

Both images follow **ARM64**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L49)　`Inspect target` → `ARM64` → `AMD64`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Docker · DESIGN.md](../../docs/gallery/docker-design.png)](../../docs/gallery/docker-design.png) | [![Docker · DESIGN.md + UX.md](../../docs/gallery/docker-design-ux.png)](../../docs/gallery/docker-design-ux.png) |

**UX.md**　`Inspect target` → `amd64 · 7c23`　·　Undo / 返回　`Close target`

Inspect the architecture and digest as one pull target. Flag abbreviated digests as previews so the sample cannot be mistaken for a runnable command. 架构和摘要成对核对，切换平台后更新两者，截断摘要只用于预览。

**Try · 试一试**　`ARM64` → `sha256:1f9d`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-docker)

<!-- gallery:end -->

## Visual evidence

Off-white surfaces frame contrasting dark bands and mono technical text.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md?plain=1#L584) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md?plain=1#L646)

## Proposed interaction

Pair platform and tag selectors with a command preview containing the resolved digest.

## Trade-off

A universal copy command hides architecture differences.

## Acceptance case

Switch from one architecture to another and verify the displayed and copied digest change together.
