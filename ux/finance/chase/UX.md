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

For subscription tiers keep conditions bound to the plan. Ask which selection carries a minimum without suggesting enrollment.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the green application entry with its selected terms. Browsing another offer in the blue navigation must trigger a fresh terms check.

申请紧跟所选条款，换产品后重新核对。

## Design preservation · 视觉保护

Blue navigation and a distinct green account-opening action give browsing and commitment separate roles.

Align conditions across options and place a single application step after selection.

**Trade-off** — Repeating the strongest action beside every condition interrupts comparison.

## Keep conditions with the account

Compare the minimum requirement before opening an application. Retain the selected product and show its threshold again at review.

Read the selected product name again at application entry. If minimums change, require a fresh review. Missing terms must block commitment while comparison remains available.

**交互取舍**　按当前账户类型核对最低余额门槛，切换产品时复核内容跟着更新。

## Acceptance

Change the chosen account and verify the next step names the new option and its conditions.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#chase`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Everyday Plus** and check for **Plus selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review account minimum**. Look for **Everyday · No minimum**.
3. Use **Close requirements** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-chase) · [Profile](../../../profiles/finance/chase.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
