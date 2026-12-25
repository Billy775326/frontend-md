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

For a referral portal keep destination distinct from submission. Ask who would receive the inquiry and whether it was sent.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Carry the dark service trail into the inquiry form. Recheck regional eligibility when a visitor changes industry halfway through.

咨询沿用服务路径，换行业后复核地区资格。

## Design preservation · 视觉保护

Charcoal navigation, image overlays and a restrained sans ladder separate service areas.

Narrow by industry, service and region. Keep the chosen practice visible when opening an inquiry form.

**Trade-off** — A global inquiry form makes people repeat the context they already selected.

## Route the inquiry

Carry the selected service path into the inquiry. Let the visitor reopen the routing summary without clearing the topic draft.

Carry industry, service and region into the contact form. If routing changes, keep the typed question and show the new recipient before sending. Keep the path above fields on phones.

**交互取舍**　咨询草稿中可回看行业、地区和服务的分派路径，不覆盖已填主题。

## Acceptance

Choose a regional practice and return from the form. The same filters and practice remain selected.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#deloitte`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Start inquiry** and check for **Inquiry draft**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check routing**. Look for **Energy → North**.
3. Use **Close routing** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-deloitte) · [Profile](../../../profiles/enterprise/deloitte.md) · [All UX specs](../../README.md#enterprise)

[Interaction path](../../../examples/gallery/routes/enterprise.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
