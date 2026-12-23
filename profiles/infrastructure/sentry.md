# Sentry · Prioritize recurring errors

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md)

**重复异常分诊** — 紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。

## Visual evidence

Midnight violet and sharp lime create a strong focal contrast.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sentry/DESIGN.md?plain=1#L411)

## Proposed interaction

Use emphasis for the active error group. Keep affected users and event counts in separate columns with a sample stack below.

## Trade-off

Ranking by raw event count alone can bury broad impact.

## Acceptance case

Sort by affected users and verify the selected stack remains tied to the group.
