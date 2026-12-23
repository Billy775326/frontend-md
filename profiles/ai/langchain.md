# LangChain · Trace an agent run

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md)

**智能体执行追踪** — 深色节点图联动时间线，按调用标识定位重复步骤，保留父级上下文。

## Visual evidence

An ice-blue graph and timeline stand out on near-black surfaces. Mono labels carry technical identities.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L492) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/langchain/DESIGN.md?plain=1#L554)

## Proposed interaction

Link graph nodes to timed steps. Selecting one step should reveal its input, output and parent span without replacing the trace.

## Trade-off

A graph alone makes repeated calls to the same tool difficult to distinguish.

## Acceptance case

Select the second of three calls with identical names. Graph, time and details all identify the same span.
