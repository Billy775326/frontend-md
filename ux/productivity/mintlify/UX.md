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

Ask an integrator to request 17 documents and port the call from JavaScript to Python. Check the copied argument and the response count independently. If the bindings support different parameters, identify the unsupported option before offering copy.

请集成人员请求 17 条记录并将调用从 JavaScript 改为 Python。分别核对复制出的参数与响应条数。若两种绑定支持的参数不同，先指出不支持的选项再提供复制。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Switch code languages inside the parameter example. If a binding lacks an option, keep the entered value and identify the unsupported parameter. See [parameter and code states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/mintlify/DESIGN.md).

语言切换限于示例，不支持的参数保留输入并说明。

## Design preservation · 视觉保护

An atmospheric introduction transitions to dense technical documentation.

Keep parameter definitions beside an editable example and response. Preserve inputs when changing code languages.

**Trade-off** — Opening a separate sandbox loses the documentation context.

## Validate shared parameters

Keep the request limit outside the language switch. Update the displayed parameter and active language snippet from the same value.

Reject an invalid limit beside its input. Keep the last valid code labeled and disable copy until resolved. On phones place the generated example immediately after the field.

**交互取舍**　文档参数与代码示例共用同一数值，切换编程语言时保留已选条数。

## One parameter across two clients · 两种客户端共用一个参数

1. Keep raw input separate from the last valid integer. Accept 1–50 without leading zeros. Switching language by button or arrow key preserves input. In the UX edition show both argument forms and the shared request path.
2. Invalid input keeps the last valid example visible and labeled in either language. Disable copy and execution. Correcting the field updates the example without running it. The UX preset changes the value to 10 and offers a return to 25.
3. Run against 50 local files. A limit change marks the previous response with its original limit. Switching only the language leaves the response valid. A new run replaces the data and returns the response to the top.
4. Copy only the selected snippet. If clipboard access fails, select the code for manual copying. A late result for a previous example must not confirm the current one.

### 中文操作规则

1. 原始输入与上一次有效整数分开保存。接受 1 至 50，不含前导零。按按钮或左右方向键切换语言时保留输入。体验版同时展示两种参数写法与共同请求路径。
2. 输入无效时，两种语言均保留并标注上一次有效示例，禁用复制和执行。修正后更新示例，不自动执行。体验版预设将值改为 10，随后可恢复到 25。
3. 对 50 条本地文件记录执行查询。改变限制后标注旧响应及其原始限制。只切换语言时响应仍然有效。重新运行替换数据，响应区回到顶部。
4. 只复制当前语言代码。剪贴板不可用时选中代码供手动复制。旧示例迟到的复制结果不得确认当前示例。

[Example · 示例实现](../../../examples/gallery/mintlify.js) · [Browser checks · 浏览器验证](../../../tests/mintlify.mjs)

## Acceptance

Change the language with a custom parameter and verify the new snippet carries it across.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mintlify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Python** and check for **client.list**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Limit to 10**. Look for **10 documents**.
3. Use **Restore 25** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mintlify) · [Profile](../../../profiles/productivity/mintlify.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
