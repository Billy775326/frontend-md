# Miro · Facilitate a board vote

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L535) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L591)

**给参与者的任务**　给想法 B 一票，再把它移到首位。收回一票以后，A 和 B 各有几票？

## 白板投票主持 · User decision

A workshop host needs a vote to follow an idea even after cards trade places.

**体验目标**　亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。

## Journey · 操作路径

**试走路径**　投给 B，移到第一格，撤回一票再还原布局，核对票没有留在位置上。

`Vote for B` → `Move idea B` → `Withdraw vote` → `Undo move`

After **Move idea B** look for `B · 5 votes` · After **Withdraw vote** look for `B · 4 votes`.

## Transfer and evaluation · 迁移与验证

For priority boards identify the proposal separately from its rank. Count votes assigned to A by mistake.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Keep votes remaining in the yellow session bar as the board pans. Duplicating an object should start a fresh vote count even when labels match.

余票固定在会话栏，复制对象不继承票数。

## Design preservation · 视觉保护

Canary yellow stands out naturally from the open white workspace.

Pin a session strip with time and remaining votes. Put vote controls on eligible objects with keyboard alternatives.

**Trade-off** — A detached ballot of object names loses spatial meaning.

## Reconcile vote counts

Tie each ballot to the idea ID. Moving B changes only its slot, while undoing the vote returns exactly one credit.

Check remaining ballots per participant. If concurrent voting exhausts the allowance, revert the pending credit and update both counters. Provide button alternatives to dragging ideas.

**交互取舍**　投票绑定想法 B，移动位置不丢票，撤票时返还一次额度。

## Acceptance

Move an object during voting. Its tally follows it and remaining votes stay accurate.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#miro`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Move idea B** and check for **now in slot 1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Vote for B**. Look for **B · 5 votes**.
3. Use **Withdraw vote** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-miro) · [Profile](../../../profiles/creative/miro.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
