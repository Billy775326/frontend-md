# Mintlify · Try an API example

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md?plain=1#L549) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mintlify/DESIGN.md?plain=1#L606)

**接口文档试用**　密集文档并列参数与示例，切换语言时保留已填参数。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mintlify`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Python** and check for **client.list**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Limit to 10**. Look for **10 documents**.
3. Use **Restore 25** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mintlify) · [Profile](../../../profiles/productivity/mintlify.md) · [All UX specs](../../README.md#productivity)
