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

In an event schema migration use a representative consumer. Ask which field breaks parsing before approving the upgrade.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Keep the version outline and migration notes in one reading order. Comparing two breaking changes warrants a side-by-side diff with both version names.

切版本就近看迁移说明，跨版本核对改用双列差异。

## Design preservation · 视觉保护

Outlined light pills sit on near-black pages with sparse dusk accents and geometric headings.

Use a version selector above a compact change summary. Put compatibility notes beside the affected feature and link to the prior version.

**Trade-off** — A separate promotional page per version obscures migration differences.

## Evaluate migration impact

Put a parser check directly below the response sample. Re-evaluate the same string client on each release so a breaking shape is easy to spot.

Show the prior and proposed response shapes with the release date. If a sample fails validation mark the affected clients and keep the old selection. Wrap the migration note separately from scrollable JSON.

**交互取舍**　切换版本时拿同一旧客户端检查返回值，指出从字符串变成对象的具体影响。

## Acceptance

Switch versions on a narrow screen. The release date, selected version and relevant changes update together.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#x.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **v2.1** and check for **March 18**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Test string client**. Look for **String accepted**.
3. Use **Close client check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-x-ai) · [Profile](../../../profiles/ai/x.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
