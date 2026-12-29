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

Ask someone to pause ALP, select BRK and explain which row is old. After resuming, ask which minutes have no observation. A report that both histories are complete just because the newest timestamps match would challenge the gap treatment. 请参与者暂停 ALP 后选中 BRK，说明哪行数据较旧。恢复后询问哪些分钟缺少记录。如果最新时间相同就被理解为历史也完整，应重新设计缺口提示。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Hold the yellow watch selection in place during price updates. Reorder on an explicit sort, then follow the symbol through the move. See [quote and replay states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/binance/DESIGN.md).

行情刷新不移行，主动重排后焦点跟随交易对。

## Design preservation · 视觉保护

A bright yellow signal on near-black surfaces draws attention within dense numerical rows.

Use emphasis for the watched instrument and align timestamps with values. Mark delayed rows explicitly.

**Trade-off** — A continuously resorted grid moves targets beneath the pointer.

## Distinguish stale data

Keep the watched instrument fixed. Compare quote timestamps directly so readers can distinguish a stale row from a market move.

Show per-instrument timestamps in a named timezone. Mark reconnect gaps and keep the watched symbol fixed through resorting. Announce a batch update once rather than reading every price.

**交互取舍**　固定关注标的，比较两行更新时间，暂停后用文字标出时间差。

## Replay two streams · 双路行情回放

1. Begin the fictional replay at 10:01 UTC. Advance by one minute per action. Pause updates freezes the selected pair and advances the other. Keep the last received value and time together. Give each batch one status summary.
2. Keep the paused ID independent from the watch selection. Only an explicit sort changes row order. Return focus to the selected pair after either sort direction.
3. Compare the latest observations in minutes even after changing selection. Hide timing reverses the disclosure without resetting the replay. Resume the original paused stream at the current minute. Leave missed minutes unfilled.
4. Previous quote skips absent observations. Keep the inspected historical point stable across new batches until the reader selects Latest quote or changes pair. At either history boundary, move focus to the available control.
5. Stop advancing at 10:10 UTC. Permit a pending reconnection, then focus Restart replay. Restart clears gaps and preserves selection and row order. All values are local examples.

### 中文操作规则

1. 虚构回放从 10:01 UTC 开始，每次前进一分钟。暂停更新时冻结当前交易对，另一行继续前进。最后收到的值和时间保持配对。每批更新只提供一次状态摘要。
2. 暂停的对象和当前关注项独立。仅在明确排序时改变行序，两个排序方向都把焦点保留在选中交易对。
3. 切换选中项后仍按分钟比较最后收到的记录。收起对照保留回放进度。恢复时将原先暂停的行情更新到当前分钟，保留中间缺口。
4. 上一笔报价跳过缺失记录。新批次到来时保持正在查看的历史点，直至主动选择最新报价或更换交易对。在历史两端把焦点移至可用控件。
5. 10:10 UTC 后停止前进。允许完成待处理的重连，再聚焦重新回放。重播清除缺口，保留当前交易对和行序。所有数据均为本地示例。

[Example · 示例实现](../../../examples/gallery/binance.js) · [Browser checks · 浏览器验证](../../../tests/binance.mjs)

## Acceptance

Freeze one feed and update another. The stale row keeps its timestamp and position.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#binance`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Pause updates** and check for **Delayed**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare timestamps**. Look for **Quotes aligned**.
3. Use **Hide timing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-binance) · [Profile](../../../profiles/finance/binance.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
