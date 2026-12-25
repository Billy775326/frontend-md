# Lovable · Turn a brief into a prototype

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md?plain=1#L173) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/lovable/DESIGN.md?plain=1#L78)

**给参与者的任务**　想借一个园艺示例了解生成结果，但最后仍做自己的项目。怎样确认样例没有混进原方案？

## 需求转原型 · User decision

A first-time builder needs an example of a good brief without sacrificing a half-written idea.

**体验目标**　暖色画布先收集简短想法，生成前确认提纲，试用样例后可找回自己的输入。

## Journey · 操作路径

**试走路径**　试用园艺样例并查看提纲，回到自己的需求，核对提纲随之恢复。

`Try a sample` → `Review outline` → `Return to editing` → `Back to my brief` → `Review outline`

After **Review outline** look for `Planting dates` · After **Review outline** look for `Reading list`.

## Transfer and evaluation · 迁移与验证

For resume templates separate example content from the candidate’s saved details. Check for leaked sample items in the final outline.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Treat a sample in the warm prompt area as a reversible preview. Ask before replacing an outline that the author has already edited.

示例可撤回，覆盖手改提纲前先确认。

## Design preservation · 视觉保护

A warm parchment ground softens the entry into an unfamiliar creation tool.

Start with a short brief and optional examples. Let a person inspect a proposed outline before generating screens.

**Trade-off** — A mandatory configuration wizard demands decisions before the idea is clear.

## Separate examples from drafts

Let the author inspect the plan in a quiet reading view before generating. Keep the sample separate from the editable personal brief.

Keep personal input and the sample outline in distinct buffers. Never submit a sample from a preview click. On generation failure return to the same editable brief with its outline.

**交互取舍**　生成前单独检查提纲，示例和自己的方案使用不同清单，关闭后继续编辑原草稿。

## Acceptance

Try a sample, return to the original brief and confirm personal edits were preserved.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#lovable`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Try a sample** and check for **Sample outline**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review outline**. Look for **1 · Reading list**.
3. Use **Return to editing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-lovable) · [Profile](../../../profiles/developer-tools/lovable.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
