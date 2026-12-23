# Raycast · Launch a keyboard command

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md)

**键盘命令启动** — 深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。

## Visual evidence

Thin dark frames and compact command cards put the query and results in one small area.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L419) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L478)

## Proposed interaction

Focus search immediately. Show the highlighted action and shortcut together, with a second decision for destructive commands.

## Trade-off

A nested toolbar forces a pointer detour for common commands.

## Acceptance case

Filter, move down twice and press Enter. Only the highlighted command is chosen and Escape returns focus.
