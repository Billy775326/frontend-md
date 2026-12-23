# Workflow gallery · 交互对照图库

[UX questions · 问题索引](https://github.com/Billy775326/frontend-md/wiki/UX-Questions) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [Profiles](../../profiles/README.md) · [中文目录](../../docs/catalog.zh-CN.md)

[Download the repository](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip), extract it and open [index.html](index.html) from disk. Search by name or Chinese task. The fragment identifies a profile, for example `index.html#slack`. No server, login or installation is needed.

下载仓库并解压，打开 `examples/gallery/index.html`。按名称、中文任务或分类选择示例。也可以在文件地址末尾添加 `#slack` 直接定位。页面可离线使用，操作控件使用英文，任务和取舍说明提供中文。

| View | What to inspect | 观察重点 |
| --- | --- | --- |
| Before | A noninteractive counterexample reconstructed from the trade-off | 优化前为静态反例，展示原先的交互问题。 |
| With UX.md | The same task with a proposed layout and controls | 优化后可以点击场景内的控件，观察入口与信息层级。 |
| Show result | Runs the highlighted example action from the initial layout | 查看结果会从初始界面执行指定操作，显示操作反馈。 |
| Reset | Clears local drafts and starts the example again | 重置清空当前草稿，重新开始。 |

## Compare one decision

Try [Slack](../../profiles/productivity/slack.md). A generic composer leaves the destination unclear. In the proposed layout, type a draft under **Launch plan**, switch to **Sprint notes**, then switch back. The reply stays with its thread. Compare [IBM](../../profiles/media/ibm.md) and [monday.com](../../profiles/productivity/monday.md) to see when a row action helps and when it takes space away from comparison.

以 [Slack](../../profiles/productivity/slack.md) 为例。先看反例中模糊的接收范围，再在优化后的 **Launch plan** 里输入草稿，切换到 **Sprint notes** 后返回。检查两条讨论是否分别保留输入。对照 [IBM](../../profiles/media/ibm.md) 与 [monday.com](../../profiles/productivity/monday.md) 还可以比较何时适合保留行内操作。

The examples isolate one decision per profile. Before frames are fictional, not historical screenshots. The diagrams, amounts, dates, accounts and measurements are illustrative. Media, execution, transactions, delivery and service responses are simulated locally. A scenario does not implement the referenced product or establish a usability improvement. For a longer editable workflow, use the [monitoring demo](../queue/index.html).

各示例只演示一个交互决策。反例不是品牌历史页面。图形、数值、账号和日期为示意，媒体、执行、交易、投递与服务返回均为本地模拟。是否更好用需要真实用户验证。完整的编辑、失败重试与回收站恢复请查看[监测示例](../queue/index.html)。

## Maintain the gallery

After [browser setup](../../README.md#verification), run from the repository root.

| Command | Effect |
| --- | --- |
| `npm run gallery:offline` | Bundle CSS, scripts and the project license into `dist/frontend-md.html` for offline use. |
| `npm run gallery:check` | Check profile text and exercise all examples with pointer and keyboard at two viewport widths. |
| `npm run gallery:refresh` | Replace the three PNGs per profile, refresh the marked blocks in profile Markdown and stage Wiki Markdown in `wiki-preview/`. Review changes before publishing. |

The refresh command only writes local files. It leaves the remote Wiki untouched. The [gallery styles](gallery.css), [shared renderers](components.js), [counterexamples](before.js), [catalog](catalog.js) and [category scenarios](scenes) are plain browser files. The markup helpers accept only repository-authored text. User drafts are restored as input values.

To refresh only the Markdown after editing navigation, run `node scripts/gallery-docs.mjs --write` from the repository root with Chromium installed. Review the changes to the profiles and the staged `Gallery*.md`, `Example-*.md` and `UX-Questions.md` pages. Keep the Wiki home pages, tutorials, sidebar and footer under manual control. Preserve the `Example-` page names when editing headings so profile links keep working.
