# Replit · Start a runnable workspace

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L606) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replit/DESIGN.md?plain=1#L674)

**在线工作区创建**　橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。

## Design fit

An illuminated prompt and orange actions stand out on cream, with peach tiles for starting points.

Let a template seed an editable project brief. Show setup progress separately from the first successful run.

**Trade-off** — Using the same completion badge for provisioning and execution hides runtime failures.

## Retry only the launch

Keep the workspace identity next to a first-run log. On retry append the recovered port so a failed launch cannot look like a lost workspace.

Show workspace ID and failed port beside the error. If launch status is unknown, inspect the running process before retrying. Keep the editor available through startup.

**交互取舍**　按工作区查看首次运行记录，重试后追加新端口，区分环境就绪和应用启动。

## Acceptance

Fail the initial run after setup and verify that retry reuses the workspace.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#replit`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Retry first run** and check for **Running on port 3000**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show launch history**. Look for **Attempt 1**.
3. Use **Hide history** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-replit) · [Profile](../../../profiles/developer-tools/replit.md) · [All UX specs](../../README.md#developer-tools)
