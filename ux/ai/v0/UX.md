# v0 · Iterate on a generated screen

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md?plain=1#L465) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/v0/DESIGN.md?plain=1#L527)

**给参与者的任务**　最新生成失败，客户想先看旧版再回到最近的可用版本。还有哪些工作可以找回？

## 生成页面迭代 · User decision

A product owner needs to recover an earlier working preview without treating a failed build as the current version.

**体验目标**　白色分栏并列需求和预览，生成失败保留已完成版本，恢复旧稿无需覆盖新稿。

## Journey · 操作路径

**试走路径**　比较可用版本，恢复 v1，切回 v2，确认失败的 v3 仍有记录。

`Compare with v1` → `Restore v1` → `Return to v2`

After **Restore v1** look for `v1 restored` · After **Return to v2** look for `v2`.

## Transfer and evaluation · 迁移与验证

Ask the reviewer to return to the approved design after restoring the warm cover. Record whether they overwrite the draft, treat the failed build as active or mistake local preview for publication. In a shared editor, also test what happens if a collaborator edits v2 during review.

请评审者恢复暖色封面后返回已认可的版本，观察是否覆盖草稿、把失败记录当作当前版本或误以为已经发布。协作场景还应检查评审期间其他人修改 v2 的情况。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Keep the last working preview beside the prompt. When a draft becomes collaborative, open the revision as a copy before offering a restore. See [editor states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/v0/DESIGN.md).

生成失败仍能查看上版。多人改稿先还原到副本。

## Design preservation · 视觉保护

A single prompt and fine-edged white panels give the draft and its output separate frames.

Keep a preview beside the request. Give each generation its own revision and let a user restore one without losing later drafts.

**Trade-off** — Overwriting the preview on every submission removes the basis for comparison.

## Recover a working build

Preview the restore target beside the working build. A failed build stays in history and previewing v1 never overwrites v2.

Keep the last successful preview interactive during generation. Surface a failed revision with its own retry. Restore by creating a new revision so subsequent work remains recoverable. Identify the active version even when the two previews stack.

**交互取舍**　恢复前并排看目标版本和当前可用版本。失败构建留在历史里，预览不改工作版本。

## Version history · 版本记录

1. Start with Terra v1, the approved Blue horizon v2 and a failed menu import in v3. Keep v2 interactive. The two pages use a local headline renderer and an intentionally missing menu file. They do not contact a generation or hosting service.
2. Capture the title and menu choice once per build. Reject whitespace-only titles next to the input. Ignore repeated submissions while busy. Leave trail notes available. If the reviewer starts the next headline during a build, retain its text, focus and selection when the result arrives.
3. Importing the missing menu creates a failed history entry. Keep the last working preview. Clear the option to build just the headline. In the enhanced view, retry the failed entry with bundled route details. Use that entry’s title and theme even if the draft has changed. Link the failure to its recovery.
4. Compare v1 without changing the active version. Close comparison or press Escape to return focus to its trigger. In an open trail disclosure, Escape closes that disclosure first. Restoring v1 appends a copy, focuses the result and shows the approved v2 alongside it in the enhanced view. Returning to v2 leaves the copy available.
5. Opening revision notes or switching modes during a build cancels that pending attempt. Report the interruption, preserve the draft and allow a retry. A completed version survives both actions. Gallery Reset or reloading the standalone file restores the fictional starting history.

1. 起始记录为暖色 v1、已认可的蓝色 v2 和菜单导入失败的 v3。默认展示可操作的 v2。示例在本地渲染标题并模拟缺少菜单文件，不连接生成或发布服务。
2. 每次构建提交当时的标题和菜单选项。纯空白输入就地提示。处理中阻止重复提交，路线说明仍可展开。若处理中开始编写下一个标题，结果到达时保留文字、焦点和选区。
3. 导入缺失的菜单会追加失败记录，预览保持上一次可用状态。取消导入后可单独构建标题。体验版可在失败行用内置路线重试，使用失败时的标题和主题，保留新草稿，成功后标明恢复版本。
4. 比较 v1 不改变当前版本。关闭比较后焦点回入口。若焦点在已展开的路线说明中，Esc 先关闭说明。恢复 v1 会新建副本并聚焦结果，体验版同时列出已认可的 v2。切回 v2 仍能重新打开副本。
5. 构建期间查看说明或切换展示模式会中断这次尝试，保留草稿并允许重试。已完成的版本不受影响。图库重置或独立文件刷新后回到起始记录。

## Acceptance

Submit two revisions, fail a third and restore the first. The second remains available.

Build two distinct headlines, then request a route import. Check that the second headline remains interactive. Change the draft before retrying. Open the recovered routes and check that the failed headline and the new draft differ. Restore v1, return to v2 and reopen the second headline. See [browser checks](../../../tests/v0.mjs).

依次构建两个不同标题，再导入菜单触发失败。确认第二份预览仍可操作。重试前改写草稿，展开恢复后的路线，检查恢复的标题与新草稿不同。恢复 v1，再切回 v2，最后重新打开第二份构建结果。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#v0`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Restore v1** and check for **v1 restored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare with v1**. Look for **Restore target**.
3. Use **Close comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-v0) · [Profile](../../../profiles/ai/v0.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
