# Docker · Select a container image

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md?plain=1#L584) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md?plain=1#L646)

**给参与者的任务**　换到 ARM 设备后要重新准备镜像。你怎样确认当前命令和摘要对应这台设备？

## 容器镜像选择 · User decision

A developer pulling a sample image for an ARM laptop needs its matching immutable digest.

**体验目标**　深色命令区联动平台和标签，切换架构后核对复制的摘要。

## Journey · 操作路径

**试走路径**　先核对目标架构，切到 ARM64，再回 AMD64，检查摘要和命令始终对应。

`Inspect target` → `ARM64` → `AMD64`

After **ARM64** look for `1f9d` · After **AMD64** look for `7c23`.

## Transfer and evaluation · 迁移与验证

Ask for the ARM laptop command after switching tags. Compare the clipboard with the complete visible reference. Check whether anyone tries to use an abbreviated preview or assumes that a previous copy changed with the selector. 请参与者切换标签后准备 ARM 笔记本命令。核对剪贴板与完整镜像引用，观察是否会误用截短预览或以为先前复制的内容也随选择改变。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Let platform and tag own one dark copy block. A digest pinned to another architecture must disappear while its replacement resolves. See [image selection states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/docker/DESIGN.md).

架构或标签变化时先撤下旧摘要再换命令。

## Design preservation · 视觉保护

Off-white surfaces frame contrasting dark bands and mono technical text.

Pair platform and tag selectors with a command preview containing the resolved digest.

**Trade-off** — A universal copy command hides architecture differences.

## Prevent incomplete pulls

Inspect the architecture and digest as one pull target. Flag abbreviated digests as previews so the sample cannot be mistaken for a runnable command.

Offer copy only for a full digest tied to a selected platform. Handle missing manifests at the architecture selector. Keep the full command in its own scrollable block.

**交互取舍**　架构和摘要成对核对，切换平台后更新两者，截断摘要只用于预览。

## Match a pull target · 核对拉取目标

1. Choose one tag and one Linux architecture. Use Left, Right, Home or End inside each choice group. The enhanced version compares the selection with the sample ARM laptop and offers a direct switch. It does not detect the host machine.
2. Resolve both values together from a local manifest. Replacing either choice removes the old command and copy result. Production lookups must also hide the previous digest while waiting and ignore stale responses.
3. Both architectures have full sample digests on v4. On v3 only AMD64 is available. The edge tag contains prefixes only. Omit the command and disable copy for both missing and partial values. Recover to v4 without changing architecture.
4. Inspect target compares the full reference with its compact fingerprint. Escape closes the inspector. Copy the exact single line even when it wraps. While copying, prevent overlapping writes. If the selection changes, attribute completion to the original target. On denial select the command for manual copying.
5. The example registry uses the reserved .invalid domain. All values are fictional. No image is fetched, pulled or executed.

### 中文操作规则

1. 选择一个标签与一种 Linux 架构。各选择组内支持左右方向键、Home 和 End。增强版对照示例 ARM 笔记本，提供直接切换入口，不探测本机架构。
2. 按标签与架构一起查找本地清单。改变任一选择都撤下旧命令和已有复制反馈。生产环境等待网络响应时也应隐藏旧摘要，忽略过期响应。
3. v4 为两种架构提供完整示例摘要，v3 仅支持 AMD64，edge 仅有前缀。清单缺失或摘要不完整时移除命令并禁用复制。恢复 v4 时保持架构。
4. 展开目标可对照摘要缩写与完整引用，按 Esc 收起。视觉换行不改变复制出的单行命令。复制期间禁止重叠写入。中途切换时应注明完成的是原目标。权限被拒则选中命令以便手动复制。
5. 示例仓库使用保留域名 .invalid，所有记录为虚构值。页面不会获取、拉取或运行镜像。

[Example · 示例实现](../../../examples/gallery/docker.js) · [Browser checks · 浏览器验证](../../../tests/docker.mjs)

## Acceptance

Switch from one architecture to another and verify the displayed and copied digest change together.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#docker`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **ARM64** and check for **sha256:1f9d**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Inspect target**. Look for **amd64 · 7c23**.
3. Use **Close target** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-docker) · [Profile](../../../profiles/infrastructure/docker.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
