# Jobright · Triage job matches

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md?plain=1#L342) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md?plain=1#L405)

**给参与者的任务**　有个混合办公的职位想再考虑一下。找回它并指出作品集中哪项经验能证明匹配。

## 职位匹配初筛 · User decision

A candidate screening hybrid roles wants to reconsider a dismissal after checking evidence from a portfolio.

**体验目标**　薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。

## Journey · 操作路径

**试走路径**　检查无障碍作品匹配项，忽略职位，再撤销并确认匹配依据仍在。

`Check portfolio fit` → `Dismiss` → `Undo dismissal`

After **Undo dismissal** look for `Accessible forms`.

## Transfer and evaluation · 迁移与验证

For admissions screening keep evidence separate from interview decisions. Watch for an unintended permanent rejection.

## Control choice and limits · 控件与适用边界

[Queue decisions · 队列处理](../../../patterns/tables/queue.md)　Keep Save and Dismiss separate. Undo restores the job, its original filters and open evidence. A recruiter rejecting an applicant needs an auditable decision outside this personal shortlist. See [control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/jobright/DESIGN.md).

收藏与隐藏分开。撤销时恢复原筛选、职位顺序和展开的证据。招聘方正式拒绝候选人需另留记录。

## Design preservation · 视觉保护

Mint bands create clear groups while condensed display type gives titles prominence over supporting criteria.

Group jobs by review state and show a short reason for each match. Place Save alongside the job and offer recovery after dismissal.

**Trade-off** — A score-only ranking hides a missing requirement behind a confident number.

## Keep dismissals reversible

Show which portfolio evidence supports each recommendation. Hiding a role must remove its explanation and undo must restore the original rank.

Separate eligibility from inferred fit and show missing evidence as unknown. After dismissal move focus to the next role. Undo restores rank and scroll. If persistence fails keep the role in the review list.

**交互取舍**　按职位展开匹配证据，忽略后同步移除该条依据，撤销时按原排序恢复。

## Screen a hybrid role · 筛选混合办公岗位

The candidate can commute up to three days a week. A high match score can justify a closer look, but says nothing about the commute. For this sample, keep the two groups from the start of the visit stable while the candidate reads and compares roles.

| Action | Result and recovery |
| --- | --- |
| Choose Hybrid | Keep Field Lab, Paper Studio and Orbit Works. Opening a menu or moving the focus changes no results. Escape or an outside click preserves the choice. |
| Check portfolio fit | Show a named project, the demonstrated skill and a gap under each role. Paper Studio has keyboard evidence but no confirmed office schedule. Orbit Works requires four days. |
| Fits my schedule | With Hybrid selected, keep only Field Lab. Turning the filter off brings back the unconfirmed and over-limit roles. Treat remote work as zero days. |
| Save | Keep the role in Matches and add it to Saved. Removing the bookmark leaves it in Matches. A hidden saved role regains its bookmark when restored. |
| Dismiss | Hide the role and its evidence together. Move focus to the next role, the prior role at the end, or recovery if no role remains. A failed write leaves the role in place. |
| Undo dismissal | Recover the most recent dismissal, including source list, filters, rank, details, portfolio state and focus. Return to the prior screen position where space permits. Hidden also allows recovery by company in either version. |
| Empty results | Distinguish no saved jobs, no hidden jobs, no matching filters and all matching roles hidden. Offer the corresponding route back. |

先看作品能证明什么，再核对通勤要求。混合办公筛选保留三家，其中一家只需两天，一家天数未知，一家要求四天。主动开启通勤限制后只保留已知符合要求的职位。撤销按隐藏顺序逆序恢复，也可到隐藏列表找回指定公司。

## Acceptance

Dismiss one filtered job, undo and confirm its reason and prior position return.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#jobright`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Dismiss** and check for **1 job hidden**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check portfolio fit**. Look for **Accessible forms**.
3. Use **Hide criteria** to reverse the change. Repeat with the keyboard and on a phone.
4. Choose **Hybrid** and **Fits my schedule**. Save Field Lab, expand its details and dismiss it. Check that the empty list explains why it is empty. Undo and verify its bookmark, position, evidence and filters.
5. Clear filters and dismiss Orbit Works. Its first attempt simulates a failed write. Retry and recover it from Hidden. Nothing is sent to an employer.

The scores, jobs and portfolio are fictional. The prototype stores decisions for this page visit only. In a usability study, ask the candidate which company still needs a schedule check and observe whether they can recover a dismissed job without help.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-jobright) · [Profile](../../../profiles/ai/jobright.md) · [All UX specs](../../README.md#ai)

[Visual states](DESIGN.md) · [Offline checks](../../../tests/jobright.mjs) · [Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
