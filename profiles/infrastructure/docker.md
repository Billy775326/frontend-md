# Docker · Select a container image

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md)

**容器镜像选择** — 深色命令区联动平台和标签，切换架构后核对复制的摘要。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Command ignores platform · 复制命令没有目标架构

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Docker · Command ignores platform](../../docs/gallery/docker-before.png) | ![Docker · ARM64](../../docs/gallery/docker-ui.png) | ![Docker · sha256:1f9d](../../docs/gallery/docker-ux.png) |

**Try · 试一试**　`ARM64` → `sha256:1f9d`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
