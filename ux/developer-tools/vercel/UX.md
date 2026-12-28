# Vercel · Compare preview deployments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L489) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vercel/DESIGN.md?plain=1#L579)

**给参与者的任务**　想核对上一个导航修复，又不能影响访客。此刻访客看到的提交和你查看的是同一个吗？

## 预览环境比对 · User decision

A deployer needs to inspect a prior preview without changing the live commit.

**体验目标**　黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。

## Journey · 操作路径

**试走路径**　打开之前的构建并核对环境差异，退出预览后确认线上提交未变。

`Inspect previous` → `Compare environments` → `Close environment diff` → `Close preview`

After **Compare environments** look for `Live · a15d`.

## Transfer and evaluation · 迁移与验证

Ask which build restores Saved without adding Search. While the reviewer is preparing the plan, change production and ask which link would disappear. If they miss Guides, move the removal next to the destination. 请参与者找出只恢复 Saved、没有增加 Search 的构建。准备计划时变更生产版本，请其指出哪个入口会消失。若遗漏 Guides，应将移除提示放到目标旁。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep promotion outside the black-and-white preview link. Reconfirm the destination when the selected build changes before launch. See [environment states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/vercel/DESIGN.md).

预览独立于上线，切换构建后重新确认目标环境。

## Design preservation · 视觉保护

A monochrome structure gives strong hierarchy to environment labels with limited gradient emphasis.

Keep branch, commit and destination beside each preview link. Isolate promotion behind a target review.

**Trade-off** — Identical preview and promotion buttons invite mistakes between environments.

## Keep environments separate

Compare preview and production identifiers before requesting promotion. Keep the live target explicit even while inspecting a previous build.

Show source and destination before any promotion. If the production commit advances, invalidate the review and compare again. Do not truncate away the distinguishing commit suffix.

**交互取舍**　对照环境和提交号，检查历史预览时保留生产目标，查看不会触发上线。

## Check the navigation change · 核对导航变更

1. Both previews start with 71cb. Match the complete sample ID and branch. Open the previous fix/nav build and try Saved, then the latest feat/search build and try Search. Inspection leaves the visitor domain and commit unchanged.
2. In the enhanced edition compare the open preview with production. With no preview open, the comparison identifies the latest candidate. Check which links appear or disappear. Switching candidates clears an existing review.
3. Review promotion records the selected commit and expected production version. The local plan includes those IDs, branch, project and destination. Saving JSON has no external effect. The demo uses fictional hosts, no hosting account and no deployment API.
4. Simulate production update during review. Guides appears in production. Remove the save link and focus Review updated target. Returning production to its prior ID still requires a fresh review. A real service must recheck the expected version at write time.
5. Escape cancels review, then closes comparison, then closes preview. Each step returns focus to the matching control. Preserve the comparison and stale state across a visit to Project details.

### 中文操作规则

1. 两条预览提交都以 71cb 开头，须核对完整示例编号与分支。先在上一条 fix/nav 构建试用 Saved，再到最新 feat/search 试用 Search。查看预览时访客域名和提交保持不变。
2. 增强版对比当前预览与生产环境。未打开预览时，明确显示最新候选。核对新增与移除的入口，切换构建后清除旧复核。
3. 复核记录当前候选与期望的生产版本。本地计划还包含分支、项目和目标域名。保存 JSON 只写入本地。示例使用虚构站点，未接入托管账号或部署接口。
4. 复核期间模拟生产更新，线上增加 Guides。撤下保存入口，将焦点移至重新复核。即使恢复到之前的编号，仍需重新复核。真实服务还应在写入时核验期望版本。
5. Esc 依次取消复核、收起对比、关闭预览，焦点分别返回对应控件。从项目详情返回后保留对比与过期状态。

[Project implementation · 示例实现](../../../examples/gallery/vercel.js) · [Browser checks · 浏览器验证](../../../tests/vercel.mjs)

## Acceptance

Select an older preview and verify its own commit and destination appear before promotion.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vercel`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect previous** and check for **Commit 71cb**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare environments**. Look for **Live · a15d**.
3. Use **Close environment diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vercel) · [Profile](../../../profiles/developer-tools/vercel.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
