# Jobright · Triage job matches

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md?plain=1#L342) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jobright/DESIGN.md?plain=1#L405)

**职位匹配初筛**　薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#jobright`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Dismiss** and check for **1 job hidden**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check portfolio fit**. Look for **Accessible forms**.
3. Use **Hide criteria** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-jobright) · [Profile](../../../profiles/ai/jobright.md) · [All UX specs](../../README.md#ai)
