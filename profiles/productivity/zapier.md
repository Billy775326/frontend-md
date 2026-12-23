# Zapier · Test an automation step

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md)

**自动化步骤验证** — 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

## Visual evidence

Warm cream sections and coffee-colored text make a sequence easy to divide into readable steps.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L418)

## Proposed interaction

Show a sample input, mapping and test result in the selected step. Mark dependent previews stale after upstream edits.

## Trade-off

One run-all action makes side effects difficult to isolate.

## Acceptance case

Change an upstream field and verify affected steps require a fresh test before activation.
