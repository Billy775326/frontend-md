# IBM · Compare monitoring runs

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L352) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md?plain=1#L410)

**跨行比较监测批次**　平面表格对齐批次与时间，任务名进入详情，避免重复入口挤占数据列。

## Design fit

The [IBM visual reference](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ibm/DESIGN.md) describes flat tiers, a blue accent, square controls and gray dividers. Its Known Gaps section explicitly leaves out product data tables. The following behavior is our proposal. Use the host application's table, layer and focus conventions.

Use the task name as the single route to its result.

**Trade-off** — Repeated row menus would cost space without helping this comparison task. If operators routinely edit across rows, test a direct row action against this placement. Measure time and mistakes for both comparison and maintenance.

## Protect the scan path

Keep task names as the row entry and compare planned versus remaining work by model. Leave editing out of running rows.

Use the task name as the single detail entry. Keep last run, time zone and batch totals aligned. Put editing and removal in detail with permission checks. A failed refresh keeps the last known run labeled with its timestamp.

**交互取舍**　用任务名进入详情，在表格原位切换剩余题数。运行中不放编辑和删除入口。

## Acceptance

Compare two counts without opening detail, then inspect one task, cancel a rename and return to the same name. In the active list, each row has exactly one interactive target for this single-model fixture.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ibm`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Search visibility** and check for **Task #2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show remaining questions**. Look for **8 left**.
3. Use **Show progress** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ibm) · [Profile](../../../profiles/media/ibm.md) · [All UX specs](../../README.md#media)
