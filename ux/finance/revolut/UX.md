# Revolut · Switch account balances

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md?plain=1#L421) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md?plain=1#L476)

**给参与者的任务**　正在共享屏幕，请换到旅行账户但别露出任何金额。如何确认没有进错账户？

## 多账户余额切换 · User decision

A traveler sharing a screen needs to switch accounts without disclosing balances or line amounts.

**体验目标**　彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。

## Journey · 操作路径

**试走路径**　隐藏金额，切换欧元旅行账户，回到英镑账户再显示金额。

`Hide amounts` → `Travel · EUR` → `Daily · GBP` → `Reveal amounts`

After **Travel · EUR** look for `••••`.

## Transfer and evaluation · 迁移与验证

Ask a screen sharer to identify the active account and merchant while hiding all amounts. Check the accessibility tree too. Any disclosed amount, including an expanded transaction, invalidates the privacy design. 请共享屏幕的人在隐藏金额时辨认账户和商户，同时检查无障碍树。包括展开流水在内，任何金额泄露都意味着隐私方案需要修改。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Bind the colored account switcher to one balance and activity snapshot. Withhold the prior balance if the new account loads in stages. See [account, activity and masking states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/revolut/DESIGN.md).

余额和流水同属所选账户，分段加载时移除旧余额。

## Design preservation · 视觉保护

Saturated product colors against black offer distinct account surfaces.

Pair each colored selector with a currency code and account label. Update history and balance as one view.

**Trade-off** — Color-only account navigation makes similar accounts hard to tell apart.

## Keep balances private

Offer a discreet balance view while retaining account and currency labels. Keep amounts masked during account changes and restore the active ledger only.

Apply masking to accessible names and transaction rows as well as the summary. During an account switch suppress the prior balance until currency and ledger share an account ID.

**交互取舍**　在公共场合隐藏余额和流水金额，切换账户时继续隐藏，恢复后显示当前币种。

## Screen sharing and late responses · 屏幕共享与迟到响应

1. Select an account by name and currency. In the UX edition hide every rendered amount, including expanded transaction details and accessible names. Keep the mask across account, notes and gallery mode changes. Reveal only on explicit request.
2. Expand one transaction at a time. Escape closes its details and restores focus. Changing accounts clears the expanded row, previous balance and previous transactions together.
3. Match each response to both account ID and request sequence. A delayed response cannot replace the current ledger, even when the user has switched back to the same account. Retry a failed load for the current currency only.
4. Delay next switch holds the simulated response until release. Fail next switch replaces that pending choice for the next switch. The mask covers screen output for this trial. A reset or reload starts a fresh trial with visible fictional values.

### 中文操作规则

1. 用账户名和币种选择账户。体验版隐藏所有渲染金额，包括已展开的流水详情和无障碍名称。切换账户、查看备注和切换图库模式时保持隐藏，仅明确要求后显示。
2. 同时只展开一条流水。按 Escape 关闭详情并恢复焦点。切换账户时一并清除已展开项、旧余额和旧流水。
3. 同时按账户编号和请求序号核对响应。即使切回同一账户，迟到响应也不能替换当前流水。加载失败仅重试当前币种。
4. 延迟选项会暂存下一次模拟响应，直至手动释放。失败选项与延迟选项互斥。隐藏仅适用于本次试验的屏幕输出，重置或重新加载后以可见的虚构金额开始新试验。

[Example · 示例实现](../../../examples/gallery/revolut.js) · [Browser checks · 浏览器验证](../../../tests/revolut.mjs)

## Acceptance

Switch rapidly between two accounts and delay the first response. Its history cannot replace the second.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#revolut`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Travel · EUR** and check for **€820.00**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Hide amounts**. Look for **••••**.
3. Use **Reveal amounts** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-revolut) · [Profile](../../../profiles/finance/revolut.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
