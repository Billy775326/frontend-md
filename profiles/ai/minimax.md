# Minimax · Choose a generation modality

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md)

**多模态模型选型** — 渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。

## Visual evidence

Colored gradient cards differentiate model families. A white comparison matrix can hold exact capability values.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L464) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L520)

## Proposed interaction

Start with output type, then align duration, input limits and supported formats for eligible models. Carry the selection into a trial.

## Trade-off

A carousel makes people memorize limits across slides.

## Acceptance case

Choose video, then require a duration only one option supports. Explain each exclusion and preserve the chosen output type.
