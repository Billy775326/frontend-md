# Nuxt · Choose a framework module

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md)

**框架模块选择** — 暗色模块目录先显示兼容性，改变框架版本后解释不可用项并更新安装命令。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L253) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L89)

[UX.md · 体验设计与取舍](../../ux/developer-tools/nuxt/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L116)

A maintainer upgrading a site must omit incompatible modules from the install command.

**给参与者的任务**　项目要升级到第四版。哪些模块能一起安装，哪个需要暂缓？给出可以交给维护者的命令。

**试走路径**　整理可安装模块，换到第四版，核对旧图表为何缺席，再退回。

Both images follow **Nuxt 4**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L78)　`Prepare compatible install` → `Nuxt 4` → `Nuxt 3`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Nuxt · DESIGN.md](../../docs/gallery/nuxt-design.png)](../../docs/gallery/nuxt-design.png) | [![Nuxt · DESIGN.md + UX.md](../../docs/gallery/nuxt-design-ux.png)](../../docs/gallery/nuxt-design-ux.png) |

**UX.md**　`Prepare compatible install` → `image-tools legacy-charts`　·　Undo / 返回　`Close install list`

Build a single install list from compatible modules. Switching to version 4 must remove the legacy chart from the command and explain why. 按当前框架版本组合可执行命令，切到 4 时移除旧图表模块并保留原因。

**Try · 试一试**　`Nuxt 4` → `Needs version 3`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-nuxt)

<!-- gallery:end -->

## Visual evidence

Mint accents and fine outlines separate code windows from a dark module catalogue.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md?plain=1#L645) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md?plain=1#L702)

## Proposed interaction

Expose version compatibility and maintenance status on each result. Put setup commands in the selected module panel.

## Trade-off

A logo wall alone makes unsupported modules appear interchangeable.

## Acceptance case

Change the framework version. Incompatible choices lose their install action and explain why.
