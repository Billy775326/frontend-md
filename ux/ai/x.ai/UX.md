# xAI · Read model release notes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md?plain=1#L318) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md?plain=1#L365)

**给参与者的任务**　现有客户端只接受字符串。能否原样升级？请用返回内容解释判断。

## 模型版本变更阅读 · User decision

A client maintainer needs to know whether a string parser can survive an API upgrade.

**体验目标**　深色页面用描边选项切换版本，兼容性说明紧跟变化项，便于核对迁移影响。

## Journey · 操作路径

**试走路径**　在旧版试跑字符串客户端，切换新版核对结构化返回，再切回旧版。

`Test string client` → `v2.1` → `v2.0`

After **v2.1** look for `Structured replies` · After **v2.0** look for `String accepted`.

## Transfer and evaluation · 迁移与验证

Ask which release the unmodified clients can read, then request a safe path to the other release. Watch for a reviewer who assumes a successful local trial has upgraded both clients. Test a real deployment against actual client versions and recorded payloads.

请评审者指出现有客户端能读取哪一版，并说明升级路径。观察是否误以为本地试验通过就已经更新两端。真实升级需另用实际客户端版本和响应记录验证。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep the version outline and migration notes in one reading order. Comparing two breaking changes warrants a side-by-side diff with both version names. See [release controls](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/x.ai/DESIGN.md).

切版本就近看迁移说明，跨版本核对改用双列差异。

## Design preservation · 视觉保护

Outlined light pills sit on near-black pages with sparse dusk accents and geometric headings.

Use a version selector above a compact change summary. Put compatibility notes beside the affected feature and link to the prior version.

**Trade-off** — A separate promotional page per version obscures migration differences.

## Evaluate migration impact

Put a parser check directly below the response sample. Re-evaluate the same string client on each release so a breaking shape is easy to spot.

Show the prior and proposed response shapes with the release date. If a sample fails validation mark the affected clients and keep the old selection. Wrap the migration note separately from scrollable JSON.

**交互取舍**　切换版本时拿同一旧客户端检查返回值，指出从字符串变成对象的具体影响。

## Client compatibility · 客户端兼容性

1. The two release dates, response shapes and clients belong to a fictional migration. Switch the date, response and download together. Each release is one button in a group with a single Tab stop. Left and right wrap, Home and End select the first and last versions.
2. The enhanced view evaluates the unchanged string reader against each original response. A trial starts with the selected sample and accepts edited JSON as data. Keep a draft for each version. **Save original** always downloads that version’s unmodified response.
3. Distinguish malformed JSON from a valid object the reader cannot handle. Keep the selected release, draft and parser choice. The optional adapter reads a top-level string or a string at result.text. Reject null, missing fields and other types. An empty string is a valid string.
4. Closing the check or pressing Escape restores focus to its trigger. Returning to the check resumes the current draft. Restore sample resets only this version and focuses its input. The adapter applies across releases so the user can check backward compatibility. The example never modifies a client or calls an external service.

1. 日期、响应和两端客户端均为虚构的迁移案例。选择版本时同步切换日期、示例与下载内容。版本组只有一个 Tab 停靠点，左右键循环，Home 和 End 选择首尾。
2. 体验版先用原始响应判断旧解析器是否兼容。试验时仅将输入当作 JSON 数据，每版草稿独立保留。下载始终提供所选版本的原始样本。
3. 区分语法错误和合法数据的类型不匹配。保留版本、草稿和读取方式。兼容模式接受顶层字符串或 result.text 字符串，拒绝空值、字段缺失和其他类型。空字符串仍是有效字符串。
4. 关闭试验或按 Esc 后焦点回到入口。再次打开保留草稿，恢复样本只重置当前版本并聚焦输入框。兼容选项跨版本保留，便于验证向后兼容。示例不修改客户端，也不调用外部服务。

## Acceptance

Switch versions on a narrow screen. The release date, selected version and relevant changes update together.

Start with v2.0 and switch to v2.1 while the test is open. Verify a type mismatch, enable the adapter and expect the same message. Break the JSON, return to v2.0, then return to the invalid draft and recover it. Check both downloaded files. See [browser checks](../../../tests/xai.mjs).

打开试验，从 v2.0 切换至 v2.1，确认出现类型不匹配。开启兼容选项后应读出相同内容。故意破坏 JSON，切回旧版，再回到错误草稿并恢复，分别检查两个下载文件。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#x.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **v2.1** and check for **March 18**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Test string client**. Look for **String accepted**.
3. Use **Close client check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-x-ai) · [Profile](../../../profiles/ai/x.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
