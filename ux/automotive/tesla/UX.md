# Tesla · Resume a vehicle configuration

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L160) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/tesla/DESIGN.md?plain=1#L83)

**给参与者的任务**　改成红色车漆，保留原先的座位和续航选择。哪些后续步骤需要重选？

## 车辆配置续选 · User decision

A shopper revisiting paint wants to retain the compatible cabin and range choices.

**体验目标**　全屏展台固定简短摘要，回到首步修改后保留兼容的后续选择。

## Journey · 操作路径

**试走路径**　回到外观步骤，查看配置单，选红色，再核对座位和续航版本。

`Edit finish` → `Review selections` → `Use red`

After **Review selections** look for `Cabin · Five seats` · After **Use red** look for `Five seats`.

## Transfer and evaluation · 迁移与验证

For a custom computer, change a finish after selecting a non-default memory size. Verify the memory choice survives. Repeating only with defaults can hide a reset.

定制电脑时可先选非默认内存，再换外观。核对内存是否保留。只用默认值测试可能漏掉重置问题。

## Control choice and limits · 控件与适用边界

[Persistent summary · 常驻摘要](../../../patterns/navigation/topbar.md)　Use one receipt with direct links back to the three completed steps. Revalidate price and availability separately before an actual order. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/automotive/tesla/DESIGN.md).

用一份配置单直接返回三个已选步骤。真实下单前需另行核价和确认可用性。

## Design preservation · 视觉保护

A full-viewport showroom image and sparse interface keep focus on one configuration step.

Anchor a compact summary beside the next step. Provide direct links back to earlier choices without restarting.

**Trade-off** — A single forward-only sequence makes late corrections expensive.

## Change one build step

Keep a compact build receipt within reach of the paint step. Refresh only the changed finish on confirmation and retain seating and range.

Track compatibility by option ID. A paint change must preserve seating and range when possible. Identify any required resets before applying them and return to the edited step on failure.

**交互取舍**　选漆时可以随时核对配置单，确认后只更新车漆，座位和续航保持原选项。

## Revise one choice · 单项修改

1. Start with five seats, long range and graphite. Opening a step shows the proposed change alongside the two retained options. The receipt always reports committed choices.
2. Select a receipt row to revisit its step. Apply only that field or press Escape to keep the earlier build. Return focus to that row, or the corresponding edit button if the receipt is closed.
3. In this fictional configuration, seven seats require long range. Block the incompatible choice, name the dependency and offer to review it. Never silently reset the cabin or range. Paint is independent.

### 中文操作规则

1. 初始为五座、长续航、石墨色。展开步骤后同时显示拟改项与两项保留内容。配置单始终显示已确认的值。
2. 选择配置单中的一行可回到相应步骤。只应用当前项，或按 Escape 保留原配置。焦点回到原行，若配置单已关闭则回到对应的编辑按钮。
3. 模拟规则要求七座搭配长续航。阻止不兼容选择，说明依赖并提供复核入口。座位与续航不得静默重置。漆色独立。

[Example · 示例实现](../../../examples/gallery/tesla.js) · [Browser checks · 浏览器验证](../../../tests/tesla.mjs)

## Acceptance

Return to the first choice from review, change it and verify compatible later options survive.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#tesla`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Edit finish** and check for **Finish options**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review selections**. Look for **Cabin · Five seats**.
3. Use **Close receipt** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-tesla) · [Profile](../../../profiles/automotive/tesla.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
