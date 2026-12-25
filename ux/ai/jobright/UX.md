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

[Queue decisions · 队列处理](../../../patterns/tables/queue.md)　Keep dismiss beside the match reasons in the mint group. A recruiter rejecting an applicant needs a recorded decision beyond this personal shortlist.

个人列表可原位撤销忽略。正式拒绝候选人需另留记录。

## Design preservation · 视觉保护

Mint bands create clear groups while condensed display type gives titles prominence over supporting criteria.

Group jobs by review state and show a short reason for each match. Place Save alongside the job and offer recovery after dismissal.

**Trade-off** — A score-only ranking hides a missing requirement behind a confident number.

## Keep dismissals reversible

Show which portfolio evidence supports each recommendation. Hiding a role must remove its explanation and undo must restore the original rank.

Separate eligibility from inferred fit and show missing evidence as unknown. After dismissal move focus to the next role. Undo restores rank and scroll. If persistence fails keep the role in the review list.

**交互取舍**　按职位展开匹配证据，忽略后同步移除该条依据，撤销时按原排序恢复。

## Acceptance

Dismiss one filtered job, undo and confirm its reason and prior position return.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#jobright`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Dismiss** and check for **1 job hidden**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check portfolio fit**. Look for **Accessible forms**.
3. Use **Hide criteria** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-jobright) · [Profile](../../../profiles/ai/jobright.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
