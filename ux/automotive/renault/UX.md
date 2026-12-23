# Renault · Build a compatible option set

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L380) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L435)

**选装组合配置**　黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。

## Design fit

A black-and-white base with sharp yellow emphasis gives selected packages a distinct signal.

Show dependencies next to each package and preview any displaced options before accepting a change.

**Trade-off** — Silently deselecting incompatible extras makes the summary unpredictable.

## Protect the current package

Show the conflicting wheel sets before the replacement prompt. Mark the installed set explicitly and let cancellation preserve it.

Before replacing an incompatible wheel set, list additions and removals. Cancel restores the previous configuration. If pricing changes during review require a new confirmation.

**交互取舍**　在确认前对齐两套餐件轮径，明确哪一项会被替换，取消后仍显示原厂运动轮。

## Acceptance

Choose conflicting packages and cancel the replacement. The earlier configuration remains unchanged.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#renault`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Choose touring** and check for **Replace sport wheels?**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare wheel sets**. Look for **Sport · Installed**.
3. Use **Hide comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-renault) · [Profile](../../../profiles/automotive/renault.md) · [All UX specs](../../README.md#automotive)
