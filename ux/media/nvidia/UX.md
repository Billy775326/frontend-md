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

Ask a buyer to compare the 4K runs, then request Ultra detail on Studio B. Watch whether they quote an earlier difference or mistake the missing result for zero. For another renderer, check the scene, sampling method and output precision too.

请选购者比较 4K 结果，再将 Studio B 调到 Ultra。观察是否仍引用之前的差值，或将缺失结果当作零。迁移到其他渲染器时还要核对场景、采样方法和输出精度。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Use the same bar scale only for like-for-like results in UX. Let the analyst choose which resolution to retain. If the workload also varies, require a shared scene before offering a gap. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/nvidia/DESIGN.md).

UX 版只在条件一致时共用性能条刻度。让分析人员决定保留哪一档分辨率。负载可变时，先对齐场景才能计算差值。

## Design preservation · 视觉保护

Black chapter headings introduce white detail areas with a sharp green accent.

Use aligned bars for a selected workload. Keep resolution, precision and test setup beside results.

**Trade-off** — A single victory figure obscures differences in test configuration.

## Require comparable conditions

Calculate a frame-rate gap only at matched resolution. Suspend the result while showing why a mixed-resolution ranking would mislead.

Check workload settings as well as resolution. When a run is missing, explain which condition must match. Keep frame-rate labels outside the bars at narrow widths.

**交互取舍**　同分辨率才显示帧率差，切到 4K 后立即撤下旧差值并说明条件不一致。

## Terrain benchmark · 地形渲染基准

1. Both workstations render the same fictional 60-second FP32 sequence. At 1080p High the readings are 95 and 86 fps. At 4K High they are 52 and 46 fps. Do not use these fixtures as hardware measurements.
2. In UX, calculate the gap on request. Changing only Studio B to 4K removes the 9 fps result and suspends the comparison. Match resolution to restore 1080p or use 4K for both to recalculate the gap as 6 fps.
3. A matched output size alone is insufficient. Studio B has a 67 fps Ultra run at 1080p and no Ultra sample at 4K. Show all differences together. Restore High detail without silently changing the resolution.
4. A paused request can be canceled. After cancellation, matching the settings again leaves the gap hidden. Keep a new calculation unavailable until the two records match.

### 中文操作规则

1. 两台工作站渲染同一段模拟的 60 秒 FP32 序列。1080p High 为 95 和 86 fps，4K High 为 52 和 46 fps。这些数值仅用于演示。
2. UX 版按需计算差值。单独将 Studio B 改为 4K 后，撤下 9 fps 并暂停比较。可以恢复 1080p，也可以统一使用 4K，重新计算为 6 fps。
3. 分辨率相同仍须核对画质。Studio B 的 1080p Ultra 记录为 67 fps，4K Ultra 没有记录。列出全部差异，恢复 High 时保留分辨率。
4. 可以取消暂停中的计算请求。取消后即便条件重新一致也不显示差值。两份记录匹配前不可发起新的计算。

[Example · 示例实现](../../../examples/gallery/nvidia.js) · [Browser checks · 浏览器验证](../../../tests/nvidia.mjs)

## Acceptance

Choose two incompatible setups and verify the view flags mismatches before ranking them.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nvidia`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Compare 4K** and check for **Different resolutions**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Calculate FPS gap**. Look for **9 fps**.
3. Use **Hide gap** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nvidia) · [Profile](../../../profiles/media/nvidia.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
