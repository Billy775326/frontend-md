# Vite · Identify a slow build step

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L477) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L536)

**给参与者的任务**　要优化构建用时，先查哪个插件？说明它花了多少毫秒，约占全程多少。

## 构建耗时分析 · User decision

A performance engineer must identify the dominant plugin by share and verify its absolute cost.

**体验目标**　暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。

## Journey · 操作路径

**试走路径**　切换耗时占比，查看转换插件，再换回毫秒核对真实耗时。

`Show time shares` → `Inspect transform` → `Use durations`

After **Inspect transform** look for `420 ms` · After **Use durations** look for `420 ms`.

## Transfer and evaluation · 迁移与验证

Ask whether styles got slower when its share rose from 62.9% to 76.4%. A reviewer should find the 20 ms reduction and explain that total time fell faster. If they report a regression, place the raw delta nearer the share. 询问样式转换占比从 62.9% 上升至 76.4% 是否代表变慢。参与者应能指出其耗时减少了 20 毫秒，且总耗时降幅更大。若误判为退化，应将毫秒差移至比例旁。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Tie keyboard selection on the timing grid to one plugin segment. Use separate scales only if each scale is named before comparing traces. See [report states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/vite/DESIGN.md).

键盘逐段核对插件耗时，异尺度先标出口径。

## Design preservation · 视觉保护

Violet emphasis and hairline cells divide a dark canvas into measurable sections.

Align timings on a shared scale. Select a segment for the plugin and elapsed time, with a textual breakdown below.

**Trade-off** — A single animated total conceals where time was spent.

## Compare like timings

Normalize each build stage against total build time. Let developers inspect the longest stage without losing the relative cost.

Use one timing denominator and expose raw milliseconds. Identify missing spans before computing shares. Keyboard selection of a segment must name the same plugin as its details.

**交互取舍**　以总构建耗时为分母换算各段占比，打开插件明细时保留比例。

## Interpret two traces · 解读两次构建

1. Both editions use fictional, sequential phases measured on one sample runner. Build #238 takes 82 + 420 + 48 = 550 ms. Select a phase by pointer or Enter. Up, Down, Home and End move both focus and selection. Escape or Hide plugin returns focus to the selected row.
2. Show time shares divides each current duration by 550 ms. Keep the raw duration in the detail. A change of units preserves the selected plugin. Collapse the detail without leaving the chart.
3. Compare previous build adds #237 with 180 + 440 + 80 = 700 ms. Align both duration tracks to 700 ms. For percentages use each run’s own total and a shared 100% axis. Compute changes before rounding to one decimal place.
4. The styles phase fell from 440 to 420 ms. Its share increased by 13.5 percentage points because total duration decreased by 150 ms. These examples assume disjoint stages. Overlapping spans require separate accounting.
5. Simulate missing timing removes the current transform measurement. Keep known milliseconds and prior data. Withhold the current total, shares and differences. Restore transform timing returns to the previous unit, comparison and selected phase.

### 中文操作规则

1. 两版使用同一本地运行环境的虚构顺序阶段。第 238 次构建耗时为 82 + 420 + 48 = 550 毫秒。点击或按回车查看阶段，上下方向键、Home 和 End 同步移动焦点与选中项。按 Esc 或收起明细后焦点返回选中行。
2. 切换占比时，本次各阶段除以 550 毫秒，明细保留原始耗时。切换单位时保留当前插件，收起明细后仍留在图表。
3. 上次构建为第 237 次，耗时为 180 + 440 + 80 = 700 毫秒。两次毫秒条均以 700 毫秒为上限。占比各除以对应总时长，共用 100% 刻度。先算差值再保留一位小数。
4. 样式转换从 440 毫秒降至 420 毫秒，总耗时减少了 150 毫秒，因此该项占比反而增加 13.5 个百分点。此处各阶段互不重叠，并行计时需要单独处理。
5. 模拟缺失时移除本次转换计时，保留已知毫秒值和上次数据，暂不展示本次总耗时、占比与差值。恢复后沿用原单位、对比和选中阶段。

[Timing implementation · 计时实现](../../../examples/gallery/vite.js) · [Browser checks · 浏览器验证](../../../tests/vite.mjs)

## Acceptance

Select the slowest segment by keyboard and verify its plugin and duration match the breakdown.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vite`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect transform** and check for **plugin: styles**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show time shares**. Look for **76.4%**.
3. Use **Use durations** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vite) · [Profile](../../../profiles/developer-tools/vite.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
