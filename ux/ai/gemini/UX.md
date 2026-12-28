# Gemini · Compose with attachments

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L316) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gemini/DESIGN.md?plain=1#L375)

**给参与者的任务**　团队马上要开会。先发一版能确认的试点进展，再补上四月至六月的骑行量变化。你能确认每一版用了哪些文件吗？

## 带附件提问 · User decision

A researcher can proceed with the report alone but needs to distinguish omitting a chart from fixing its upload.

**体验目标**　悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。

## Journey · 操作路径

**试走路径**　移除失败图表，查看现有材料能回答什么，再恢复图表并只重试这一份。

`Remove chart.png` → `Check sources` → `Undo removal` → `Retry chart.png`

After **Retry chart.png** look for `Uploading`, then `chart.png · Ready`. The report stays available while the chart transfers.

## Transfer and evaluation · 迁移与验证

Ask researchers to predict which question can be answered before each send. Compare wrong-source submissions, accidental chart omissions and repeated report selections. If they expect ride counts after removing the chart, review the wording beside Send before changing the layout.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Keep retry on the failed attachment chip above the floating composer. If files form a single signed package, validate and retry the package together.

散件逐个重传，签名包按整体校验与重试。报告可独立支持站点进度，图表才包含骑行量。如果业务强制要求两份材料齐全，则取消仅凭报告发送的路径。

## Design preservation · 视觉保护

See the [local DESIGN.md](DESIGN.md) for the rail, composer, attachments and open menu states.

Keep the question and its files together. Let the researcher inspect coverage, recover one file and check the sources behind the answer.

**Trade-off** — A retry for the whole message repeats the report upload. Silently omitting the chart lets a partial answer look complete.

## Recover one upload

Show what the attached files can answer. Retry the chart in place or send just the report and add the missing evidence to a revision.

A failed transfer is different from an intentional omission. Keep Send unavailable during a failure or transfer. Removing the chart makes the report eligible and tells the researcher which part of the request cannot be answered. A local preview of the failed file does not make it a source.

- **Read the sources.** Open a file by name. The report covers new stations. The chart supplies weekly rides. **Check sources** shows the coverage of ready files without replacing the question. **Hide source check** returns to the same draft.
- **Recover one file.** Retry beside the failed chip. Show progress on that file and keep the question editable. Removing a pending chart invalidates its completion. Switching chats keeps each transfer with its owner. For a real service, reconcile a lost receipt before retrying by upload ID.
- **Send what is available.** Name the files that contributed to the answer. A report-only result names the missing measurement. **Add chart & revise** brings the original question back and attaches the chart. Require an explicit second send before using the new figures.
- **Keep navigation predictable.** Anchor the desktop rail toggle at the same point when the rail collapses. On a phone use a modal menu, return focus on Escape and keep file recovery in the composer. Never start another upload on a resize.
- **Choose the answer format.** Open the format pill beside Send. Focus the applied option on opening. Arrow keys move focus without committing. Enter or Space applies the choice. Escape cancels and restores focus. Keep the choice with this draft through retries and use it for both the answer and its text export.

**格式选择**　展开时聚焦当前格式。方向键浏览，回车或空格确认，Esc 取消。切换会话时分别保留选择，下载结果沿用当前回答的格式。

**交互取舍**　先看附件能回答什么。可单独补传图表，也可先用报告生成摘要，再带着原问题补齐数据。

## Acceptance

On desktop and mobile, select Bullets, reopen the menu, move focus to Brief and cancel. Check focus return, the unchanged question and the saved Bullets choice. Reopen and confirm Brief.

Send only the report and verify that the answer contains no ride figures. Add the chart to the same question and check the 50% increase against the two cited sources.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#gemini`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Remove chart.png** and check for **Ready to send**.
2. In **DESIGN.md + UX.md**, choose **Check sources**. Read **What the answer can cover**. Send the report and save the answer. Check that no ridership number appears in the file.
3. Choose **Add chart & revise**. Confirm the original prompt and report remain, then send again. Weekly rides grew from 1,240 to 1,860. Open the chart to verify the change.
4. Reset. Start a retry and immediately remove the chart. Wait two seconds. Check that the removed file stays out of the answer. Repeat using a keyboard and at phone width.

The [offline browser checks](../../../tests/gemini.mjs) exercise the local simulator. No network upload or model inference occurs.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-gemini) · [Profile](../../../profiles/ai/gemini.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
