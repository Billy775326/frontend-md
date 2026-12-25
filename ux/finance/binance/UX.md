# Binance · Monitor a market watchlist

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md?plain=1#L434) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/binance/DESIGN.md?plain=1#L489)

**给参与者的任务**　当前选择的报价与另一行是否同样新鲜？指出落后的时间，恢复更新后再查一次。

## 行情自选观察 · User decision

An observer needs to identify which of two simulated quotes is stale without losing the selected row.

**体验目标**　黑底用黄色定位关注项，数据延迟显示时间，更新不打乱当前行。

## Journey · 操作路径

**试走路径**　暂停更新，对照两行时间，再恢复并核对延迟标志。

`Pause updates` → `Compare timestamps` → `Resume feed`

After **Compare timestamps** look for `1 minute` · After **Resume feed** look for `Quotes aligned`.

## Transfer and evaluation · 迁移与验证

For a live arrivals board separate data age from selection. Ask which row trails and by how much.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Hold the yellow watch selection in place during price updates. Reorder on an explicit sort, then follow the symbol through the move.

行情刷新不移行，主动重排后焦点跟随交易对。

## Design preservation · 视觉保护

A bright yellow signal on near-black surfaces draws attention within dense numerical rows.

Use emphasis for the watched instrument and align timestamps with values. Mark delayed rows explicitly.

**Trade-off** — A continuously resorted grid moves targets beneath the pointer.

## Distinguish stale data

Keep the watched instrument fixed. Compare quote timestamps directly so readers can distinguish a stale row from a market move.

Show per-instrument timestamps in a named timezone. Mark reconnect gaps and keep the watched symbol fixed through resorting. Announce a batch update once rather than reading every price.

**交互取舍**　固定关注标的，比较两行更新时间，暂停后用文字标出时间差。

## Acceptance

Freeze one feed and update another. The stale row keeps its timestamp and position.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#binance`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Pause updates** and check for **Delayed**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare timestamps**. Look for **Quotes aligned**.
3. Use **Hide timing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-binance) · [Profile](../../../profiles/finance/binance.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
