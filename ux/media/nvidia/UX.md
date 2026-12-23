# NVIDIA · Compare benchmark results

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md?plain=1#L456)

**性能基准对比**　黑色标题下用白底对齐性能条，测试条件不同先标差异再比较。

## Design fit

Black chapter headings introduce white detail areas with a sharp green accent.

Use aligned bars for a selected workload. Keep resolution, precision and test setup beside results.

**Trade-off** — A single victory figure obscures differences in test configuration.

## Require comparable conditions

Calculate a frame-rate gap only at matched resolution. Suspend the result while showing why a mixed-resolution ranking would mislead.

Check workload settings as well as resolution. When a run is missing, explain which condition must match. Keep frame-rate labels outside the bars at narrow widths.

**交互取舍**　同分辨率才显示帧率差，切到 4K 后立即撤下旧差值并说明条件不一致。

## Acceptance

Choose two incompatible setups and verify the view flags mismatches before ranking them.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nvidia`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Compare 4K** and check for **Different resolutions**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Calculate FPS gap**. Look for **9 fps**.
3. Use **Hide gap** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nvidia) · [Profile](../../../profiles/media/nvidia.md) · [All UX specs](../../README.md#media)
