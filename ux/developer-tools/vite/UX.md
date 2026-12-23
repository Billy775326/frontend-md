# Vite · Identify a slow build step

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L477) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vite/DESIGN.md?plain=1#L536)

**构建耗时分析**　暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vite`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Inspect transform** and check for **plugin: styles**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show time shares**. Look for **76.4%**.
3. Use **Use durations** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vite) · [Profile](../../../profiles/developer-tools/vite.md) · [All UX specs](../../README.md#developer-tools)
