# Hugging Face · Select a model repository

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L678) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/huggingface/DESIGN.md?plain=1#L738)

**给参与者的任务**　同事只说要 atlas。把 field 维护的那一版交给他，他能否准确复现你的选择？

## 模型仓库选型 · User decision

An ML engineer needs a reproducible import for one of two identically named classification models.

**体验目标**　等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。

## Journey · 操作路径

**试走路径**　预览导入，切换到 field 所有者，核对修订，再切回原仓库。

`Preview pinned import` → `field/atlas` → `studio/atlas`

After **field/atlas** look for `b22` · After **studio/atlas** look for `a19`.

## Transfer and evaluation · 迁移与验证

Pin a package registry entry to namespace and digest. A correct model name with the wrong owner still fails the handoff.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Keep the owner in every search result. Copy the tagged reference beside the name, and copy reproducible code inside the import panel. If the team wants future releases, offer a separate choice to follow main. See the [local control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/huggingface/DESIGN.md).

在搜索结果中保留所有者。名称旁复制带标签的引用，导入区复制锁定完整提交号的代码。需要自动跟进更新时才单独提供跟随 main 的选择。

## Design preservation · 视觉保护

Monospaced repository names, compact gray hierarchy and strong black controls favor precise scanning.

Keep namespace, license, task and revision visible together. Pin the revision beside the copy action.

**Trade-off** — Logo-led cards obscure differences between similarly named forks.

## Protect against stale revisions

Disambiguate identical model slugs with a revision-pinned import preview. Refresh owner, revision and license as a unit.

Name the owner in the accessible option label. When revision lookup fails, disable copying for that selection and explain how to retry. Wrap long names at delimiters without altering the value copied.

**交互取舍**　导入预览把所有者和版本绑定，切换同名模型时一起更新许可和引用。

## Compare and hand off · 对照与交接

- Search within the two repositories. Arrow keys move the candidate. Enter chooses it. Escape or an outside click dismisses the list without switching. Keep an unmatched query editable.
- Compare the same support tickets. Keep studio on the left and field on the right, even after switching. For Shipping, the latest samples score 86% and 96% respectively. No overall winner is implied.
- Changing owner restores that owner’s last chosen release. Update the identity, license, scores, files and open code together. Preserve the active view and remove obsolete copy feedback.
- In the baseline, **Use this model** follows main until the user checks **Pin to**. In the UX version, **Preview pinned import** always uses a [full commit hash](https://huggingface.co/docs/huggingface_hub/en/guides/download#download-an-entire-repository). The copy icon beside the title yields a readable tag, which can move. Use **Copy code** to reproduce a snapshot.
- Choosing **Previous** first simulates an unavailable revision for each owner. Hide the stale code and results, block copying and retain the requested identity. **Retry** loads the local record. Choosing the latest release cancels that change. If clipboard access fails, select the exact text for manual copying.

在同一批工单上比较两个仓库，切换后保留各自版本、当前页签和已展开的预览。标题旁复制带标签的短引用，复现实验时用导入区的完整提交号。历史版本首次读取失败时撤下旧代码和分数，允许重试或退回最新版本。剪贴板不可用时选中原文供手动复制。

## Acceptance

Choose two repositories with the same short name and verify the copied reference includes the correct owner and revision.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#huggingface`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **field/atlas** and check for **field/atlas@b22**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview pinned import**. Look for **revision="a19c58be1228f5794d0aba09af0130c39c4cbb2f"**.
3. Use **Close import** to reverse the change. Repeat with the keyboard and on a phone.
4. With **field/atlas** selected, open **b22** and select **Previous**. Verify the old snippet disappears. Retry and copy the code for **b21**, then switch owners twice and check the same commit returns.
5. Compare the copied Python text with the commit on **Files and versions**. All repository IDs, commits and metrics are fictional. The example makes no Hub requests.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-huggingface) · [Profile](../../../profiles/ai/huggingface.md) · [All UX specs](../../README.md#ai)

[Visual states](DESIGN.md) · [Offline controls](../../../tests/huggingface.mjs) · [Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
