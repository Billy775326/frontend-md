# Stripe · Investigate webhook delivery

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md)

**事件投递排查** — 靛色重试入口绑定具体端点，成功目标不重复投递。

## Visual evidence

Navy text and indigo actions provide technical contrast beneath an expressive gradient header.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md?plain=1#L332) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md?plain=1#L376)

## Proposed interaction

Group attempts under one event identifier. Show response status and endpoint beside a scoped retry control.

## Trade-off

A retry at the event-list level can target the wrong destination.

## Acceptance case

Fail one of two endpoints and retry it. The successful endpoint receives no duplicate attempt.
