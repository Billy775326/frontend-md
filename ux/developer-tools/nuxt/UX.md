# Nuxt · Choose a framework module

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md?plain=1#L645) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md?plain=1#L702)

**给参与者的任务**　项目要升级到第四版。哪些模块能一起安装，哪个需要暂缓？给出可以交给维护者的命令。

## 框架模块选择 · User decision

A maintainer upgrading a site must omit incompatible modules from the install command.

**体验目标**　暗色模块目录先显示兼容性，改变框架版本后解释不可用项并更新安装命令。

## Journey · 操作路径

**试走路径**　整理可安装模块，换到第四版，核对旧图表为何缺席，再退回。

`Prepare compatible install` → `Nuxt 4` → `Nuxt 3`

After **Nuxt 4** look for `Needs version 3` · After **Nuxt 3** look for `legacy-charts`.

## Transfer and evaluation · 迁移与验证

For extensions match host major versions. Flag any attempt to paste the legacy package into a version four install.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Maintain one framework version above the dark module grid. If a module only supports a different major, explain that route beside its install command.

框架版本控制整个目录，跨主版本安装就地说明。

## Design preservation · 视觉保护

Mint accents and fine outlines separate code windows from a dark module catalogue.

Expose version compatibility and maintenance status on each result. Put setup commands in the selected module panel.

**Trade-off** — A logo wall alone makes unsupported modules appear interchangeable.

## Keep commands compatible

Build a single install list from compatible modules. Switching to version 4 must remove the legacy chart from the command and explain why.

Tie command availability to the current framework and runtime. When compatibility is unknown offer documentation instead of installation. Keep disabled reasons visible without hover.

**交互取舍**　按当前框架版本组合可执行命令，切到 4 时移除旧图表模块并保留原因。

## Acceptance

Change the framework version. Incompatible choices lose their install action and explain why.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nuxt`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Nuxt 4** and check for **Needs version 3**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare compatible install**. Look for **image-tools legacy-charts**.
3. Use **Close install list** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nuxt) · [Profile](../../../profiles/developer-tools/nuxt.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
