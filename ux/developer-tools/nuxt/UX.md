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

Ask a maintainer to copy the Nuxt 3 list, change to Nuxt 4 and hand off the result. If they paste the old chart command or confuse unverified support with a known incompatibility, revisit the warning placement. 请维护者复制第三版清单，切换至第四版后交接命令。若仍粘贴旧图表命令，或把缺乏验证当成已知不兼容，应调整警告位置。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Maintain one framework version above the dark module grid. If a module only supports a different major, explain the required version where the command would appear. See [catalogue states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/nuxt/DESIGN.md).

框架版本控制整个目录，跨主版本安装就地说明。

## Design preservation · 视觉保护

Mint accents and fine outlines separate code windows from a dark module catalogue.

Expose version compatibility and maintenance status on each result. Put setup commands in the selected module panel.

**Trade-off** — A logo wall alone makes unsupported modules appear interchangeable.

## Keep commands compatible

Build a single install list from compatible modules. Switching to version 4 must remove the legacy chart from the command and explain why.

Tie command availability to the current framework and runtime. When compatibility is unknown offer documentation instead of installation. Keep disabled reasons visible without hover.

**交互取舍**　按当前框架版本组合可执行命令，切到 4 时移除旧图表模块并保留原因。

## Dashboard upgrade · 仪表盘升级

1. Begin with Nuxt 3 and server rendering. The catalogue uses fictional records. Its sample commands illustrate selection logic and do not install packages. A production integration must read tested package versions, runtime support and actual CLI syntax from maintained sources.
2. In either edition, open a module to inspect its requirements. Recheck the open module whenever the framework or rendering mode changes. Show a command only for a supported combination. Explain the evidence needed for Geo layer, whose compatibility is unknown.
3. In the enhanced edition, start with Image tools and Legacy charts selected. Keep requested modules separate from the compatible subset. Switching to Nuxt 4 holds Legacy charts. Returning to Nuxt 3 restores it only if the reader kept it selected. Apply the same rule to Pointer trail when changing rendering modes.
4. Count eligible and held choices even with the list closed. Expand the list to copy one command in catalogue order. If none qualify, remove Copy and suggest adding a compatible module. Escape closes module details first, then the list, restoring focus to the corresponding control.
5. When the last copied list differs from the current command, warn that it is stale. Leave the clipboard untouched until another copy request. If permission is denied, select the complete command for manual copying. A late copy result belongs to its original command and must never label a replacement as copied.

### 中文操作规则

1. 初始为 Nuxt 3 和服务端渲染。模块与命令均为本地虚构样本，不执行安装。实际项目需从持续维护的来源核对模块版本、运行环境支持和命令语法。
2. 两版都可展开模块查看要求。切换框架或渲染环境时，同步核对已展开模块。只有明确支持时才显示命令。Geo layer 缺乏验证，需说明应补充什么证据。
3. 增强版默认选择图片工具和旧图表。分开保存用户意愿与当前可安装子集。升级到 Nuxt 4 时暂缓旧图表，退回第三版时仅恢复仍被选中的模块。切换渲染方式时对 Pointer trail 使用同样的规则。
4. 收起时仍显示可用及暂缓数量。展开后按目录顺序合成一条命令。无可用项时移除复制入口并提示选择兼容模块。Esc 先收起详情，再关闭清单，焦点依次回到对应入口。
5. 已复制的清单与当前命令不一致时提示过期。用户再次要求复制前不改写剪贴板。权限被拒时选中完整命令供手动复制。迟到的复制结果不得让新命令显示为已复制。

[Module implementation · 模块实现](../../../examples/gallery/nuxt.js) · [Browser checks · 浏览器验证](../../../tests/nuxt.mjs)

## Acceptance

Change the framework version. Incompatible choices lose their install action and explain why.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nuxt`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Nuxt 4** and check for **Needs version 3**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare compatible install**. Look for **image-tools legacy-charts**.
3. Use **Close install list** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nuxt) · [Profile](../../../profiles/developer-tools/nuxt.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
