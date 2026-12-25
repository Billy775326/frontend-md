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

For a contract bind signatures to a revision. Record any assumption that approving 45 also approved 90.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the blue approval action under the target branch and reviewed revision. Invalidate pending approval when the head changes during review.

批准绑定目标分支和修订，新提交到达后重新审核。

## Design preservation · 视觉保护

Saturated blue on white singles out a decision. Framed screenshots suggest a bounded comparison area.

Keep the target branch and revision above the diff. Place approval after review with unresolved comments in reach.

**Trade-off** — An approval button on every file suggests a misleading scope.

## Keep approval revision-specific

Compare the active timeout against the approved revision, with the target branch above the diff. Invalidate approval if the inspected value changes.

Pin target and commit above the first changed line. On a new commit clear stale approval and return focus to the changed hunk. Keep branch names visible while code scrolls.

**交互取舍**　把当前超时值跟已批修订对齐，加载新提交后显示净变化和失效的审批。

## Acceptance

Replace the revision while reviewing. The old approval cannot silently apply to new code.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bitbucket`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Load new revision** and check for **Approval required**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare approved value**. Look for **Approved baseline · 45**.
3. Use **Close comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bitbucket) · [Profile](../../../profiles/developer-tools/bitbucket.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
