# Deloitte · Find an industry specialist

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md?plain=1#L370) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/deloitte/DESIGN.md?plain=1#L442)

**给参与者的任务**　北部能源客户想咨询运营业务。开始填表再返回，哪些条件决定它会转给谁？

## 行业顾问匹配 · User decision

An energy client wants to route an inquiry to the right regional team without re-entering the service.

**体验目标**　深色导航逐层选择行业与地区，咨询表沿用已选服务，返回保留筛选。

## Journey · 操作路径

**试走路径**　确认路由，开始咨询，返回匹配页复核行业、地区和服务。

`Check routing` → `Start inquiry` → `Back to matches`

After **Start inquiry** look for `Inquiry draft` · After **Back to matches** look for `Energy → North`.

## Transfer and evaluation · 迁移与验证

In referral workflows, ask the visitor to identify the recipient after a region change and say whether anyone has been contacted. Watch for retyped questions and stale recipient names.

在转介流程中，换地区后请访客指出收件人并说明是否已经联系对方。观察问题是否需要重填、旧收件人是否残留。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Match industry, region and service as one route. Reveal it on first entry to the draft. If no one covers the selected combination, preserve the request and let the visitor choose a valid route explicitly. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/enterprise/deloitte/DESIGN.md).

行业、地区和服务共同决定分派路径，首次起草时展示。无匹配时保留问题，由访客明确改选可用路径。

## Design preservation · 视觉保护

Charcoal navigation, image overlays and a restrained sans ladder separate service areas.

Narrow by industry, service and region. Keep the chosen practice visible when opening an inquiry form.

**Trade-off** — A global inquiry form makes people repeat the context they already selected.

## Route the inquiry

Carry the selected service path into the inquiry. Let the visitor reopen the routing summary without clearing the topic draft.

Carry industry, service and region into the contact form. If routing changes, keep the typed question and show the new recipient before sending. Keep the path above fields on phones.

**交互取舍**　咨询草稿中可回看行业、地区和服务的分派路径，不覆盖已填主题。

## Change a specialist without losing the question · 更换顾问并保留问题

1. Open one filter at a time with the current option focused. Arrows, Home and End move focus. Selection commits a choice. Escape, leaving the group or clicking elsewhere dismisses it without changing the selection.
2. Recalculate the specialist after each selection. Retail risk has no North contact in this directory. Explain the South option, block a new inquiry or review and keep the text editable in an existing draft.
3. Start with the selected practice above the fields. Closing the route or returning to matches keeps the topic and question. A changed destination names both contacts. A blank topic returns focus to the field with an inline correction.
4. Review the current route, recipient and exact text. Escape and Keep editing leave the draft unsaved. Saving marks this revision in the current session only. A change of text or destination clears that mark. No message is sent.

### 中文操作规则

1. 同时只展开一个筛选器并聚焦已选项。方向键、Home 和 End 移动焦点。选择后才应用。Escape、移出选项组或点击外部均收起，不改选择。
2. 每次选择后重算顾问。示例中北区零售风险业务没有联系人。说明南区可用，禁用新建咨询或复核，已有草稿仍可编辑。
3. 咨询开始时在字段上方显示当前业务路径。收起路径或返回匹配页均保留主题和问题。收件人变化时显示新旧姓名。主题为空时原位提示并聚焦字段。
4. 复核当前路径、收件人和完整文本。Escape 和继续编辑不会保存本次修改。保存仅标记当前会话中的版本，更改内容或收件人后清除标记，不发送消息。

[Example · 示例实现](../../../examples/gallery/deloitte.js) · [Browser checks · 浏览器验证](../../../tests/deloitte.mjs)

## Acceptance

Choose a regional practice and return from the form. The same filters and practice remain selected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#deloitte`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Start inquiry** and check for **Inquiry draft**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check routing**. Look for **Energy → North**.
3. Use **Close routing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-deloitte) · [Profile](../../../profiles/enterprise/deloitte.md) · [All UX specs](../../README.md#enterprise)

[Interaction path](../../../examples/gallery/routes/enterprise.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
