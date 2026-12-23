# Docker · Select a container image

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md?plain=1#L584) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/docker/DESIGN.md?plain=1#L646)

**容器镜像选择**　深色命令区联动平台和标签，切换架构后核对复制的摘要。

## Design fit

Off-white surfaces frame contrasting dark bands and mono technical text.

Pair platform and tag selectors with a command preview containing the resolved digest.

**Trade-off** — A universal copy command hides architecture differences.

## Prevent incomplete pulls

Inspect the architecture and digest as one pull target. Flag abbreviated digests as previews so the sample cannot be mistaken for a runnable command.

Offer copy only for a full digest tied to a selected platform. Handle missing manifests at the architecture selector. Keep the full command in its own scrollable block.

**交互取舍**　架构和摘要成对核对，切换平台后更新两者，截断摘要只用于预览。

## Acceptance

Switch from one architecture to another and verify the displayed and copied digest change together.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#docker`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **ARM64** and check for **sha256:1f9d**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Inspect target**. Look for **amd64 · 7c23**.
3. Use **Close target** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-docker) · [Profile](../../../profiles/infrastructure/docker.md) · [All UX specs](../../README.md#infrastructure)
