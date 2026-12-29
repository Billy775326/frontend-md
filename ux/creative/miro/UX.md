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

Ask a participant to locate their original vote after B moves and gains an identical copy. Check whether they withdraw from B, identify the remaining credit and recover from a rejected submission without changing the copy. 请参与者在 B 移动并出现同名副本后找到原票。观察能否从 B 撤票、说出余额，并在提交被拒后保留副本原有票数。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Keep votes remaining in the yellow session bar as the board pans. Duplicating an object should start a fresh vote count even when labels match. See [sticky note and ballot states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/miro/DESIGN.md).

余票固定在会话栏，复制对象不继承票数。

## Design preservation · 视觉保护

Canary yellow stands out naturally from the open white workspace.

Pin a session strip with time and remaining votes. Put vote controls on eligible objects with keyboard alternatives.

**Trade-off** — A detached ballot of object names loses spatial meaning.

## Reconcile vote counts

Tie each ballot to the idea ID. Moving B changes only its slot, while undoing the vote returns exactly one credit.

Check remaining ballots per participant. If concurrent voting exhausts the allowance, revert the pending credit and update both counters. Provide button alternatives to dragging ideas.

**交互取舍**　投票绑定想法 B，移动位置不丢票，撤票时返还一次额度。

## One participant, two credits · 同一参与者的两票

1. Start with one existing vote for A and four for B. A participant may add one vote per ID up to two distinct IDs. Recompute the remaining balance from that set. At zero, keep withdrawals available.
2. Move B or undo the move without touching either tally. Duplicate B once as C with the same copy and zero votes. Move focus to the copy. In the UX edition, use a voted ID on the session strip to focus its withdrawal button.
3. Open the second ballot for the same voter. This local example snapshots the choices inside the page. It models stale input without opening another browser window or connecting to a voting service. The five-minute duration labels the exercise and has no timer.
4. Submit an explicit addition or withdrawal. If it already happened or the last credit was spent, keep the latest choices, refresh the snapshot and explain the conflict. Focus the receipt if the attempted action is now unavailable. Withdraw a vote and resubmit to change the allocation.
5. Close the second ballot with its trigger or Escape within the review area. Keep accepted votes and restore trigger focus. Returning from facilitator notes preserves the board, credits and ballot state.

### 中文操作规则

1. A 有一张已有票，B 有四张。每人每个编号最多投一票，最多选两个不同编号。根据已投编号集合计算余票。余额为零仍可撤票。
2. 移动 B 或撤销移动时保持票数不变。允许将 B 复制一次为同名的 C，票数从零开始，焦点进入副本。体验版可通过会话栏的已投编号定位到对应的撤票按钮。
3. 为同一人打开第二张选票。此本地示例在页面内保存选票快照，模拟过期输入，无需另开浏览器窗口或连接投票服务。五分钟表示练习时长，没有倒计时。
4. 提交明确的投票或撤票意图。若操作已经发生或最后一票已用完，保留最新选择，刷新快照并解释冲突。原按钮失效时聚焦回执。撤回一票再重新提交即可调整分配。
5. 通过入口或在复核区按 Escape 收起第二张选票，保留已生效的投票并恢复入口焦点。从主持人说明返回时保留白板、余额和选票状态。

[Example · 示例实现](../../../examples/gallery/miro.js) · [Browser checks · 浏览器验证](../../../tests/miro.mjs)

## Acceptance

Move an object during voting. Its tally follows it and remaining votes stay accurate.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#miro`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Move idea B** and check for **now in slot 1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Vote for B**. Look for **B · 5 votes**.
3. Use **Withdraw vote** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-miro) · [Profile](../../../profiles/creative/miro.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
