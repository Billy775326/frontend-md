# Mistral AI · Choose a model deployment path

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L501) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mistral.ai/DESIGN.md?plain=1#L558)

**给参与者的任务**　如果把服务迁回自己的机房，团队要多负责哪些准备工作？交给托管平台后还有哪些选择？

## 模型部署路径选择 · User decision

An infrastructure buyer needs to identify who provisions hardware before choosing a hosting path.

**体验目标**　日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。

## Journey · 操作路径

**试走路径**　切换自托管，核对内存和磁盘，再选托管，确认清单改为区域要求。

`Self-managed` → `Review requirements` → `Hosted`

After **Review requirements** look for `16 GB` · After **Hosted** look for `Select region`.

## Transfer and evaluation · 迁移与验证

Apply the split to managed databases only when responsibility moves. Ask who supplies storage on each path.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Switch the checklist directly below the hosting choice on the pale surface. When setup creates infrastructure, split provisioning into a confirmed step. See the [deployment control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/mistral.ai/DESIGN.md).

切换托管方式只换清单，实际开通资源单独确认。

## Design preservation · 视觉保护

Landscape photography and a sunset stripe establish an expressive introduction over warm, light reading surfaces.

Use the warm section for a choice between hosted access and self-managed deployment. Reveal the relevant prerequisites and one next step.

**Trade-off** — Two equally prominent hero buttons leave operational requirements unexplained.

## Separate hosting paths

Keep the choice of hosting upstream of the checklist. Replace region and access checks with hardware checks as soon as the path changes.

Keep infrastructure details with the selected path. Never carry a hosted credential into self-managed settings. A failed hardware check should identify the unmet resource and leave the hosting choice reversible. Show one checklist at phone width.

**交互取舍**　日落色条下先选托管方式，再按路径切换清单，避免沿用另一种部署的准备条件。

## Prepare the support pilot · 准备客服团队试用方案

The sample team can evaluate a hosted endpoint in an EU region or maintain one of its own machines. The inventory, region policy and thresholds are fictional project inputs. They do not describe a production service or the requirements of a particular model.

| Decision | Behavior and recovery |
| --- | --- |
| Choose a path | Replace the complete setup in place. Keep the requirements disclosure open across a switch, updating its steps. Store the last region and last host independently. Returning to either path restores its own selection. |
| Open a picker | Open with the trigger or an arrow key. Start at the selected item, or the first when empty. Arrow keys, Home and End move focus. Enter or Space commits. Escape returns focus to the trigger without applying changes. An outside click dismisses the popup. Use the space above the field when the list cannot fit below. |
| Check hosted access | The provider supplies hardware. The team chooses a region and confirms access to the Support lab workspace. Disable confirmation until a region is selected. Montréal falls outside this pilot's EU scope. Selecting Paris or Frankfurt requires its own access confirmation. No credential is collected. |
| Check local capacity | The team supplies hardware and maintains the runtime. Check memory, free space, device support and maintenance separately. Lab 01 has 12 GB of 16 GB required. Archive has 6 GB of 8 GB free and an unsupported device. Show both failures. A maintenance confirmation cannot override them. |
| Recover | On the UX page suggest a compatible region or host. Switch only after an explicit choice. **Undo switch** returns to the previous selection and its own confirmation. A manual selection ends the undo opportunity. A failed review lists outstanding conditions and focuses the picker or confirmation. |
| Review and hand off | Review opens only after all checks pass. **Edit setup** and Escape return focus to the review button. Download one JSON plan for the active path. A local file includes the host and resources. A hosted file includes the region and workspace. Nothing provisions infrastructure. A reload clears all choices. |

团队选择托管时，由平台负责硬件，团队确认区域和访问权。自建时由团队准备主机和维护运行环境。区域、主机和确认结果分别保存。更换主机或区域后只读取该选项自己的确认记录。检查失败时列出所有缺口，提供可撤销的替代选择。两条路径只导出各自需要的信息。区域策略、硬件库存及门槛都是示例条件。

## Acceptance

Switch from hosted to self-managed. Hosted credentials disappear and local resource requirements precede setup.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mistral.ai`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Self-managed** and check for **Local prerequisites**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review requirements**. Look for **Select region**.
3. Use **Close checklist** to reverse the change. Repeat with the keyboard and on a phone.

4. Open the region menu, move to another option, cancel, then reopen and select Montréal. Confirming access still leaves a policy failure. Switch to Paris and verify that access must be confirmed separately. Review, close, reopen and download the hosted plan.
5. Select **Self-managed**. Try Lab 01 and Archive. Verify the exact resource failures, switch to Lab 02, undo and reselect it. Confirm maintenance. Check that the local download contains neither workspace nor region. Return to Hosted and verify the original region and confirmation.
6. Repeat with a short viewport, inspect the open popup and ensure keyboard focus remains visible. On a phone, tap outside the list and verify that the selection is unchanged.

Run `npm run mistral:check` from the repository root for the offline exports and [browser checks](../../../tests/mistral.mjs). Use the same fictional records for both pages. A participant should be able to explain who maintains the host and which condition prevents review. Browser checks alone cannot establish comprehension.

运行上述命令导出两版并验证。验收时分别打开和关闭区域、主机、清单和计划弹窗，切换后核对原值与下载内容。参与者是否理解责任划分仍需实际观察。

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mistral-ai) · [Profile](../../../profiles/ai/mistral.ai.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
