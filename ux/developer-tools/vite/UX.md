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

For a request waterfall normalize only disjoint phases. Ask for both the plugin name and duration to catch percentage confusion.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Tie keyboard selection on the timing grid to one plugin segment. Use separate scales only if each scale is named before comparing traces.

键盘逐段核对插件耗时，异尺度先标出口径。

## Design preservation · 视觉保护

Violet emphasis and hairline cells divide a dark canvas into measurable sections.

Align timings on a shared scale. Select a segment for the plugin and elapsed time, with a textual breakdown below.

**Trade-off** — A single animated total conceals where time was spent.

## Compare like timings

Normalize each build stage against total build time. Let developers inspect the longest stage without losing the relative cost.

Use one timing denominator and expose raw milliseconds. Identify missing spans before computing shares. Keyboard selection of a segment must name the same plugin as its details.

**交互取舍**　以总构建耗时为分母换算各段占比，打开插件明细时保留比例。

## Acceptance

Select the slowest segment by keyboard and verify its plugin and duration match the breakdown.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vite`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect transform** and check for **plugin: styles**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show time shares**. Look for **76.4%**.
3. Use **Use durations** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vite) · [Profile](../../../profiles/developer-tools/vite.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
