# Midjourney · Compare image variations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/midjourney/DESIGN.md?plain=1#L511)

**给参与者的任务**　对比候选图的地平线位置。请说明你如何保证换图时参考画面和观察比例一致。

## 生成图变体评选 · User decision

An art director must judge a horizon against the same reference crop while switching between two candidates.

**体验目标**　浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。

## Journey · 操作路径

**试走路径**　放大成对画面，换到候选 B，再缩回全图，核对参考图与两侧种子。

`Zoom pair` → `Candidate B` → `Fit pair`

After **Candidate B** look for `Both crops` · After **Fit pair** look for `Seed 78`.

## Transfer and evaluation · 迁移与验证

In a print proof lock zoom only for equal page sizes. Record any vote made with unequal crops or a forgotten reference.

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Pin the reference outside the candidate grid and couple zoom only for comparable crops. Free the two views when aspect ratios hide different regions. See the [proof control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/midjourney/DESIGN.md).

同构图联动缩放。裁切范围不同，允许分别检查边缘。

## Design preservation · 视觉保护

The indigo ASCII landing treatment gives way to a light workspace that leaves room for image color.

Use the quiet workspace for a contact sheet. Pin one reference and synchronize zoom between it and the candidate.

**Trade-off** — Carrying the dark splash artwork into the comparison area would bias contrast judgments.

## Keep a comparable crop

Lock both crops to the same magnification so the horizon remains comparable as candidates change. Keep each seed with its image.

Use one normalized zoom center for both frames. On narrow screens stack the crops with their seed labels or alternate them at the same scale. If a candidate fails to load, retain the reference and identify the missing seed before allowing a comparison.

**交互取舍**　同步放大参考图和候选图，再切换候选图，保持取景和倍率一致，种子跟图走。

## Inspect the shoreline · 核对湖岸线

The square cover should keep the lake in the lower third. Compare the shoreline against **Guide** before judging color. Switch from morning to dusk at the same scale. The red canoe helps locate the same detail in both pictures. A similar canoe position alone does not prove the shoreline matches.

| Action | Result to check |
| --- | --- |
| Open the framing menu | Focus starts at the selected ratio. Arrow keys, Home and End move focus. Enter applies one crop to both prints. Escape returns focus without changing the ratio. An outside click dismisses the list. |
| Zoom and move | The base page lets the reviewer inspect edges independently. **Zoom pair** links the two frames at 170%. Drag either image or use its arrow keys. Keep both offsets within the image bounds. The guide travels with the print. **Fit pair** restores the complete chosen frame. |
| Compare a new variant | Keep reference 07, framing, magnification, pan and divider position. Change the candidate name, seed and image together. The divider controls visibility only. Use the center band to slide, or the arrow keys on the handle. Drag elsewhere to pan when magnified. |
| Lose a proof | Suspend overlay, identify the missing seed and block a new pick. Retry that file in place. Preserve the other proof and the previous pick. Resume overlay and enable selection once both images are available. |
| Choose a cover | Save one candidate and its print ratio. Inspection zoom, guide and divider stay out of the saved proof. Changing the view leaves the pick intact until the reviewer selects **Replace pick**. **My pick** shows the saved framing. **Download original** returns the uncropped source. Removal clears the local pick and keeps the comparison available. Reload ends the session. |

先看湖岸在哪一侧越过下三分线，再评估晨光与暮色色调。切换候选图时保留参考图、画幅、倍率、平移和分隔位置。拖动中间滑杆改变显露范围，放大后拖动画面其他位置联动平移。图片缺失时退出叠图并暂停新选图，重试成功后恢复。选片只记录候选图和交付画幅，下载保留原图。刷新页面后清除本次选择。

## Reference and proposed test · 参考依据与验证提案

[Midjourney inspiration images](https://docs.midjourney.com/hc/en-us/articles/32040250122381-Inspiration-Images)　An inspiration image can influence generation. Pair inspection is a separate proposal. Place a flaw near the edge of a portrait and compare it with a landscape crop. Record whether the reviewer can find the flaw without losing the reference.

参考图可影响生成。把瑕疵放在竖图边缘，与横图对比，观察审阅人能否保留参考图并找到瑕疵。

## Acceptance

Zoom and change the candidate. Verify the same crop, reference and seed labels remain identifiable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#midjourney`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Candidate B** and check for **Seed 78**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Zoom pair**. Look for **Both crops · 170%**.
3. Use **Fit pair** to reverse the change. Repeat with the keyboard and on a phone.
4. On both pages, open the ratio menu, cancel, reopen and select Wide. Return to Square. Open and dismiss Art direction. Collapse and expand the desktop rail. Inspect an empty **My pick**, save B, switch to A and check that the saved seed remains 78. Replace it, download and remove the pick.
5. In the linked view, enable **Guide** and **Overlay**. Drag the divider, zoom and pan off the center band. Switch candidates and check that the lake moves relative to the guide while the scale stays fixed. Close overlay and turn off the guide. Test an unreadable candidate and retry before picking.

Run `npm run midjourney:check` from the repository root for the two offline pages and their browser tests. The artwork was generated for this example. Seeds 07, 25 and 78 identify fictional records.

在仓库根目录运行上述命令，检查两版英文离线页面。逐一展开、选择、取消、关闭控件，核对焦点和选图结果。图像为示例生成，种子是虚构记录编号。

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-midjourney) · [Profile](../../../profiles/ai/midjourney.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
