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

Ask the release engineer to list the jobs that will start immediately, the ones that must wait and the results that can be reused. Repeat after another runner finishes Tests. If readers count every selected job as immediately running, keep the phase visible on each job during confirmation.

请发布工程师分别列出立即运行、等待依赖和复用结果的任务。在另一台执行器完成测试后再问一次。若参与者把范围内所有任务都当成立即运行，应在确认时保留逐项阶段说明。

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Place retry on the failed square stage and preview dependent jobs. Require a second decision when downstream jobs would deploy externally. See [pipeline job states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/gitlab/DESIGN.md).

阶段内重试先列依赖，触发外部部署需另行确认。

## Design preservation · 视觉保护

Square graphite sections and mono labels give stage names and identifiers distinct weight.

Connect stages in order. Open the first failed job beside its dependencies and identify the retry scope.

**Trade-off** — A single pipeline retry obscures which successful stages would repeat.

## Bound the retry

Trace the two blocked jobs back to Tests before retry. Explicitly exclude the successful build from the proposed run.

Show prerequisites above dependent jobs and identify previously successful work. Recheck pipeline state before enqueueing. If state changed, refresh the scope and request another review.

**交互取舍**　沿流水线查看阻塞依赖，重试预览列出下游任务并明确已成功的构建不重跑。

## Two ways to resume · 两条恢复路径

The [local runner](../../../examples/gallery/gitlab.js) models a fictional form test. Select a job to inspect its own log. The selection does not change retry eligibility. Both editions preview, cancel, start and advance the same runner. No job is submitted to a service.

| Event | DESIGN.md | DESIGN.md + UX.md |
| --- | --- | --- |
| Open Package | Read the log naming Tests. Select Tests and then Build in the graph. | Inspect the immediate prerequisite from each log. Trace both consumers back to the same failure. |
| Preview retry | Read the list of three jobs and the reusable build. | Separate the failed test from the two jobs waiting for it. Put Build in the excluded set. |
| Start three jobs | Tests runs first. Advance once to start Docs and Package, then again to finish. | Keep the dependency trace open as the job states and logs change. |
| Another runner passes Tests | The old confirmation disappears. Refresh to inspect the new scope. | Name the newly reusable test result. Only Docs and Package remain, both ready now. |

虚构的表单测试失败。选中任务只切换日志，不改变重试范围。两版均可预览、取消、确认和手动推进本地执行器，不连接真实服务。增强版可从日志回溯直接依赖，并标明等待条件和排除项。

1. Preview takes a snapshot. Cancel or Escape returns focus to Preview retry and keeps the current job, trace and results. If another runner has already passed Tests, cancelling keeps that new result.
2. Compare the reviewed version with the current one at confirmation. A changed version removes the old action. Refresh explicitly and review the smaller scope before starting. In production the service must perform the same check when accepting a run.
3. Remove the start action while running. The simulated runner advances only on request. Restart exercise restores the failed snapshot after completion. It never deploys externally.

**操作与恢复**

1. 预览时记录当前版本。取消或按 Escape 后焦点回到预览入口，保留任务、依赖路径和当前结果。如果其他执行器已经通过测试，取消也应保留新结果。
2. 确认时核对所审版本。状态改变后撤下旧入口，主动刷新并复核缩小后的范围。真实服务也应在接收运行请求时核对版本。
3. 运行中移除启动按钮。演示由用户手动推进。完成后可重置为初始失败状态，不触发外部部署。

## Acceptance

Select a failed job with two dependents. Preview exactly which jobs a retry includes. In the [browser check](../../../tests/gitlab.mjs), cancel the first three-job plan and verify Tests remains failed. Simulate a successful concurrent retry, refresh and start two jobs. Build and Tests must remain passed.

取消三项预览后检查 Tests 仍然失败。模拟另一执行器通过测试，刷新后只启动两项，Build 和 Tests 应始终保持通过。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gitlab`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Preview retry** and check for **3 jobs in scope**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace blockers**. Look for **Tests → Docs**.
3. Use **Hide dependencies** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gitlab) · [Profile](../../../profiles/developer-tools/gitlab.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
