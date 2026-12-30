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

Ask a technician to start with Studio 13 on OS 4, then inspect ST-140 without changing the OS. Watch for an attempt to reuse 13L or change the system without checking the machine. For firmware include board revision in the match.

从运行 OS 4 的 Studio 13 开始，保持系统不变，改查 ST-140。观察技术人员是否误用 13L，或未经核实就改选系统。迁移到固件场景时，匹配条件还要包含主板版本。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Keep both models and both systems visible. The number on the chassis is an alternative way to identify the same machine. For a large inventory add a searchable model list and retain the exact identifier. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/hp/DESIGN.md).

型号和系统各只有两项，直接并列。机身编号是确认同一设备的另一种方式。面对大量设备时用可搜索列表，并保留准确编号。

## Design preservation · 视觉保护

White backgrounds and one electric blue signal give a device lookup clear priority.

Accept a model name or identifier, then show the matched product and operating system above relevant resources.

**Trade-off** — A single generic download list mixes incompatible revisions.

## Require an exact match

Tie the package check to model and OS together. Update the package identifier when the model changes so old downloads cannot carry over.

Clear stale download targets as soon as model or OS changes. If no package matches, retain the selection and offer compatible alternatives. Name the model in the download control.

**交互取舍**　型号与系统共同决定驱动包，换机后复核包名，防止沿用旧下载。

## Notebook lookup · 笔记本驱动查询

1. Select a model without changing the installed OS. Studio 13 uses 13A on OS 5 and 13L on OS 4. Studio 14 has only 14B on OS 5. Retire any earlier file request on a new selection.
2. In UX, the first edit to the product number removes the previous model selection, package and export. Accept ST-130 and ST-140 after trimming spaces and normalizing case. Keep an unknown value and its error through an OS change. Let the technician correct it or choose a model directly.
3. Keep an open package check in sync. On Studio 14 with OS 4 show no match. Offer a deliberate check for OS 5 while retaining Studio 14. This changes only the lookup.
4. Export a text list with the selected model, product number, OS and driver. Report the requested filename. Opening or closing the check preserves the request. No device detection, software installation or download completion is implied.

### 中文操作规则

1. 换机时保留已选系统。Studio 13 在 OS 5 对应 13A，在 OS 4 对应 13L。Studio 14 仅在 OS 5 对应 14B。重新选择时清除旧文件请求。
2. 在 UX 版，开始修改编号即撤下旧型号选中态、驱动和导出入口。去掉首尾空格并统一大小写后接受 ST-130 和 ST-140。编号无效时保留原值及错误，换系统仍保留，允许修正或直接选机型。
3. 展开的核对区同步显示当前匹配结果。Studio 14 配 OS 4 时明确无匹配。保留型号，允许主动改查 OS 5，仅改变查询条件。
4. 文本清单包含型号、编号、系统及驱动。反馈显示已请求的文件名，收放核对区不清除记录。示例不检测设备、不安装软件，也不声称已完成下载。

[Example · 示例实现](../../../examples/gallery/hp.js) · [Browser checks · 浏览器验证](../../../tests/hp.mjs)

## Acceptance

Change the matched model and verify stale downloads clear before new ones appear.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#hp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Studio 14** and check for **Driver 14B**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Verify package**. Look for **13 → 13A**.
3. Use **Close package check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-hp) · [Profile](../../../profiles/media/hp.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
