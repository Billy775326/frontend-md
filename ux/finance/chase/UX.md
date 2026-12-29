# Chase · Compare account options

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md?plain=1#L498) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md?plain=1#L586)

**给参与者的任务**　同一组样例里，哪种账户有余额门槛？切换选择后你看到的条件属于哪一种？

## 账户方案比较 · User decision

A visitor comparing fictional accounts wants to check the selected minimum before proceeding.

**体验目标**　蓝色用于浏览，绿色申请入口跟随选择，提交前显示对应条件。

## Journey · 操作路径

**试走路径**　查看基础账户门槛，切到 Plus，核对条件，再切回无需最低额的选项。

`Review account minimum` → `Everyday Plus` → `Everyday`

After **Everyday Plus** look for `$500` · After **Everyday** look for `No minimum`.

## Transfer and evaluation · 迁移与验证

Ask someone to compare the same sample amount before and after a Plus revision. Can they identify the changed minimum, distinguish missing terms from no minimum and explain why only the affected review restarts? 请参与者在 Plus 条款变化前后使用同一笔示例金额，观察能否指出变化、分清条款缺失与无门槛，并说明为何只需重新复核受影响的方案。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the green application entry with its selected terms. Browsing another offer in the blue navigation must trigger a fresh terms check. See [selection, comparison and acknowledgment states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/chase/DESIGN.md).

申请紧跟所选条款，换产品后重新核对。

## Design preservation · 视觉保护

Blue navigation and a distinct green account-opening action give browsing and commitment separate roles.

Align conditions across options and place a single application step after selection.

**Trade-off** — Repeating the strongest action beside every condition interrupts comparison.

## Keep conditions with the account

Compare the minimum requirement before opening an application. Retain the selected product and show its threshold again at review.

Read the selected product name again at application entry. If minimums change, require a fresh review. Missing terms must block commitment while comparison remains available.

**交互取舍**　按当前账户类型核对最低余额门槛，切换产品时复核内容跟着更新。

## Recheck the selected offer · 重新核对所选方案

1. Keep a single selection across the comparison and review. Repeat its name and balance condition on entry. Switching products clears the previous acknowledgment and returns to comparison.
2. In the UX edition, compare one example amount against both plans in integer cents. Accept zero through 999999.99 in USD with up to two decimal places. Clear stale differences when editing, retain invalid input and return focus to the field. The calculation is illustrative and does not determine eligibility.
3. Keep a missing Plus minimum distinct from a plan with no minimum. Block Plus review while the amount is unavailable. Keep Everyday available. Restoring the amount allows fresh review.
4. Use Sample terms to change the fictional Plus minimum. Update the comparison and invalidate the affected review, including a previously checked acknowledgment. Preserve an independent Everyday review. Repeated selection of unchanged terms leaves the current review intact.
5. Only explicit acknowledgment enables Finish example. Back or Escape in review clears acknowledgment and returns to the selected entry. Escape in either disclosure closes it and restores focus to its button. Completion stays local and sends no application.

### 中文操作规则

1. 比较与复核共用同一选择，进入复核时再次展示方案名和余额条件。切换产品清除旧确认并返回比较。
2. 体验版按整数美分用同一示例金额比较两种方案。接受 0 到 999999.99 美元，最多两位小数。编辑时清除旧差额，保留无效输入并将焦点送回字段。试算仅作演示，不判断申请资格。
3. 区分 Plus 门槛缺失和无门槛。条款不可用时暂停 Plus 复核，Everyday 仍可选择。恢复后可重新核对。
4. 通过示例条款改变虚构的 Plus 最低余额。同步更新比较结果，清除受影响的复核与勾选，保留独立的 Everyday 复核。重复选中同一条款不清除确认。
5. 明确勾选后才能完成演示。在复核区返回或按 Escape 清除勾选，回到当前方案入口。在任一展开区按 Escape 会收起该区并恢复按钮焦点。演示只在本地完成，不提交申请。

[Example · 示例实现](../../../examples/gallery/chase.js) · [Browser checks · 浏览器验证](../../../tests/chase.mjs)

## Acceptance

Change the chosen account and verify the next step names the new option and its conditions.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#chase`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Everyday Plus** and check for **Plus selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review account minimum**. Look for **Everyday · No minimum**.
3. Use **Close requirements** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-chase) · [Profile](../../../profiles/finance/chase.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
