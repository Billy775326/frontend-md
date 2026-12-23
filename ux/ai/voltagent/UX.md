# VoltAgent · Inspect agent events

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L357) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/voltagent/DESIGN.md?plain=1#L415)

**智能体事件排查**　深色日志用亮绿定位当前事件，查看旧失败时暂停跟随并提示新增数量。

## Design fit

An electric-green accent on near-black surfaces and editor mockups support concentrated log reading.

Reserve green for the selected trace cursor. Pair each event with an explicit outcome and pause following the live tail during inspection.

**Trade-off** — Coloring every successful event green overwhelms the current selection.

## Read a busy stream

Isolate the failure line without consuming buffered events. Preserve the pause state and show the newer count while the filter is active.

Pause automatic following when a reader inspects a historical event. Buffer newer events and announce their count once per batch. Preserve the selected event on reconnect and mark gaps explicitly. Keep Resume reachable above a scrolling log.

**交互取舍**　单独查失败行时保留暂停位置和新事件计数，恢复跟随后仍可切回完整日志。

## Acceptance

Pause on an older failure and append new events. Selection stays fixed and a count offers a way back to live output.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#voltagent`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Pause and inspect** and check for **3 newer events**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Failures only**. Look for **1 timeout**.
3. Use **All events** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-voltagent) · [Profile](../../../profiles/ai/voltagent.md) · [All UX specs](../../README.md#ai)
