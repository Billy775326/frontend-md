# Minimax · Choose a generation modality

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L464) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/minimax/DESIGN.md?plain=1#L520)

**给参与者的任务**　需要一段不能剪接的十二秒镜头。哪种模型可以交付，剩下的余量是多少？

## 多模态模型选型 · User decision

A producer needs an uninterrupted twelve-second shot and cannot hide a shortfall with a cut.

**体验目标**　渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。

## Journey · 操作路径

**试走路径**　按十二秒连续镜头选型，试改为八秒并撤销。收起再展开时间轴，核对余量后清除时长限制。

`Require 12 seconds` → `Use 8 s` → `Undo duration change` → `Hide timeline` → `Show timeline` → `Clear duration`

After **Show timeline** look for `3 s spare`.

## Transfer and evaluation · 迁移与验证

For an audio render distinguish one-take limits from a stitched total. Ask which model can deliver without an edit.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Use gradient tiles to enter a medium, then compare duration within one format. For mixed media, review the deliverable for each family separately. See the [library control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/minimax/DESIGN.md).

渐变卡先分媒介，同格式比时长，跨媒介按需求验收。

## Design preservation · 视觉保护

Colored gradient cards differentiate model families. A white comparison matrix can hold exact capability values.

Start with output type, then align duration, input limits and supported formats for eligible models. Carry the selection into a trial.

**Trade-off** — A carousel makes people memorize limits across slides.

## Explain the constraint

Translate the shot duration into remaining capacity for each model. Expose the exact shortfall so a creator can change the model or shorten the take.

Check duration and format independently. A missing capability is unverified. If no model qualifies, let the creator relax duration explicitly. Keep the requested seconds in the heading when cards stack.

**交互取舍**　把镜头时长换算成可用余量，明确哪一款需要缩短几秒，保留不兼容项供比较。

## Decide whether one take fits · 判断单次生成能否交付

The Aurora producer needs one wide MP4 shot. The two trial models have fictional limits of 15 and 8 seconds. At 12 seconds, Motion XL has 3 seconds left and Motion S falls 4 seconds short. Two clips would break the camera move. A shorter take requires an explicit change to the brief.

| Interaction | Feedback, recovery and retained data |
| --- | --- |
| Choose a family | Video owns seconds, format and framing. Text, music and speech show their own inputs and outputs. Leave and return to Video with its request intact. Only the selected family's fields may enter a trial. |
| Inspect timing | Before applying a duration, **Show timeline** previews the comparison without restricting the models. Applying requirements opens the timeline in the UX version. Hiding it preserves the decision. Compare the maximum and request on a single scale even when both fall short. |
| Edit requirements | Keep changes provisional. **Apply** accepts whole seconds from 1 to 30 and commits duration, format and ratio together. A validation failure keeps the choices and focuses the field. Cancel or Escape restores the previous request and focus. **Clear duration** keeps format and framing. |
| Explain an exclusion | Check each capability independently. Show all failed checks. WebM is unverified for Motion XL and unsupported for Motion S. Neither can be selected for WebM. If neither qualifies, keep both records available for inspection. |
| Revise duration | Offer **Use 8 s** only when timing alone rules out Motion S. Apply the new duration to both rows, confirm the exact fit and offer one-step undo. A new manual request supersedes the prior revision. Never change the saved plan when revising filters. |
| Review a trial | With no duration filter, require a duration within the selected model's limit. Otherwise carry the exact applied value. Require a direction. Cancel leaves the saved plan unchanged. A successful save shows the plan in place. Close returns to the model. **My trial** reopens the last saved plan for JSON download. Replacement requires an explicit submission. Reload clears the plan. |

视频选型独立判断时长、格式和画幅。仅预览时间轴时不改变可选项。明确应用要求后，展示适用模型及淘汰原因。只在缩短时长可以解决全部问题时提供对应操作，支持一步撤销。无法核实的能力保留为未知，禁止直接试用。更改条件不覆盖已保存的计划。切换文案、音乐、语音时不携带视频参数。

## Acceptance

Choose video, then require a duration only one option supports. Explain each exclusion and preserve the chosen output type.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#minimax`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Require 12 seconds** and check for **Limit exceeded**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show timeline**. Look for **4 s short**.
3. Use **Hide timeline** to reverse the change. Repeat with the keyboard and on a phone.

4. Apply 12 seconds and switch to 8 seconds in the UX page. Verify both qualify. Undo and confirm Motion S is short again. At 16 seconds, both should fall short. Try 15 seconds and check the exact boundary.
5. Open **Edit requirements**. Change the ratio, cancel and reopen. Try a fractional duration with WebM and confirm the choices survive validation. Correct it, then check both format reasons. Clear duration and confirm format restrictions remain.
6. Return to MP4, 16:9 and 12 seconds. Save Motion XL, close the result, cancel an edit and download the original plan. Replace it with a text trial and verify the exported JSON omits seconds and crop. Refresh to check the empty state.

Run `npm run minimax:check` at the repository root for the two offline pages and their [browser checks](../../../tests/minimax.mjs). The trial produces a local plan only. No media, external API call or charge is involved.

在仓库根目录运行上述命令。分别核对桌面与手机上的切换、确认、取消、错误恢复和下载内容。试用仅生成本地计划，刷新清空。模型名称和能力为示例数据。

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-minimax) · [Profile](../../../profiles/ai/minimax.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
