# Chase · Compare account options

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md?plain=1#L498) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/chase/DESIGN.md?plain=1#L586)

**账户方案比较**　蓝色用于浏览，绿色申请入口跟随选择，提交前显示对应条件。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#chase`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Everyday Plus** and check for **Plus selected**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review account minimum**. Look for **Everyday · No minimum**.
3. Use **Close requirements** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-chase) · [Profile](../../../profiles/finance/chase.md) · [All UX specs](../../README.md#finance)
