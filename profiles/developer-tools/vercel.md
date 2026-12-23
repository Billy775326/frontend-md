# Vercel · Compare preview deployments

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md)

**预览环境比对** — 黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。

## Visual evidence

A monochrome structure gives strong hierarchy to environment labels with limited gradient emphasis.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L489) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L579)

## Proposed interaction

Keep branch, commit and destination beside each preview link. Isolate promotion behind a target review.

## Trade-off

Identical preview and promotion buttons invite mistakes between environments.

## Acceptance case

Select an older preview and verify its own commit and destination appear before promotion.
