# Renault · Build a compatible option set

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L380) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/renault/DESIGN.md?plain=1#L435)

**给参与者的任务**　想试旅行套件，但暂不更换现有轮组。取消这次尝试后车上装的是哪套？

## 选装组合配置 · User decision

A configurator user needs to understand what the touring package would replace before committing.

**体验目标**　黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。

## Journey · 操作路径

**试走路径**　选择旅行套件，比较轮组，取消替换后检查运动轮组仍在。

`Choose touring` → `Compare wheel sets` → `Cancel replacement`

After **Compare wheel sets** look for `Sport · Installed` · After **Cancel replacement** look for `Sport`.

## Transfer and evaluation · 迁移与验证

For hardware bundles identify incompatible parts before changing the basket. Ask which set is installed and which was proposed.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Show the replacement beside the yellow package selection before changing it. If several packages conflict, review the entire removal list together.

黄色选项旁预告替换，多项冲突集中核对移除范围。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#renault`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Choose touring** and check for **Replace sport wheels?**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare wheel sets**. Look for **Sport · Installed**.
3. Use **Hide comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-renault) · [Profile](../../../profiles/automotive/renault.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
