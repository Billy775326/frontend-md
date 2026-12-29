# Arc · Publish a product transition letter

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md?plain=1#L384) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md?plain=1#L446)

**给参与者的任务**　读完迁移通知后，请告诉朋友最晚什么时候行动，以及从哪里开始导出资料。

## 产品迁移公告 · User decision

A subscriber reading a closure notice needs to find a deadline and leave with a usable export plan.

**体验目标**　署名信配时间轴，迁移入口紧邻生效日期，窄屏可直接定位。

## Journey · 操作路径

**试走路径**　跳到六月生效日，展开导出步骤，回到四月重读通知。

`Jump to June` → `Show export steps` → `Close steps` → `Back to April`

After **Show export steps** look for `Open Settings`.

## Transfer and evaluation · 迁移与验证

Ask readers for the cutoff, where to start and whether their file has been checked. Confusing April with closure or a download request with an inspected copy would challenge the design. 请读者说明截止时刻、导出入口以及文件是否已核对。若将四月当成关闭日期或把发起下载当成已核对，需要调整。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Place migration directly on the dated milestone below the signed letter. An expired route should lead to current instructions with its old date intact. See [notice and export states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/arc/DESIGN.md).

迁移入口紧邻生效时间，过期指引保留日期并转向现行说明。

## Design preservation · 视觉保护

A signature band and scalloped transition introduce a serif letter and timeline.

Place dated milestones in the reading path and a migration link beside the relevant deadline.

**Trade-off** — A feature carousel would obscure the effective date.

## Prepare for closure

Turn the migration paragraph into a small export checklist. Keep its progress visible while moving between notice and deadline.

Keep the effective date beside the export link. On failure retain the selected collection and offer another export. A request alone cannot be labeled as a completed backup.

**交互取舍**　把迁移步骤放在信件时间线里，切到截止日期时保留导出路径。

## Notice, deadline and backup · 通知、截止与备份

1. Separate the April notice from the June cutoff. Jump directly to the effective date and show Settings → Library → Export nearby. Returning to April preserves export progress.
2. The expanded steps keep the collection and its link count together. Switching collections clears preparation and verification for the previous selection. Escape closes the steps and restores focus.
3. On preparation failure, keep the selected folder and offer Retry export. Generate the sample JSON locally with titles and placeholder URLs. No article text or real reading history is included.
4. Show a download request separately from a confirmed check. Only the reader can confirm the count after opening the file. Support undo and clear confirmation on another download.

### 中文操作规则

1. 将四月通知与六月截止时间分开。直达生效日期后，就近显示设置、资料库和导出路径。回到四月时保留进度。
2. 展开步骤时并列展示收藏夹和链接数。更换收藏夹时清除上一份文件的生成与核对状态。Escape 关闭步骤并恢复焦点。
3. 生成失败时保留所选文件夹并提供重试。仅在本地生成包含标题与示例网址的 JSON，不含文章原文或真实阅读记录。
4. 区分请求下载与完成核对。读者打开文件后可自行确认数量，支持撤销，再次下载时清除确认。

[Example · 示例实现](../../../examples/gallery/arc.js) · [Browser checks · 浏览器验证](../../../tests/arc.mjs)

## Acceptance

Jump to a milestone on mobile and locate the next action without rereading the introduction.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#arc`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Jump to June** and check for **June 30**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show export steps**. Look for **1 · Open Settings**.
3. Use **Close steps** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-arc) · [Profile](../../../profiles/productivity/arc.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
