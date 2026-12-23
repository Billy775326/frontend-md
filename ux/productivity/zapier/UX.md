# Zapier · Test an automation step

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L369) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/zapier/DESIGN.md?plain=1#L418)

**自动化步骤验证**　暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。

## Design fit

Warm cream sections and coffee-colored text make a sequence easy to divide into readable steps.

Show a sample input, mapping and test result in the selected step. Mark dependent previews stale after upstream edits.

**Trade-off** — One run-all action makes side effects difficult to isolate.

## Invalidate downstream tests

Follow the source field through the mapping before notifying. Mark stale downstream steps and suspend notification until the new mapping passes.

Invalidate sample results only on dependent steps. If retesting fails, keep the corrected mapping and identify the first failed dependency. Show the paused notification state even when steps stack.

**交互取舍**　沿来源字段查看受影响步骤，改字段后旧测试失效，通知等待重测。

## Acceptance

Change an upstream field and verify affected steps require a fresh test before activation.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#zapier`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Change source field** and check for **Retest required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace dependencies**. Look for **Email → Map**.
3. Use **Hide dependency path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-zapier) · [Profile](../../../profiles/productivity/zapier.md) · [All UX specs](../../README.md#productivity)
