# Nuxt · Choose a framework module

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md?plain=1#L645) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nuxt/DESIGN.md?plain=1#L702)

**框架模块选择**　暗色模块目录先显示兼容性，改变框架版本后解释不可用项并更新安装命令。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nuxt`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Nuxt 4** and check for **Needs version 3**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Prepare compatible install**. Look for **image-tools legacy-charts**.
3. Use **Close install list** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nuxt) · [Profile](../../../profiles/developer-tools/nuxt.md) · [All UX specs](../../README.md#developer-tools)
