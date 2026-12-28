# Replicate · Reproduce an inference result

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L459)

**给参与者的任务**　你改了下次实验的种子，但同事想重现已经保存的那幅山景。该把哪套参数发给他？

## 推理结果复现 · User decision

A designer tweaking a seed wants to send a colleague the parameters that produced the saved image.

**体验目标**　代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。

## Journey · 操作路径

**试走路径**　改变种子，对比快照与草稿，再还原并确认没有差异。

`Change seed to 92` → `Diff parameters` → `Revert to 41`

After **Diff parameters** look for `+ seed 92` · After **Revert to 41** look for `No changes`.

## Transfer and evaluation · 迁移与验证

Transfer to saved chart queries with an immutable execution ID. Reproducing the draft instead of run 17 counts as failure.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Let the output image own its parameter snapshot. Provide a separate path to copy current edits when a seed diverges from the rendered image. See the [run control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/replicate/DESIGN.md).

复现参数归属成图，当前改稿另行复制。

## Design preservation · 视觉保护

Warm paper, monospaced code wells and square example images make parameters and outputs easy to pair.

Bind each preview to a frozen input snapshot. Offer a copyable invocation for that snapshot and mark subsequent edits as pending.

**Trade-off** — A live code block bound only to current controls can misrepresent an earlier result.

## Reproduce the saved output

Keep the saved run immutable. Compare pending parameters against the snapshot and flag exactly what a new run would change.

Bind each image to the model revision and parameters used to generate it. Never rewrite the saved seed during editing. On failed execution keep both the draft and the last successful result. Stack the snapshot immediately under the image on mobile.

**交互取舍**　把已生成图片的参数锁定为快照，调整种子后可逐项比较，恢复后差异归零。

## Snapshot ownership · 快照归属

1. Run 17 owns its image and frozen model revision, seed and crop. Selecting another output changes the displayed snapshot and download together. Keep edits in a separate draft, including when switching back to Run 17.
2. Validate whole decimal seeds from 0 to 9999. Keep invalid text visible, disable running and copying that draft, and allow copying or downloading the previous output. The seed shortcut changes only the seed. The crop stays as chosen.
3. In the enhanced page, compare the draft with Run 17 even when the latest result is on screen. Restoring the seed must leave any crop difference visible. Report copy success only for the requested block. If the clipboard fails, keep JSON selectable. Ignore a draft receipt that arrives after another edit.
4. Only replace the latest result after rendering succeeds. On failure keep the draft, the previous image and its inputs, then allow retry. This sample keeps Run 17 and the latest successful result for one visit. Download an image before replacing it. The illustration runs locally with a fictional model name.

1. Run 17 的成图、模型版本、种子和裁剪比例组成不可变快照。切换结果时同步切换快照与下载文件，保留草稿。
2. 仅接受 0 至 9999 的十进制整数种子。保留错误输入，禁用运行及复制该草稿，仍可复制旧快照和下载旧图。恢复种子时不改裁剪比例。
3. 体验版始终与 Run 17 对比。若只还原种子，仍要显示裁剪差异。复制反馈归属所选代码块，失败时允许手动选择 JSON。草稿变化后忽略之前的回执。
4. 只有渲染成功后才能替换最近结果。失败时保留草稿、上次成图及快照，允许重试。本地示例以虚构模型名绘制插图，本次访问仅保留 Run 17 和最近一次成功结果，替换前可下载图片。

## Acceptance

Change the seed after generation. Copying the previous run still yields its original seed and version.

Select seed 92 and Square. Copy Run 17 and verify it still contains seed 41 and landscape. Render a new result, restore the original inputs, simulate a failed render and retry. The original PNG should be reproducible in the same browser. Compare the downloaded bytes and the JSON using the [browser checks](../../../tests/replicate.mjs).

选择种子 92 和正方形，复制 Run 17 并确认仍为种子 41 和横图。生成新结果，还原原始参数，模拟失败后重试。在相同浏览器中比较下载的 PNG 字节和 JSON。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#replicate`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Change seed to 92** and check for **Unsaved seed 92**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Diff parameters**. Look for **No changes**.
3. Use **Close diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-replicate) · [Profile](../../../profiles/ai/replicate.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
