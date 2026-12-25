# Mintlify · Try an API example

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md?plain=1#L549) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md?plain=1#L606)

**给参与者的任务**　把一个限定返回数量的请求改写为 Python。怎样确认两种语言请求的记录数相同？

## 接口文档试用 · User decision

An integrator porting a request to Python needs the same result limit in both snippets.

**体验目标**　密集文档并列参数与示例，切换语言时保留已填参数。

## Journey · 操作路径

**试走路径**　限制为十条，切到 Python，回 JavaScript，核对参数后恢复默认。

`Limit to 10` → `Python` → `JavaScript` → `Restore 25`

After **Python** look for `10 documents`.

## Transfer and evaluation · 迁移与验证

For SDK samples keep parameters independent of syntax. Compare the request bodies for unexpected default changes.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Switch code languages inside the parameter example. If a binding lacks an option, keep the entered value and identify the unsupported parameter.

语言切换限于示例，不支持的参数保留输入并说明。

## Design preservation · 视觉保护

An atmospheric introduction transitions to dense technical documentation.

Keep parameter definitions beside an editable example and response. Preserve inputs when changing code languages.

**Trade-off** — Opening a separate sandbox loses the documentation context.

## Validate shared parameters

Keep the request limit outside the language switch. Update the displayed parameter and active language snippet from the same value.

Reject an invalid limit beside its input. Keep the last valid code labeled and disable copy until resolved. On phones place the generated example immediately after the field.

**交互取舍**　文档参数与代码示例共用同一数值，切换编程语言时保留已选条数。

## Acceptance

Change the language with a custom parameter and verify the new snippet carries it across.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mintlify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Python** and check for **client.list**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Limit to 10**. Look for **10 documents**.
3. Use **Restore 25** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mintlify) · [Profile](../../../profiles/productivity/mintlify.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
