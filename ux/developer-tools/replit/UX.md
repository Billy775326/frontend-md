# Replit · Start a runnable workspace

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L606) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L674)

**给参与者的任务**　首次运行遇到端口占用。重新跑通后，请指出当前端口以及原来的工作区是否还在。

## 在线工作区创建 · User decision

A student needs to retry a busy port without creating a second development workspace.

**体验目标**　橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。

## Journey · 操作路径

**试走路径**　重试首次启动，检查两次端口记录，重现失败后核对环境编号。

`Retry first run` → `Show launch history` → `Replay failure`

After **Show launch history** look for `Attempt 2` · After **Replay failure** look for `Attempt 1`.

## Transfer and evaluation · 迁移与验证

Lose a retry response, edit the brief and switch projects. Ask which workspace is running, which brief it serves and whether another launch is needed. If readers confuse the draft with the response, revise the change notice. 模拟回执丢失后修改草稿并切换项目。请参与者指出运行中的工作区、正在提供的内容，以及是否还要启动一次。若把草稿当成运行结果，应调整变更提示。

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Let the orange launch action progress from environment creation to first run. Rebuild only when the failing step actually invalidates the environment. See [workspace states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/replit/DESIGN.md).

首跑失败复用环境，仅在环境失效时重建。

## Design preservation · 视觉保护

An illuminated prompt and orange actions stand out on cream, with peach tiles for starting points.

Let a template seed an editable project brief. Show setup progress separately from the first successful run.

**Trade-off** — Using the same completion badge for provisioning and execution hides runtime failures.

## Retry only the launch

Keep the workspace identity next to a first-run log. On retry append the recovered port so a failed launch cannot look like a lost workspace.

Show workspace ID and failed port beside the error. If launch status is unknown, inspect the running process before retrying. Keep the editor available through startup.

**交互取舍**　按工作区查看首次运行记录，重试后追加新端口，区分环境就绪和应用启动。

## Recovering the first run · 首次启动恢复

1. Notebook API opens in workspace #8 with setup complete and port 3001 occupied. Field notes starts as a separate template. **Create workspace** reserves #12. **Finish setup** marks the environment ready. **Start first run** then produces the same busy-port condition. Keep each brief editable throughout.
2. Retry the service on port 3000 in the same workspace. The enhanced edition retains the first failure and adds a second attempt. Keep history visibility, draft, run status and preview scoped to the chosen project.
3. **Simulate lost retry response** starts the retry and withholds its outcome. Replace retry with **Check running process**. In this scenario the process is already running. Record that observation against attempt two and keep the submitted brief as the response.
4. After edits, distinguish the running response from the new draft. Reject an empty draft without discarding the last response. **Run latest draft** updates the response in the current workspace. Keep the original two attempts and the most recent update in history.
5. Escape closes the preview before the history. **Replay failure** resets only the chosen service to the first busy port. These steps simulate a process and JSON response locally. No ports are bound. Verify actual process identity and idempotent retries against the target runtime separately.

### 中文操作规则

1. Notebook API 的工作区 #8 已就绪，首次运行遇到端口 3001 被占用。Field notes 是独立模板，创建时分配 #12，完成准备后才可启动，首跑同样遇到端口占用。全程可编辑草稿。
2. 在原工作区使用端口 3000 重试服务。增强版保留首次失败并追加第二次尝试。按项目隔离历史展开状态、草稿、运行状态和预览。
3. 模拟丢失重试回执后，只提供进程检查入口。此场景中进程已经启动，将核实结果归入第二次尝试，响应仍采用当时提交的内容。
4. 修改草稿时标明当前响应与编辑内容不同。空白草稿不覆盖旧响应。运行最新草稿后在同一工作区更新预览。历史保留最初两次尝试和最近一次更新。
5. Esc 先关闭预览再收起历史。重现失败只重置所选服务的运行记录。本地演练模拟进程和 JSON 响应，不绑定实际端口。接入真实环境时另行核对进程身份和重试幂等性。

[Workspace implementation · 工作区实现](../../../examples/gallery/replit.js) · [Browser checks · 浏览器验证](../../../tests/replit.mjs)

## Acceptance

Fail the initial run after setup and verify that retry reuses the workspace.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#replit`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Retry first run** and check for **Running on port 3000**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show launch history**. Look for **Attempt 1**.
3. Use **Hide history** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-replit) · [Profile](../../../profiles/developer-tools/replit.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
