# Bitbucket · Approve a code change

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md?plain=1#L502) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bitbucket/DESIGN.md?plain=1#L562)

**给参与者的任务**　同事昨天同意了一个超时值。今天又推了一次提交，这份同意还覆盖当前值吗？

## 合并前审核 · User decision

A reviewer needs to know whether an approval still covers a changed timeout.

**体验目标**　蓝色主操作绑定具体修订，差异区始终显示目标分支，新提交使旧确认失效。

## Journey · 操作路径

**试走路径**　载入新修订，对照已批的 45，再回到修订七确认批准边界。

`Load new revision` → `Compare approved value` → `Compare revision 7`

After **Compare approved value** look for `Approved baseline`.

## Transfer and evaluation · 迁移与验证

Ask which timeout was approved, whether it fits the gateway and which commit would receive a new approval. Compare how often reviewers confuse the change from main with the change since approval. If the summary hides the actual edit, keep the changed line in view and test again.

请评审者说出哪些秒数已经获批、网关能否等待，以及这次批准会落在哪个提交。记录是否混淆了相对主分支的变化和相对已批版本的变化。如果摘要遮挡了代码，应让变更行优先可见再验证。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the blue approval action under the target branch and reviewed revision. Invalidate pending approval when the head changes during review. See [review control states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/bitbucket/DESIGN.md).

批准绑定目标分支和修订，新提交到达后重新审核。

## Design preservation · 视觉保护

Saturated blue on white singles out a decision. Framed screenshots suggest a bounded comparison area.

Keep the target branch and revision above the diff. Place approval after review with unresolved comments in reach.

**Trade-off** — An approval button on every file suggests a misleading scope.

## Keep approval revision-specific

Compare the active timeout against the approved revision, with the target branch above the diff. Invalidate approval if the inspected value changes.

Pin target and commit above the first changed line. On a new commit clear stale approval and return focus to the changed hunk. Keep branch names visible while code scrolls.

**交互取舍**　把当前超时值跟已批修订对齐，加载新提交后显示净变化和失效的审批。

## Review the current commit · 审核当前提交

The [Atlas example](../../../examples/gallery/bitbucket.js) uses fictional commits. Both editions let a reviewer inspect a read-only revision, open the discussion, request a shorter timeout and approve or withdraw a decision. The exercise writes nothing to a repository.

| Event | DESIGN.md | DESIGN.md + UX.md |
| --- | --- | --- |
| Load revision 8 | Compare 30 s on main with 90 s on the branch. Open the discussion for the 60 s limit. | Show the 30 s overrun at the changed line. Compare against revision 7 to see the separate 45 s increase. |
| Compare revision 7 | Read the earlier approval without changing the head. | Keep the selected comparison base. Distinguish no change against itself from the pending value on revision 8. |
| Request a change | Add the review request to the thread. Load Eli’s response as revision 9. | Recompute the remaining 10 s at the changed line. If comparison is open, show +5 s against the approved value. |
| Another push during confirmation | Close the obsolete confirmation. Require a new decision on revision 10. | Retain the comparison, show the revised 5 s margin and place focus on the changed hunk. |

两版均使用虚构提交。修订 7 已批 45 秒，主分支为 30 秒。载入修订 8 后，90 秒比网关上限多 30 秒，比已批值多 45 秒。历史视图只读，回到当前版本仍需审核。请求缩短超时后载入修订 9，50 秒尚有 10 秒余量。确认期间模拟新推送，修订 10 改为 55 秒，余量变为 5 秒。原确认失效，焦点回到变更行。示例不会修改仓库。

1. Keep approval unavailable on a failed gateway check. The discussion stays readable when the reviewer switches comparison bases. Close an open discussion with Escape and return focus to its trigger.
2. Start approval with Cancel focused. Cancel or Escape leaves the current decision untouched. A new push dismisses the dialog and invalidates the pending decision. Confirm only the displayed commit for main. Withdraw returns focus to its approval action.
3. In a connected application, bind the approval to the repository, target and inspected commit. Check permission and the current head together on the server. On a mismatch fetch the new diff and require another review.

**操作与恢复**

1. 网关检查失败时不能批准。切换对照基准时保留已展开的讨论。按 Escape 收起讨论并返回触发按钮。
2. 批准弹窗默认聚焦取消。取消或按 Escape 保留原状态。新提交到达时关闭旧确认，重新核对当前提交与目标分支。撤销批准后焦点返回批准按钮。
3. 接入真实仓库时，服务端应将批准绑定仓库、目标和所审提交，同时核对权限与最新提交。版本不一致时重新加载差异并再次评审。

## Acceptance

Replace the revision while reviewing. The old approval cannot silently apply to new code. In the [browser checks](../../../tests/bitbucket.mjs), simulate a push while confirming revision 9. Verify that revision 10 is pending, approve b1695d4 for main, then withdraw and check the focus.

确认修订 9 时模拟一次推送。检查修订 10 仍为待批准，确认提交 b1695d4 的目标是 main，然后撤销并检查焦点。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bitbucket`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Load new revision** and check for **Approval required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare approved value**. Look for **Approved baseline · 45**.
3. Use **Close comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bitbucket) · [Profile](../../../profiles/developer-tools/bitbucket.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
