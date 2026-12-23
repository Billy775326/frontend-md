# Tailwind CSS · Inspect a responsive utility

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md)

**响应式样式调试** — 网格对照等宽类名，拖动宽度时同步标出断点和生效规则。

## Visual evidence

Faint drafting lines and monospaced utility names link layout geometry to code.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md?plain=1#L611) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tailwindcss/DESIGN.md?plain=1#L681)

## Proposed interaction

Let users select a class and resize the specimen. Highlight the active breakpoint and corresponding rule together.

## Trade-off

Static swatches cannot show when a class takes effect.

## Acceptance case

Cross one breakpoint in both directions and verify the active rule tracks the rendered property.
