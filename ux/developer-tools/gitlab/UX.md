# GitLab · Locate a failed pipeline stage

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md?plain=1#L563) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md?plain=1#L622)

**给参与者的任务**　表单测试失败后，哪几项工作会重跑，哪项可以复用？先确认范围再取消。

## 流水线失败定位 · User decision

A release engineer wants to retry one broken test without rerunning a successful build.

**体验目标**　方形阶段块串联依赖，失败项旁预览重试范围，避免误跑整个流水线。

## Journey · 操作路径

**试走路径**　跟踪阻塞依赖，预览重跑范围，再取消并核对失败状态。

`Trace blockers` → `Preview retry` → `Cancel retry`

After **Preview retry** look for `3 jobs` · After **Cancel retry** look for `Tests → Docs`.

## Transfer and evaluation · 迁移与验证

For a data pipeline distinguish downstream consumers from reusable inputs. Ask for the exact rerun set before confirmation.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Place retry on the failed square stage and preview dependent jobs. Require a second decision when downstream jobs would deploy externally.

阶段内重试先列依赖，触发外部部署需另行确认。

## Design preservation · 视觉保护

Square graphite sections and mono labels give stage names and identifiers distinct weight.

Connect stages in order. Open the first failed job beside its dependencies and identify the retry scope.

**Trade-off** — A single pipeline retry obscures which successful stages would repeat.

## Bound the retry

Trace the two blocked jobs back to Tests before retry. Explicitly exclude the successful build from the proposed run.

Show prerequisites above dependent jobs and identify previously successful work. Recheck pipeline state before enqueueing. If state changed, refresh the scope and request another review.

**交互取舍**　沿流水线查看阻塞依赖，重试预览列出下游任务并明确已成功的构建不重跑。

## Acceptance

Select a failed job with two dependents. Preview exactly which jobs a retry includes.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gitlab`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Preview retry** and check for **3 jobs in scope**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace blockers**. Look for **Tests → Docs**.
3. Use **Hide dependencies** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gitlab) · [Profile](../../../profiles/developer-tools/gitlab.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
