# monday.com · Update work status inline

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L455) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/monday/DESIGN.md?plain=1#L530)

**工作状态快速更新**　多色状态格直接切换并显示文字，保存失败只还原对应行。

## Design fit

Multiple status colors coexist with a distinct indigo action accent.

Put a labeled status picker directly in the status cell. Announce the result and restore the old value on rejection.

**Trade-off** — A full editor for each routine change slows sequential updates.

## Scope write failures

Rehearse a failed status save only on Preview. Restore that cell and keep the other owner and status untouched, then allow retry.

Announce saving on the affected cell. On failure restore its previous value, keep retry attached to that row and leave other rows editable. Communicate status with words as well as color.

**交互取舍**　模拟单行保存失败，恢复原状态并保留重试，另一行无需回滚。

## Acceptance

Change two rows and reject the second. Only its previous status returns.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#monday`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Mark ready** and check for **Preview · Ready**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Simulate save failure**. Look for **Preview unchanged**.
3. Use **Retry editing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-monday) · [Profile](../../../profiles/productivity/monday.md) · [All UX specs](../../README.md#productivity)
