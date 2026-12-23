# Miro · Facilitate a board vote

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L535) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/miro/DESIGN.md?plain=1#L591)

**白板投票主持**　亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#miro`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Move idea B** and check for **now in slot 1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Vote for B**. Look for **B · 5 votes**.
3. Use **Withdraw vote** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-miro) · [Profile](../../../profiles/creative/miro.md) · [All UX specs](../../README.md#creative)
