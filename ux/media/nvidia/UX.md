# NVIDIA · Compare benchmark results

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nvidia/DESIGN.md?plain=1#L456)

**给参与者的任务**　现在可以用帧率直接判断哪台设备更快吗？请找出需要对齐的测试条件。

## 性能基准对比 · User decision

A workstation buyer wants to compare frame rates without rewarding a lower resolution.

**体验目标**　黑色标题下用白底对齐性能条，测试条件不同先标差异再比较。

## Journey · 操作路径

**试走路径**　先算差距，切换到不同分辨率，确认排名暂停，再恢复相同条件。

`Calculate FPS gap` → `Compare 4K` → `Match resolution`

After **Compare 4K** look for `Different resolutions` · After **Match resolution** look for `9 fps`.

## Transfer and evaluation · 迁移与验证

For rendering benchmarks require equal quality presets. Count attempted rankings under unmatched conditions.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep test conditions beside the bar labels on white. A different test resolution calls for separate groups before reporting a speed ratio.

性能条旁保留测试条件，分辨率不同先分组。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nvidia`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Compare 4K** and check for **Different resolutions**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Calculate FPS gap**. Look for **9 fps**.
3. Use **Hide gap** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nvidia) · [Profile](../../../profiles/media/nvidia.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
