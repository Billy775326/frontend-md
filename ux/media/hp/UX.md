# HP · Find support for a device

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L479)

**给参与者的任务**　同一系列的两台电脑需要不同驱动。为十四代机器找对软件包并核对系统。

## 设备支持查询 · User decision

A technician needs the driver for a visually similar laptop with a different model number.

**体验目标**　蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。

## Journey · 操作路径

**试走路径**　核对十三代驱动，改选十四代，确认系统和包编号，切回检查旧值。

`Verify package` → `Studio 14` → `Studio 13`

After **Studio 14** look for `14 → 14B` · After **Studio 13** look for `13 → 13A`.

## Transfer and evaluation · 迁移与验证

For peripheral firmware include hardware revision. Ask which package someone would download after switching twice.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Attach the blue lookup action to model and OS together. A detected device may prefill them, but a manual change retires its downloads.

设备和系统共同决定下载，手动换机清空旧结果。

## Design preservation · 视觉保护

White backgrounds and one electric blue signal give a device lookup clear priority.

Accept a model name or identifier, then show the matched product and operating system above relevant resources.

**Trade-off** — A single generic download list mixes incompatible revisions.

## Require an exact match

Tie the package check to model and OS together. Update the package identifier when the model changes so old downloads cannot carry over.

Clear stale download targets as soon as model or OS changes. If no package matches, retain the selection and offer compatible alternatives. Name the model in the download control.

**交互取舍**　型号与系统共同决定驱动包，换机后复核包名，防止沿用旧下载。

## Acceptance

Change the matched model and verify stale downloads clear before new ones appear.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#hp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Studio 14** and check for **Driver 14B**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Verify package**. Look for **13 → 13A**.
3. Use **Close package check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-hp) · [Profile](../../../profiles/media/hp.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
