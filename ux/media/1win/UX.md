# 1win · Follow a live fixture board

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md?plain=1#L286) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/1win/DESIGN.md?plain=1#L348)

**实时赛程跟踪**　深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。

## Design fit

Dense near-black rails use heavy type with green and blue signals.

For a read-only score board, anchor the chosen match and pair live indicators with text and update time.

**Trade-off** — Automatic rail rotation moves a match away while someone is reading it.

## Follow a live fixture

Follow one fixture by pitch ID through a score update. Let the reader isolate City and Park without losing the surrounding schedule.

Key updates by fixture and timestamp. Ignore older scores and mark data gaps in text. Keep the selected pitch in view after reordering and announce its score once.

**交互取舍**　按场次锁定 02 号球场，比分刷新后保留关注对象，退出后恢复全场赛程。

## Acceptance

Update three scores while one fixture has focus. Its position and focus stay stable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#1win`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Refresh scores** and check for **Orchard 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Follow pitch 02**. Look for **Pitch 02 · 63′**.
3. Use **All fixtures** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-1win) · [Profile](../../../profiles/media/1win.md) · [All UX specs](../../README.md#media)
