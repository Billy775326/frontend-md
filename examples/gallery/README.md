# Workflow gallery · 交互对照图库

[UX questions · 问题索引](https://github.com/Billy775326/frontend-md/wiki/UX-Questions) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [Profiles](../../profiles/README.md) · [Enterprise workflows](../../enterprise/README.md) · [中文目录](../../docs/catalog.zh-CN.md)

[Download the repository](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip), extract it and open [index.html](index.html) from disk. Search by name or Chinese task. Append `#slack` to the local file address to open the Slack example directly. No server, login or installation is needed.

下载仓库并解压，打开 `examples/gallery/index.html`。按名称、中文任务或分类选择示例。也可以在文件地址末尾添加 `#slack` 直接定位。页面可离线使用，操作控件使用英文，任务和取舍说明提供中文。

## Five starting points · 五套精选

Select **5 highlights** and open **Full page**. Try to establish what a study covers (Anthropic), retain the writer’s voice (Claude), review two plans (Linear), compare remaining work (IBM) or verify a configuration (Apple). [Each brief](../../FRONTEND.md#five-user-journeys) includes a recovery exercise. Both screenshots and their text alternatives show the same primary action. Try the additional UX action separately after reset.

点 **5 highlights · 精选**，选中一套后点 **整页查看**。按[流程说明](../../docs/FRONTEND.zh-CN.md#五套完整流程)完成任务，再试一次中断和恢复。两版截图和对应文字都展示同一步操作。重置后可另试 UX 版的专属操作。

## Compare the same page · 同一页面的两种实现

| Version | What to inspect | 观察重点 |
| --- | --- | --- |
| DESIGN.md | The visual reference informs the page. Try the main action and open the supporting section. | 根据视觉规范实现常规页面，主任务可以操作，可从页首查看补充资料。 |
| DESIGN.md + UX.md | The same data and task with contextual controls and navigation. | 使用相同数据，按任务组织上下文、焦点、核对和返回路径。 |

Open the [task UX.md index](../../ux/README.md) for the visual basis, decision and recovery requirements. All 134 pairs show the same primary action. Start a new trial for the sequence shown below the demo. Keep the steps together without resetting. For example, in **Cohere** select **Compare recall**, then **Support tickets**. The comparison disappears because run B has no matching score.

[体验设计与取舍目录](../../ux/README.md)记录视觉依据、设计决策和异常恢复。134 套的每组图都在同一步截图。另开一轮按页面下方的路径连续操作，中途不用重置。以 Cohere 为例，先选 **Compare recall**，再选 **Support tickets**。由于 B 缺测，原先的分差会消失。

In the [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery#user-content-categories), select a template name in the category index to jump to its comparison. Select either thumbnail to expand both screenshots in place. Select the same row again to collapse it, or use Enter or Space with the row focused. **Open PNG** opens the original separately. Each walkthrough includes a text version of each result and links to the files on GitHub.

在 [Wiki 图库](https://github.com/Billy775326/frontend-md/wiki/Gallery#user-content-categories)选择分类，点模板名定位到本页的对照图。点任一缩略图就地展开两张大图，再点缩略图收起。键盘聚焦到缩略图组后可按 Enter 或空格切换。“打开原图”单独打开 PNG。图片无法加载时，进入完整案例查看每版的操作结果文字或仓库截图。

**Full page** hides the catalog. Use **Esc** to close an open preview or return from details before exiting full page. **Reset** clears local changes. Switching versions keeps the current task step and drafts.

点击“整页查看”隐藏图库目录。按 Esc 依次退出图片预览、资料详情或整页模式。切换版本会保留任务进度和草稿，“重置”清空本页修改。

- [Character.AI](../../profiles/ai/character.md) — Select **Local flavors** and choose **Keep conversation**. Dismiss the sign-in prompt with **Keep exploring**. The selected topic stays visible. 切换京都话题，关闭登录提示后检查对话是否保留。
- [IBM](../../profiles/media/ibm.md) — In the second version filter for `Orion`, open the task, then inspect **Monitoring plan** and return. Try an unmatched query and clear it. 在第二版筛选模型，查看计划后返回，再检查无匹配时如何恢复。
- [Slack](../../profiles/productivity/slack.md) — Edit the draft under **Launch plan**, switch to **Sprint notes** and back, then switch versions. 检查每个讨论串是否保留自己的草稿。
- [Nike](../../profiles/commerce/nike.md) — In the second version select **Sunset**, enlarge the shoe and press Esc. Check the size and keyboard focus. 切换配色，打开大图再退出，核对尺码和焦点。

## Character.AI · Kyoto guest chat

Open `index.html#character` and choose **Local flavors**. Send `I have 20 minutes`. Try bookmarking just Mika’s reply, leaving a draft and switching topics. **Trip notes** can take you back to the message. The portrait is an original illustration generated for this example. No sign-in, network requests or persistent storage are involved.

在京都试聊页选择 Local flavors，输入 `I have 20 minutes`。收藏 Mika 的回复，保留未发送的草稿，再试着切换话题、返回原消息。对话和收藏仅在本页保留。两份独立 HTML 内嵌同一张原创角色插画，可离线使用。

## Claude · Letters from the coast

Open `index.html#claude`. Accept the shorter crossing, then rewrite the second sentence in the first person. **Try in paragraph** lets you compare the new line with the version saved by **Download draft**. Apply your wording, undo only the second edit and compare downloads. The essay and two suggestions are fictional. Reloading resets the session.

在海岸随笔中先缩短渡海那句，再改写第二句。用 Try in paragraph 对照试读稿与交稿，应用后单独撤销第二处，核对下载的两个文件。两版均可离线改写，刷新后恢复初稿。

## Cohere · Retrieval benchmarks

Open `index.html#cohere`. Compare manuals, switch to **Support tickets**, and load **Tickets v2** for Run B. Check **Account access** before deciding which run to use. **Export CSV** contains only the selected collection. Both snapshots and the ranked answers are fictional local fixtures. No model runs or uploads occur.

先看手册分差，再切换到工单，为 B 载入 Tickets v2。核对 Account access 的漏答和正确答案排名。CSV 只导出当前数据集，缺测留空。所有数字和示例都来自本地模拟数据。

## DeepSeek · A first question on the train

Open `index.html#deepseek`. Save the tides question and press the arrow. When the connection drops, change the wording, retry and inspect the queued question. Edit it or cancel the send. **Reconnect & send** returns a local sample reply. **Download Q&A** saves the final exchange. The sky is an original generated image shared by both pages.

在火车上准备海洋科学课的提问。先存一份潮汐问题，模拟断网后改写并重试。排队后可以改写或取消发送，确认重连后下载最终问答。连接变化、笔记和回答均为本地模拟，刷新会清空会话。

## ElevenLabs · Cast the opening scene

Open `index.html#elevenlabs`. Both versions start paused at the third line. Play or scrub the same two 20-second readings. In the UX version, choose a line and compare it in both voices. Pick one narrator, preview the other and download the chosen full take. The fictional drama uses two original English readings generated with Sound and matched to −22 LUFS. The recordings are local MP3s. There is no voice service connection.

为广播剧片头选旁白。两版都能拖动波形、切换声音和下载完整录音。体验版可点选台词，按顺序对听同一句。选定后再试听其他人，下载对象仍为已选旁白。刷新会清空选择。

## Gemini · Prepare a bike-share update

Open `index.html#gemini`. Preview the local report and chart. The chart starts with a simulated upload failure. In either version, remove it and send the report. Use **Brief** or **Bullets** beside Send to format both the answer and its download. In the UX version, use **Add chart & revise** to keep the question, then send again and compare the downloaded answers. The plus button attaches samples from **Project files**. Answers use a template based on the supplied files. No external service is called.

为团队准备共享单车试点简报。先移除图表，核对报告能支持哪些结论。在发送按钮旁选择简短段落或要点列表，下载文件沿用该格式。体验版可单独重试图表，或先发送报告再补齐图表。新建会话后可从侧栏返回草稿。附件为本地示例，上传进度和回答均为模拟，刷新会清空会话。

## Hugging Face · Hand off a model revision

Open `index.html#huggingface`. Find **field/atlas** and compare Shipping scores. In the baseline, open **Use this model** and check **Pin to b22**. In the UX version, open **Preview pinned import** and switch owners while it stays open. Copy the code and compare its commit with **Files and versions**. Select **Previous** to test recovery. The demo uses fictional IDs and never downloads a model.

给同事交接 field 维护的模型。在两版分别复制导入代码，检查仓库名和提交号。展开版本菜单选择历史版本，验证失败后能否重试并恢复预览。所有评测和版本均为本地样例。

## Jobright · Triage design roles in Portland

Open `index.html#jobright`. Choose **Hybrid**. Check the job details and save a role. In the UX example, compare the evidence under **Check portfolio fit** and apply **Fits my schedule**. Hide the last result and undo. Orbit Works simulates a failed first dismissal so you can test Retry. All jobs, scores and portfolio projects are local examples.

选择混合办公，检查到岗天数未知和超过三天的职位如何呈现。隐藏最后一条结果后，撤销并核对收藏、筛选和展开状态。Orbit Works 首次隐藏模拟写入失败。刷新会清空本次选择。

## LangChain · Trace a travel request

Open `index.html#langchain`. Select each of three search calls and inspect its JSON. In the UX version, use **Plot call times**, then **Slowest first**. Check that sorting keeps the same span selected. Use **Select slowest** and copy its reference. Export the trace and check that the ticket result body is absent. The trace is fictional and runs offline.

追踪一次旅行规划请求。按耗时排序，核对原调用和父级仍然一致。定位最慢搜索，复制完整引用，再检查导出中是否保留受限调用的耗时并省略正文。

## Midjourney · Choose a print cover

Open `index.html#midjourney`. Compare the lake against its reference. Zoom each frame independently, then try **Zoom pair**, **Guide** and **Overlay** in the UX version. Switch to dusk and slide across the shoreline. Save a proof in **My pick** and check its framing before downloading the original. The three paintings were generated for this offline example. Seed numbers are fictional.

对照山景封面时，先分别放大，再切换体验版联动平移。打开辅助线和叠图，观察暮色版湖岸相对下三分线的位置。选图后查看保存的画幅，下载原图。

## MiniMax · Plan a continuous product shot

Open `index.html#minimax`. Choose **Require 12 seconds** for the Aurora camera launch. Check which video model fits. In the UX version try **Use 8 s**, undo and compare the two bars. Change the format to WebM, then restore MP4. Review a compatible trial and download its JSON plan. The models and capabilities are fictional.

为相机发布片选择能一镜到底的模型。比较十二秒需求与两种上限，尝试缩短后撤销，再验证格式不兼容时的提示。试用仅保存本地计划。

## Mistral AI · Choose a deployment path

Open `index.html#mistral.ai`. Select **Self-managed** and inspect Lab 01. On the UX page compare the required memory with the available amount, use Lab 02 and undo. Open **Review requirements**, switch to **Hosted** and check who manages the hardware. Confirm an eligible selection and download the plan. All inventory and region rules are fictional.

切换到自建主机，核对内存缺口并尝试替换和撤销。保持清单展开，切回托管后核对区域、访问确认和硬件责任。计划下载仅包含当前路径的数据。

## Ollama · Verify a local installation

Open `index.html#ollama` and choose **Linux**. Copy the install and version commands separately or save the practice guide. On the UX page, choose **Sample 1.1.0** and check the output. Correct it, switch to Windows and return. The Linux draft remains and needs another check. The sample packages are fictional. The page cannot run commands or inspect your device.

在 Linux 下分别复制安装与版本命令。在体验版核对旧版本样例，修正后切换到 Windows 再返回。Linux 草稿保留，核对结果已清除。页面仅比较示例或粘贴的文本，不执行命令或读取设备状态。

## OpenAI · Browse a publication archive

Open `index.html#openai`. Choose **2024** and **Reports only**. In the enhanced edition select **Water**, open **A place for rain** and save it. Read the appendix, return and check which headline has focus. Open the reading list, remove the report and return to the same filters. The six publications are fictional.

选择 2024 年和仅报告。在体验版筛选水资源，打开并收藏《A place for rain》。展开附录后返回，核对文章焦点。进入清单移除收藏，回到原先的筛选。六篇出版物均为虚构示例。

## OpenCode AI · Compare terminal commands

Open `index.html#opencode.ai`. Choose **Multiline** and copy the command. In the enhanced page open **Explain --format**, paste the command and choose **Compare text**. Add the shell prompt or append the output and compare again. The fictional command is never executed.

选择多行并复制命令。在体验版展开格式参数说明，粘贴命令并核对。加入提示符或在末尾附加输出后再次核对。示例使用虚构命令，全程不执行。

## Perplexity · Check answer citations

Open `index.html#perplexity`. Compare the daylight and pigment passages. Close the most recent one with Escape. Open **Field notes**, read the saved copy and add it to the notebook. Download the text and check the reference next to each claim. The three sources are fictional.

对照日照和色素两条材料，按 Esc 收起最近打开的一条。读取田野记录副本并保存到笔记，下载后核对各条主张与资料出处。三条资料均为虚构示例。

## Replicate · Reproduce a run

Open `index.html#replicate`. Set the seed to 92 and choose **Square**. In the enhanced edition compare the draft with Run 17. Copy the snapshot and the draft separately, run the local illustration and switch back to Run 17. Only the original and latest successful result are retained for this visit.

选择种子 92 和正方形，在体验版比较草稿与 Run 17。分别复制快照和草稿，在本地生成插图后切回原图。本次访问只保留原图和最近一次成功结果。

## Runway · Trim a video shot

Open `index.html#runwayml`. Trim the 16-second original to frames 96–239. In the enhanced edition, preview the loop and check that it stays in the valley. Adjust the marks, compare the pending loop with the applied duration and save the JSON edit list. The silent animation runs locally at a 24 fps time base.

裁切 16 秒原片，保留第 96 至 239 帧。在体验版循环预览，确认没有切到湖面。修改标记，对照草稿循环与已应用片长，保存 JSON 剪辑清单。无声动画按每秒 24 帧的时间基准在本地绘制。

## Together AI · Estimate inference capacity

Open `index.html#together.ai`. Double the eight-worker baseline, then use hourly rates. Compare 4,800 additional requests per hour with 1,500 spare. Match demand to see how 14 workers cover the same stream. Clear the per-worker rate and restore it without losing the scenario.

打开 `index.html#together.ai`，把基线翻倍并切到小时口径。区分每小时比原来多处理的 4,800 个请求和满足需求后剩余的 1,500 个请求。按需求匹配到 14 个进程，清空并恢复速率，检查所选方案是否保留。

## v0 · Recover an earlier preview

Open `index.html#v0`. Compare Terra with Blue horizon. Restore v1, return to v2 and reopen the new copy. Build a headline with **Import route menu** checked to reproduce a missing file. Edit the draft before retrying the failed entry with local routes. Expand **Routes & access** and check which headline was recovered. All builds are local simulations.

打开 `index.html#v0`，比较两个封面。恢复 v1、返回 v2 并重新打开副本。勾选导入路线菜单触发缺少文件的错误。先改写草稿，再用本地路线重试失败版本。展开路线信息并核对标题。所有构建均在本地模拟。

## VoltAgent · Inspect a timeout

Open `index.html#voltagent`. Pause the local replay and filter to failures. Capture the selected timeout, simulate a disconnect and reconnect. Recover event #7, resume the stream and download the snapshot. Eight rows should be available, with just one event in the file.

打开 `index.html#voltagent`，暂停回放并筛选失败项。截取超时记录，模拟断线再重连。补回第 7 条，恢复跟随后下载快照。当前列表应有 8 条，文件中仍只有 1 条。

## xAI · Check a response migration

Open `index.html#x.ai`. Test the string client on v2.0 and switch to v2.1. Enable **Also accept result.text**. Try a number in place of the nested string, switch versions and come back. Restore the sample and verify that **Save original** downloads the unedited response. Both releases are fictional.

打开 `index.html#x.ai`，在 v2.0 测试字符串客户端，再切到 v2.1。勾选兼容读取，把嵌套字符串改成数字，切换版本后返回，恢复样本并检查原始响应下载。两个版本均为虚构示例。

## Bitbucket · Review a changed timeout

Open `index.html#bitbucket`. Load revision 8 and compare the approved timeout with the new one. Request a shorter timeout and load revision 9. In the approval dialog choose **Simulate a new push**. Check the new commit and the gateway margin before approving revision 10. The review is local.

打开 `index.html#bitbucket`，载入修订 8 并核对已批超时值。请求缩短超时后载入修订 9，在批准弹窗中模拟新推送。核对新提交和网关余量，再批准修订 10。操作只在本地生效。

## Cursor · Keep a relative unit

Open `index.html#cursor`. Reject the change to px and accept the size change. Move the font slider to 20 px and compare the two widths. Inspect or download format.ts. Undo the size change, simulate a local edit and refresh the diff. Undo after accepting again should now restore 11em.

打开 `index.html#cursor`，拒绝 px 并采纳尺寸修改。将字号调至 20 像素，比较两种宽度，查看或下载 format.ts。撤销数字，模拟本地修改并刷新差异。再次采纳并撤销应恢复为 11em。

## Expo · Check a build handoff

Open `index.html#expo`. Prepare the iOS note and enter I-12. Switch to Android. Correct the reported ID to A-28 and download the note. Apply the Candidate channel and verify both the QR and link disappear. Return to Internal. The sample URLs do not install an app.

打开 `index.html#expo`，准备 iOS 交接说明并输入 I-12。切换 Android，更正为 A-28 后下载。应用候选渠道，检查二维码和链接均消失，再恢复内测渠道。示例地址不会安装应用。

## GitHub · Verify a reply in context

Open `index.html#github`. Jump to Jo and try the reproduction. Filter to open tasks, open the second result and press Escape. Focus should return to #43. Use the enhanced standalone file with `#comment-18` to test a direct link and `#comment-19` to test a removed reply.

打开 `index.html#github`，跳至 Jo 并展开复现区域。只显示未关闭任务，打开第二行后按 Escape，焦点应回到 #43。增强版独立文件可通过 `#comment-18` 和 `#comment-19` 验证直接链接与已删除回复。

## GitLab · Inspect a retry plan

Open `index.html#gitlab`. Select Package and follow its prerequisite to Tests. Preview the three jobs, cancel and check the failure remains. Preview again, simulate Tests passing elsewhere and refresh. Start only Docs and Package, then advance the local runner.

打开 `index.html#gitlab`，从 Package 回溯到 Tests。预览三项任务并取消，确认失败仍在。再次预览，模拟其他执行器通过测试并刷新，只启动 Docs 和 Package，再推进本地执行器。

## Jenkins · Recover a failure after log rotation

Open `index.html#jenkins`. Jump to the error, pin it and append three lines twice. Check that 082 stays put. Return to the tail, revisit the error and rotate the log. Compare the saved lines 080–084 with the current download 092–099. Restart and try rotation without a bookmark.

打开 `index.html#jenkins`。跳到错误行并固定，连续两次追加三行。检查 082 行位置。读完最新日志，返回错误行并轮换。对比保存的 080–084 和当前下载的 092–099。重新演练，试一次未固定就轮换。

## Lovable · Keep a brief while trying a sample

Open `index.html#lovable`. Edit the book club brief. Try the garden sample, inspect Timing and check its outline. Go back to your brief and exclude Next meeting in your own outline. Simulate a build failure, retry and edit a note in the two-page local prototype.

打开 `index.html#lovable`。修改读书会需求，试用园艺示例，查看时间条件和示例提纲。回到自己的需求，在个人提纲中取消下次会议。模拟一次生成失败，重试后在两页本地原型中编辑笔记。

## Nuxt · Check a module list before handoff

Open `index.html#nuxt`. Prepare and copy the Nuxt 3 list. Switch to Nuxt 4, inspect Legacy charts and check the stale copy warning. Select Client, add Pointer trail and switch back to Server. Compare the held items with the new command. These are fictional packages for an offline exercise.

打开 `index.html#nuxt`，整理并复制第三版清单。切到第四版，展开旧图表并核对复制过期提示。切换到客户端渲染，加入 Pointer trail 后恢复服务端渲染。对照暂缓项和新命令。离线演练使用虚构模块。

## Raycast · Preview or launch

Open `index.html#raycast`. Preview Calculator, try an expression and press Escape. Open Calendar and check the launch count. Return to the search, press Down twice and Enter. Cancel removal, then confirm once and undo. All actions stay inside the local demonstration.

打开 `index.html#raycast`。预览计算器，输入算式并按 Esc。打开日历核对启动次数。回到搜索框，按两次向下键再回车。先取消移除，再确认一次并撤销。操作仅影响本地演练。

## Replit · Recover a first run

Open `index.html#replit`. Show launch history, simulate a lost retry response and change the brief. Create Field notes, then switch back to Notebook API. Check the process, open the preview and run the latest draft. Compare both responses and workspace IDs. No local server starts.

打开 `index.html#replit`。展开启动历史，模拟重试回执丢失并修改草稿。创建 Field notes，切回 Notebook API，检查进程、打开预览并运行最新草稿。核对两次响应和工作区编号。演练不会启动本地服务器。

## Retool · Compare address fields

Open `index.html#retool`. Choose Billing city, compare the two fields and add the same-city and blank samples. Reverse the row order, enable the home fallback and inspect the downloaded binding. Simulate a missing billing field. Confirm export pauses until a valid source is selected or restored.

打开 `index.html#retool`。选择开票城市，比较地址并加入同城和空值样本。倒序排列，启用居住城市回退并核对下载的映射。模拟开票字段缺失，确认暂停导出，直至恢复字段或选择其他有效来源。

## Storybook · Hand off a reproducible component state

Open `index.html#storybook`. Set the canvas to 640 px and choose Error variant. Hide the stories, copy the link and open it in another tab. Check the width and retry the upload. For a different file path, use **Save example** in `storybook_design_ux.html` and hand off the downloaded HTML.

打开 `index.html#storybook`，把画布设为 640 像素后选择错误变体。收起目录，复制链接到新标签页，核对宽度并重试。文件路径不同时，在 `storybook_design_ux.html` 中用 **Save example** 保存 HTML 交接。

## Superhuman · Recover an archived invoice

Open `index.html#superhuman`. View the March invoice and archive it. Check All mail, find NS-031 and undo. For a second trial, archive Paper Club under All invoices first, then North Studio under Unread only. Restore Paper Club first in All mail. Try Fail next sync before undo to check recovery.

打开 `index.html#superhuman`，查看三月发票并归档，在全部邮件找到 NS-031 并撤销。再从全部发票归档 Paper Club，从未读视图归档 North Studio，回到全部邮件先恢复 Paper Club。可在撤销前模拟同步失败并重试。

## Svelte · Keep two experiments independent

Open `index.html#svelte`. Set the counter to 42, add one and write a new quoted greeting. Reset the counter, run the starter and preview the original greeting. Restore both exercises. Look for 42 in the editor, 43 in the result and your exact greeting. Remove a closing quote and try the counter again.

打开 `index.html#svelte`，把初值设为 42、递增一次并改写问候语。重置并运行起始计数器，预览默认问候语。恢复两题，代码应为 42，结果为 43，问候语原样保留。删除末尾引号后再试计数器。

## Tailwind CSS · Inspect a grid at the breakpoint

Open `index.html#tailwindcss`. Inspect `grid-cols-1`, expand Measure breakpoint and compare 767, 768 and 769 px. The inspected rule stays open while the active class changes. On a phone, switch to Actual size and back to Fit preview.

打开 `index.html#tailwindcss`，选中 `grid-cols-1` 并展开测量，对比 767、768 与 769 像素。查看的规则保持展开，生效类随宽度切换。手机上可在原尺寸和适应宽度之间切换。

## Vercel · Verify the live target

Open `index.html#vercel`. Inspect the previous preview and choose Saved. Compare environments and review the plan, then simulate a production update. Check the removed link and review the new destination before saving the local JSON.

打开 `index.html#vercel`，查看上一条预览并选择 Saved。对比环境、复核计划，再模拟生产更新。核对将被移除的入口，重新复核目标后保存本地 JSON。

## Vite · Compare duration and share

Open `index.html#vite`. Select Transform, compare the previous build and show time shares. Find the plugin whose duration fell by 20 ms while its share rose. Remove the transform timing and restore it without losing the selected phase.

打开 `index.html#vite`，选择转换阶段、对比上次构建并展示占比。找出耗时减少 20 毫秒而占比上升的插件。模拟计时缺失，再恢复并核对选中阶段。

## Warp · Recall without running

Open `index.html#warp`. Recall the Atlas command into Shore, compare folders and press Enter in the prompt. Confirm that the simulation count stays at zero. Change the folder during review, then try a missing Atlas folder. Only Run simulation adds a result.

打开 `index.html#warp`，将 Atlas 的历史命令调回 Shore，对比目录并在提示行按回车。核对模拟次数仍为零。复核期间切换目录，再模拟 Atlas 失效，只有选择模拟运行后才会增加结果。

## Algolia · Inspect displaced products

Open `index.html#algolia`. Show movement and compare a 10-point title bonus with Boost title. Open Trail bag’s score and check which other products moved down. Submit soft case to start a new baseline.

打开 `index.html#algolia`，显示位次变化，对比标题加 10 分和加 20 分的结果。展开 Trail bag 的得分，核对其他商品的位次损失。提交 soft case 建立新基准。

## CircleCI · Keep a failure through a passing retry

Open `index.html#circleci`. Pin the timeout, hold the next retry and start it. Inspect the original log, switch commits and return. Finish the pending run and verify that both logs still identify the same commit.

打开 `index.html#circleci`，固定超时日志并挂起下一次重跑。检查原始日志，切换提交后返回。完成挂起的尝试，核对两份日志仍属于同一提交。

## ClickHouse · Follow a query through a sort

Open `index.html#clickhouse`. Sort by rows and compare q93 with q71. Sort by time and check the SQL. Limit the log to 15 minutes, return to the full hour and reselect q71.

打开 `index.html#clickhouse`，按扫描量排序，对比 q93 和 q71。按耗时排序后核对 SQL。切换到最近 15 分钟，恢复一小时范围后重新选中 q71。

## Composio · Inspect a calendar grant

Open `index.html#composio`. Preview the busy intervals, cancel and check both permissions. Review access, switch accounts and interrupt the callback. Check provider status before reconnecting, testing and revoking.

打开 `index.html#composio`，预览忙闲时段，取消后核对读写权限。重新查看并切换账号，模拟回调中断，先核实服务商状态，再连接、测试和撤销。

## Databricks · Attribute a row-count change

Open `index.html#databricks`. Follow the raw orders, expand the job path and inspect the import batch. Return to the cleaned version, switch reports and compare the deduplication counts.

打开 `index.html#databricks`，追到原始订单，展开作业路径并检查导入批次。返回清洗表，切换报表后对比去重数量。

## Docker · Verify the clipboard target

Open `index.html#docker`. Compare both v4 architectures, inspect the full digest and copy the sample command. Try v3 on ARM64 and the edge preview, then recover without changing the architecture.

打开 `index.html#docker`，比较 v4 的两种架构，查看完整摘要并复制示例命令。在 ARM64 下试用 v3 与 edge 预览，再保留架构恢复。

## HashiCorp · Review one removal in context

Open `index.html#hashicorp`. Filter to removals and mark the staging cache reviewed. Compare the same resource in Sandbox. Return to Staging and expire the plan before regenerating.

打开 `index.html#hashicorp`，只看删除项，标记预发布缓存已审核。在沙箱核对同名资源。回到预发布环境，模拟计划过期并重新生成。

## Mixpanel · Check each drop-off denominator

Open `index.html#mixpanel`. Inspect both returning visitor losses. Compare Previous 7 days with Launch day, then switch cohorts without changing the period.

打开 `index.html#mixpanel`，核对回访用户两个阶段的流失人数。比较上一个七天窗口和上线日，再保持时间窗切换人群。

## MongoDB · Preserve a nested field address

Open `index.html#mongodb`. Expand item 1, switch address formats and copy the city path. Inspect the zone key, load the shorter sample and check the fallback to the items array.

打开 `index.html#mongodb`，展开下标 1，切换路径格式并复制城市路径。查看区域字段，加载更短的样本，核对是否回到数组。

## Netlify · Keep a draft on its original preview

Open `index.html#netlify`. Write a note for build 41 and finish the newer build. Open the separate previews, visit 42, then come back and expire 41. Restore it and verify the original note.

打开 `index.html#netlify`，为 41 写批注并完成新版构建。分别打开预览，查看 42，再回到 41 模拟过期。恢复后核对原批注。

## Oracle · Reconcile two receipts against one purchase line

Open `index.html#oracle`. Isolate exceptions, fail the next lookup, inspect the cable line and retry. Load the later delivery and compare R-12 and R-19 on the same line.

打开 `index.html#oracle`，筛出例外，模拟下次查询失败，检查线缆行并重试。加载后续到货后在同一采购行核对 R-12 和 R-19。

## PlanetScale · Compare two schema snapshots

Open `index.html#planetscale`. Mark the addition reviewed, compare schemas and swap branches. Inspect the three populated regions and one NULL. Mark the removal reviewed, simulate an unavailable snapshot, retry and reset branches. Neither review should carry over.

打开 `index.html#planetscale`。标记已审核新增字段，展开结构并交换方向。查看三个地区值和一个 NULL。标记已审核删除字段，再模拟快照不可用、重试并恢复方向。确认两次审核标记都不会沿用。

## PostHog · Recover two playback positions

Open `index.html#posthog`. Bookmark 00:06. Choose Address entered and inspect the error. Check the missing postal code at 00:42. Select Payment details and confirm the frame holds. Return to 00:18, then use the saved timestamp to revisit 00:06.

打开 `index.html#posthog`。标记第 6 秒，选择地址事件后查错，核对第 42 秒缺少邮编。选择支付事件，确认画面保持。返回第 18 秒，再通过书签回到第 6 秒。

## Prisma · Tell two managers apart

Open `index.html#prisma`. Trace the IDs, follow Morgan and simulate a missing record. Restore it, follow Kai #541 and check the cycle back to Kai #117. Compare a single step back with returning to depth one.

打开 `index.html#prisma`。展开编号路径，进入 Morgan 后模拟记录缺失。恢复后继续到 Kai #541，核对指向 Kai #117 的循环。比较返回上一层和直接返回第一层。

## Sanity · Review out-of-order previews

Open `index.html#sanity`. Edit and request twice. Fail the newest request and receive both late previews. Verify v18 remains visible while v20 needs retry. Retry, receive the newest result and review v20.

打开 `index.html#sanity`。连续两次修改并请求预览，让最新请求失败，再接收两个旧响应。确认预览仍为 v18，v20 需要重试。重试并接收最新结果后再审阅 v20。

## Sentry · Separate event frequency from user reach

Open `index.html#sentry`. Compare impact, sort by users and verify Login still owns the stack. Refresh without Login. Select Upload, split the group and open E28 before merging.

打开 `index.html#sentry`。展开影响比较，按用户数排序并确认堆栈仍属 Login。刷新移除 Login，选择 Upload，拆组并打开 E28 后再合并。

## Snowflake · Reconcile a midnight import

Open `index.html#snowflake`. Inspect job 918. Compare its daily totals in UTC and UTC+08, simulate a failed offset and retry. Select Index 919 and confirm it accounts for four of the last seven units.

打开 `index.html#snowflake`。检查任务 918，在 UTC 与东八区比较每日小计，模拟偏移失败后重试。选择索引任务 919，核对最后一个小时的 7 单位中有 4 单位来自它。

## Supabase · Save one row after sorting

Open `index.html#supabase`. Review #7 and reverse the table. Draft a change to #8 and return to #7. Simulate another edit, compare with the latest version, review again and save. Check that the stored city for #8 is still Tokyo and its draft survives.

打开 `index.html#supabase`。核对 #7 后反转排序。给 #8 写入草稿再回到 #7。模拟他人编辑，比较最新值，重新核对并保存。确认 #8 的已存城市仍为 Tokyo，草稿也还在。

## Arc · Check an exported reading list

Open `index.html#arc`. Jump to June and open the export steps. Select Field notes, fail the next export and retry from April. Download the JSON and check its two sample links before confirming.

打开 `index.html#arc`。跳到六月并展开导出步骤。选中 Field notes，模拟失败并回到四月重试。下载 JSON，打开核对两条模拟链接后再确认。

## Basecamp · Catch up without sharing another draft

Open `index.html#basecamp`. Start a May 8 draft, fail and retry the May 1 reply, then check the team view. Return, undo the old reply and verify both drafts are private.

打开 `index.html#basecamp`。先写 5 月 8 日草稿，模拟 5 月 1 日补答失败再重试。检查团队视图，返回后撤销旧回复，确认两份草稿都没有共享。

## Cal.com · Check two calendar dates

Open `index.html#cal`. Switch to Tokyo, compare both dates in the UX edition and try **Simulate slot taken** before reserving. Pick 07:00, check the dates again and reserve. Switch back to London and undo the local reservation.

打开 `index.html#cal`，切到东京，在体验版核对两地日期。预约前选择 **Simulate slot taken**，改选 07:00，重新复核并预约。切回伦敦，撤销本地预约。

## Gamma · Move a launch chapter

Open `index.html#gamma`. In the UX edition use **Locate Timeline**, **Fail next move** and **Move section up**. Retry, then page through all nine slides. Undo from the final slide and check that Timeline returns to slide 5.

打开 `index.html#gamma`。体验版中依次选择 **Locate Timeline**、**Fail next move** 和 **Move section up**。重试后按顺序浏览九页。在末页撤销，确认 Timeline 回到整稿第 5 页。

## GitBook · Recover a versioned example

Open `index.html#gitbook`. Choose **Weekly** and switch to **Version 1**. Check that the schedule command disappears. In the UX edition open **Imports overview**, read **File source** and return to the v2 schedule. Verify the Monday example.

打开 `index.html#gitbook`，选择 **Weekly** 后切到 **Version 1**，确认定时命令消失。体验版中打开导入概览，阅读 **File source**，再回到 v2 的每周配置，核对星期一的示例。

## Intercom · Keep notes private

Open `index.html#intercom`. Write different notes on #418 and #419. In the UX edition cancel the first handoff and preview the customer message. Return, review the transfer, simulate failure and change the team before confirming again.

打开 `index.html#intercom`，分别给 #418 和 #419 写不同的摘要。在体验版取消第一张工单的转交并预览客户回复。返回复核，模拟失败，更换接收团队再确认。

## Linear · Review matching task names

Open `index.html#linear.app`. Choose **Match task names**, fail the next save on #3 and switch to #2. Return to retry #3. Choose **Running only** and **Finish sample run**. Clear the empty result and check the two review states.

打开 `index.html#linear.app`，选择 **Match task names**，让 #3 下次保存失败并切到 #2。返回重试 #3。选择 **Running only** 与 **Finish sample run**。从空结果清除筛选，核对两条任务的审阅状态。

## Loom · Check a comment timestamp

Open `index.html#loom`. Pin 00:16 in the UX edition and seek to 01:10. Choose **Fail next post**, post and retry. Open the posted timestamp to return to the original frame.

打开 `index.html#loom`，在体验版锁定 00:16，跳到 01:10。选择 **Fail next post** 后发布并重试。打开已发布评论的时间，核对原始画面。

## Mintlify · Compare an API request

Open `index.html#mintlify`. Set 17, run the example and switch to Python. Try 51 and check the code and response labels before correcting the value. The sample uses local files and a fictional client.

打开 `index.html#mintlify`，输入 17，运行后切到 Python。尝试输入 51，观察代码和旧响应的标记，再修正参数。示例采用本地记录与虚构客户端。

## monday.com · Retry a status update

Open `index.html#monday`. Save Copy as Ready, then use **Mark ready** and **Simulate save failure** for Preview. Confirm that only Copy counts as ready. Retry editing and save Preview while navigating the Copy picker.

打开 `index.html#monday`，先将 Copy 保存为 Ready，再对 Preview 选择 **Mark ready** 和 **Simulate save failure**。核对只有 Copy 计入就绪。重试并保存 Preview，同时操作 Copy 的状态菜单。

## Notion · Move a handbook section

Open `index.html#notion`. Preview the hierarchy, lock Planning and try to indent. Unlock, nest Launch, edit the rollout dates and check a task. Collapse and reopen Planning, undo the indent and verify both edits.

打开 `index.html#notion`。预览层级，锁定 Planning 后尝试缩进。解锁并移动 Launch，修改发布日期和勾选状态。折叠再展开 Planning，撤销缩进并核对两项修改。

## Resend · Reconcile a retry

Open `index.html#resend`. Preview the list and choose **Receive late delivery**. Both recipients should have one attempt. Reset, filter to **a@example.org**, choose **Lose acknowledgment** and retry. Check and trace **#88-b-2** before replaying delivery. Return to the same filter. The simulation sends no email.

打开 `index.html#resend`。预览名单，选择 **Receive late delivery**，两人都应只有一次投递。重置后筛选 **a@example.org**，选 **Lose acknowledgment** 再重试。核查并追踪 **#88-b-2**，再重放送达事件，返回后核对原筛选。模拟过程不会发信。

## SAP · Route a revised quote

Open `index.html#sap`. Check the gap on PO-48, then select PO-49 and review the request. Choose **Receive revised quote**. Review the new amount and route the full $2,240 to Finance. Return to the queue and inspect the outcome. Reset and end the delegation during review.

打开 `index.html#sap`。核对 PO-48 的差额，选择 PO-49 进入复核，点 **Receive revised quote**。重新核对金额，将整笔 2,240 美元转交财务。返回队列确认结果。重置后再模拟复核中授权到期。

## Slack · Check where a reply will appear

Open `index.html#slack`. Write separate replies in **Launch plan** and **Sprint notes**. Preview sharing, switch threads and return. Check the draft, use **Fail next post**, then confirm a channel share. Retry from the preserved reply. No external messages are sent.

打开 `index.html#slack`，分别在 **Launch plan** 和 **Sprint notes** 写回复。预览分享后切换讨论串再返回。核对草稿，选 **Fail next post**，再确认分享到频道。用保留的草稿重试。本例不会对外发送消息。

## Todoist · Keep Friday in the title

Open `index.html#todoist`. Remove the date, preview and add the task. Confirm that Friday stays in the title with the reminder off. Undo, then enter **Compare Monday and Friday reports**. Choose a day or save without one. The example uses the week of May 3, 2027.

打开 `index.html#todoist`。移除日期、预览并添加，确认标题仍含 Friday，提醒已关闭。撤销后输入 **Compare Monday and Friday reports**，可选择日期或无日期保存。示例以 2027 年 5 月 3 日所在周为准。

## Zapier · Retest a changed field

Open `index.html#zapier` and trace the dependencies. Change the source and test the mapping. Sample A lacks a work email. Load sample B, retest and preview the notification. Restore the original mapping and verify that the old preview closed. Nothing is sent.

打开 `index.html#zapier`，展开依赖路径，切换来源并测试。样本 A 缺少工作邮箱，载入 B 后重测并预览通知。恢复原映射，确认旧预览关闭。全程不会对外发送。

## Airtable · Find a story after approval

Open `index.html#airtable`. Rename Valley to Orbit and select #31. Turn on **In review only** and approve #31. In Gallery use **Locate in grid**, undo approval and check that #32 remains a draft. Simulate a rejected stage change and retry.

打开 `index.html#airtable`，把 Valley 改名为 Orbit，选中 #31。开启 **In review only** 并批准 #31。在画廊用 **Locate in grid** 回表格定位，撤销批准后确认 #32 仍为草稿。再模拟一次阶段变更被拒并重试。

## Clay · Keep the city and review a changed headcount

Open `index.html#clay`, choose **Conflicts only** and keep Porto. Use **Update supplier**. Verify that only the headcount needs review. Choose 38, simulate a failed merge and retry. Check both sources on the receipt.

打开 `index.html#clay`，选择 **Conflicts only** 并保留 Porto。点 **Update supplier**，确认仅需复核人数。选择 38，模拟合并失败后重试，在结果中核实两个字段的来源。

## Dribbble · Restore a filtered shortlist

Open `index.html#dribbble`, save Orbit and select **Saved only**. Visit Arun and remove Orbit. Return to results to find Sierra still saved. Search **Dara**, visit the second credit and resize before returning. The same credit should regain focus.

打开 `index.html#dribbble`，收藏 Orbit 并选 **Saved only**。进入 Arun 的作品集并移除 Orbit。返回后 Sierra 仍在收藏里。搜索 **Dara**，从第二件作品进入作者页，调整宽度再返回，焦点应回到该署名。

## Figma · Recover a detached annotation

Open `index.html#figma`. Zoom to pin 3, pan with the arrow keys and select the heading in Comments. Resolve it, fit the board and choose **Replace heading layer**. Reattach the discussion and reopen it. Check that the other two pins remain unchanged.

打开 `index.html#figma`，放大到 03，用方向键平移并在批注列表选中标题。解决后恢复全景，选 **Replace heading layer**。绑定到新标题再重开讨论，确认另两条批注未变。

## Framer · North journal

Open `index.html#framer`. Enter 712 px on a narrow screen. Compare to desktop should report 89% and −88 px even when the cover is scaled. Inspect 639 px, then 640 px and return to 712 px. Try 1601 px and press Escape to restore the input.

打开 `index.html#framer`，在窄屏输入 712 px。即使预览缩小，桌面对照仍应显示 89% 和 −88 px。依次查看 639 与 640 px，再一步返回 712 px。输入 1601 px 后按 Escape 恢复原值。

## Miro · Workshop vote

Open `index.html#miro`. Vote for B, move it and duplicate it. C should have zero votes. Open the second ballot, use the last vote for A on the board and submit C from the stale ballot. Remove A in the second ballot, submit C again and locate B from the yellow strip.

打开 `index.html#miro`。投给 B，移动后复制它。C 应为零票。打开第二张选票，在白板把最后一票投给 A，再用旧选票提交 C。在第二张选票撤回 A，重投 C，从黄色会话栏定位 B。

## Sketch · Symbol overrides

Open `index.html#sketch`. Reset the instance label and preview library v2. Apply it and verify Next step with the star and 18 px spacing. Reset padding to inherit 16 px and restore just the label override. The button should read Save draft with 16 px spacing.

打开 `index.html#sketch`。重置实例标签，预览并应用组件库 v2，核对文字为 Next step、保留星形图标和 18 px 间距。重置间距使其继承 16 px，再单独恢复标签覆盖值。此时应显示 Save draft 与 16 px 间距。

## Webflow · Form Studio preflight

Open `index.html#webflow`. Start a caption and fix the title. Resume the draft, save it and repair the footer link. Choose Fail next attempt, publish locally and retry. View the local copy and press Escape to return to the checks.

打开 `index.html#webflow`。先输入图注，再修复标题。继续填写并保存图注，修复页脚链接。开启下一次失败，在本地模拟发布并重试。查看本地副本，按 Escape 返回检查区。

## Binance · Market watch

Open `index.html#binance`. Pause ALP, compare timestamps, advance twice and sort. Select BRK and resume. Both quotes now read 10:04 UTC. Select ALP and inspect its previous quote. It should jump to 10:01 across two missing minutes.

打开 `index.html#binance`，暂停 ALP，展开时间对照，前进两次并排序。选中 BRK 后恢复更新，两行均应显示 10:04 UTC。回到 ALP 查看上一条报价，应跳过缺失的两分钟回到 10:01。

## Chase · Checking comparison

Open `index.html#chase`. Compare $500 and review Everyday Plus. Check the acknowledgment, open Sample terms and choose Revised $750. The acknowledgment should clear and the comparison should show a $250 difference. Try Unavailable, then review Everyday.

打开 `index.html#chase`，试算 500 美元并复核 Everyday Plus。勾选后打开示例条款，切换到 750 美元。确认应当失效，试算差额为 250 美元。切换至条款不可用后复核 Everyday。

## Coinbase · Wallet activity

Open `index.html#coinbase`. Open TR-907, lose its confirmation and refresh. Repeat completion and replay the older pending status. Verify the 8 AUR total and compare the two receipts. Restart the simulation to return to 5 AUR.

打开 `index.html#coinbase`，展开 TR-907，模拟确认丢失再刷新。重复发送完成通知并重放早先的待处理状态，核对总额仍为 8 AUR，再比较两张收据。重启模拟后回到 5 AUR。

## Kraken · Price alert

Open `index.html#kraken`. Choose Below and Test threshold. Compare $99.99, $100 and $100.01. Switch to Above and check that equality still gives no alert. Save a local rule, switch to EUR and verify that the saved USD rule survives editing.

打开 `index.html#kraken`，选择低于并测试阈值。比较 99.99、100 和 100.01 美元。切到高于后，等值仍不触发。保存本地规则，切到欧元，核对已保存的美元规则仍然存在。

## Mastercard · Check access for one trip

Open `index.html#mastercard`. In Region B compare Studio Gold on June 30 and July 1. Check when Gate House stops appearing as an alternative. Simulate a failed lookup in A, switch to B and retry A from the comparison. Open and close the lounge guide, then switch to Studio Plus.

打开 `index.html#mastercard`。在 B 区对照 Studio Gold 的两个出行日期，观察 Gate House 何时不再作为备选出现。在 A 区模拟查询失败，切到 B 区并从对照区重试 A 区。打开并关闭休息室指南，再切换至 Studio Plus。

## Mercury · Correct the first character

Open `index.html#mercury`. Inspect the vendor, total and reference on Scan 19. Choose **Magnify first character**. Replace the suggestion with 8 and submit. Enter B, enable **Fail next correction**, then correct, retry and undo. Compare the original and extracted values at each step.

打开 `index.html#mercury`。核对原件中的供应商、总额与编号，放大首字符。把建议值改为 8 并提交，再输入 B，勾选模拟下次更正失败，依次更正、重试和撤销。逐步核对原件和识别值。

## NerdWallet · Separate monthly charges from a single export

Open `index.html#nerdwallet`. Show the calculation and switch from one month to a year. At three seats the plans tie without an export. Return to one seat and include an export. Compare the two periods again, then remove and restore the Plan B rate while the details are open.

打开 `index.html#nerdwallet`。展开算式，从一个月切换到全年。选择三人并取消导出可见同价。改为一人且包含导出，再比较两个周期。保持明细展开，模拟 B 缺价并恢复。

## PayPal · Find the train request

Open `index.html#paypal`. Compare #91 with the saved trip and open review. Follow the link to #92, cancel and reopen review. Simulate withdrawal, switch away and back, then reload. Restore the sample and try saving and undoing the local review.

打开 `index.html#paypal`。对照行程记录复核 91 号，转到 92 号，取消再打开。模拟撤回，切走再返回后重新加载。恢复样例，试着保存并撤销本地复核。

## Ramp · Recover a missing receipt

Open `index.html#ramp`. Enable **Pause retry at 60%**, retry the hotel file and refresh the list. Simulate a lost reply, check the attachment and inspect both attempt counts. Replay, filter to failures and finish the retry without pausing.

打开 `index.html#ramp`。启用 60% 暂停，重试酒店单据并刷新列表。模拟丢失回执，核查附件和两行的尝试次数。重放后只看失败项，再直接完成重试。

## Revolut · Share the active account without amounts

Open `index.html#revolut`. Hide amounts, delay the next switch and open Travel. Switch back to Daily before releasing the EUR response. Check the current ledger and expand a purchase. Fail the next switch and retry. Reveal only after checking the active currency.

打开 `index.html#revolut`。隐藏金额，延迟下次切换并打开旅行账户。先切回日常账户，再释放欧元响应。核对当前流水并展开消费记录。模拟切换失败并重试，确认当前币种后再显示金额。

## Square · Check the customer copy

Open `index.html#squareup`. Add a coffee, check three items across two lines and simulate a paper jam. Reprint SC-018, close it, remove the extra coffee and inspect the digital copy. No physical printer or delivery service is used.

打开 `index.html#squareup`。加一杯咖啡，核对三件商品和两行明细，模拟卡纸。重印 SC-018，关闭后减回额外的咖啡并核对电子副本。示例不调用实际打印机或发送服务。

## Stripe · Trace one retry

Open `index.html#stripe`. Review retry scope and queue /billing. Replay the previous response and inspect the current attempt. Receive 503, retry and simulate a timeout. Check the log for a reconciled third attempt and confirm that /orders still has one.

打开 `index.html#stripe`。核对重试范围，让账单端点排队。重放旧响应，核对当前尝试。收到 503 后重试并模拟超时。检查第三次尝试的核查结果，确认订单端点仍为一次。

## Wise · Explain a changed quote

Open `index.html#wise`. Expand the math, fail one refresh and retry. Compare £100 before and after the fee changes. Visit the expired quote, return and simulate expiry in the review dialog. Try another amount to check that earlier review results disappear.

打开 `index.html#wise`。展开算式，让刷新失败一次再重试。对照 100 英镑在费用变化前后的换算结果。查看旧报价，返回后在复核弹窗中模拟到期。修改金额，检查之前的复核结果已清除。

## Airbnb · Compare stays near Lake Iris

Open `index.html#airbnb`. Show nightly averages and locate Sunrise loft. Apply three nights for three guests, then restore two guests. Check the $465 trip total, open its breakdown and return to the same loft. Both editions share the same generated photographs and fictional rates.

打开 `index.html#airbnb`。显示均价并定位阁楼，改为三晚三人后调回两人。核对 465 美元总价，查看明细并返回同一房源。两版共用生成的照片和虚构价格。

## Meta · Check a desktop dock

Open `index.html#meta`. Compare the two generations on D10, select Generation 2 and preview D20. Close the preview and confirm the dock still reads D10. Try an unreadable label before confirming D20. The device family, image and inventory are illustrative.

打开 `index.html#meta`。用 D10 对比两代眼镜，选择二代并预览 D20。关闭预览，确认自有底座仍为 D10。先尝试无法辨认的标签，再确认 D20。设备系列、图片与库存均为示例。

## mydealz · Check a popular deal

Open `index.html#mydealz`. Vote, expand replies and check eligibility. Sell out the item, expire the offer and restock it. The archived vote and replies remain, with no code action. Replay the active offer and simulate expiry during confirmation.

打开 `index.html#mydealz`。投票、展开回复并核对资格。依次模拟缺货、过期和补货，确认历史投票与回复仍在，领码入口已移除。回放有效状态，在确认领码时模拟过期。

## Nike · Keep a running shoe size

Open `index.html#nike`. Compare EU 42 colors and try Sunset. Use the matching Slate option, inspect the toe and heel, then simulate a sellout at confirmation. Check that the size is unchanged and the bag is empty. Use EU 43 to try a successful addition.

打开 `index.html#nike`。对比 42 码两色库存并切到日落色，保留尺码换回石板色，查看鞋头和鞋跟。在确认时模拟售罄，核对尺码不变和购物袋为空。改用 43 码尝试正常加购。

## Saint Laurent · Inspect the weave

Open `index.html#ysl`. Remember Espresso / 40, inspect the weave and try Ivory / 38. Enlarge the seam, switch to the button and close. Restore the saved look before returning to the jacket.

打开 `index.html#ysl`。记住深棕色 40 码，查看织纹后试选象牙色 38 码。放大接缝，切到纽扣后关闭。恢复保存的组合再回到整件夹克。

## Shopify · Try a theme on a narrow screen

Open `index.html#shopify`. Try Studio, edit the sample title and switch to phone preview. Compare it with live Canvas at the same width. Leave preview, simulate an install failure and retry. Verify the Studio title survives and Canvas retains its original title.

打开 `index.html#shopify`。试装 Studio，编辑示例标题并切换到手机预览。同宽对照线上 Canvas，离开预览后模拟安装失败并重试，核对 Studio 保留草稿、Canvas 保留原名。

## Starbucks · Keep the drink when changing stores

Open `index.html#starbucks`. Change to Venti with extra ice. Choose Central station, compare the two milk totals and cancel. Keep oat at West end or confirm soy at Central station. Check the $5.95 soy total before adding the drink to the local bag.

打开 `index.html#starbucks`。改为超大杯加冰，切到车站店，比较两种替代奶的总价后取消。可回原店保留燕麦奶，也可在车站店确认豆奶，核对 5.95 美元后加入本地购物袋。

## 1win · Follow an exhibition match

Open `index.html#1win`. Follow pitch 02 and refresh. Check that Park’s equalizer holds when an older report arrives. Simulate feed loss, reconnect and return to all fixtures. City stays selected even when Union has the latest goal.

打开 `index.html#1win`。关注二号场并刷新。旧消息迟到时，Park 的扳平进球仍然有效。模拟断线、重连再返回所有赛程，最后进球的是 Union，选中的仍是 City 所在场次。

## Al Jazeera · Return to a marked dispatch

Open `index.html#aljazeera`. Mark the 10:30 report, expand the platform correction and show three updates. Read the latest arrival and return to the earlier report. Collapse the updates, simulate an interruption and reopen the saved reports.

打开 `index.html#aljazeera`。标记 10:30 报道，展开站台勘误并加载三条更新。跳至最新到站消息，再返回原文。收起新增报道后模拟断线，重新展开已接收的报道。

## Apple · Compare storage against a sample library

Open `index.html#apple`. Compare the video and archive samples at both capacities. Inspect the silver back, review 512 GB and retry the interrupted pickup check. Return to the same view and verify that choosing 256 GB clears the previous stock result.

打开 `index.html#apple`。比较两档容量能否装下视频或归档样本。查看银色背面，复核 512 GB 并重试取货查询。回到同一视角，确认改选 256 GB 后不再显示旧库存结果。

## DJI · Keep camera settings with the shot

Open `index.html#dji`. Select Coast and compare the photographs. Enlarge Summit, inspect the ridge at 2× and close the preview. Check that the download still names CST-042. View a shared copy without settings and restore the original.

打开 `index.html#dji`。选海岸并对比两张照片。两倍放大山顶查看山脊，关闭后核对下载目标仍是 CST-042。查看缺失参数的分享副本后恢复原件。

## Ghost · Check the tested revision

Open `index.html#ghost`. Audit recipients, choose Wait for receipt under Delivery simulation and send a test. Change the headline before checking the receipt. The earlier revision should reach the editor alone. Reset and try Fail once.

打开 `index.html#ghost`。展开收件人审计，在投递模拟中选择等待回执，试发后修改标题再检查回执。只有编辑收到旧稿。重置后再试单次失败。

## HP · Notebook drivers

Open `index.html#hp`. On Desktop OS 4, switch from Studio 13 to Studio 14. In UX try an unknown product number, then ST-140. Check the installed system before choosing Desktop OS 5. Save the fictional driver list as text.

在 `index.html#hp` 选择 Desktop OS 4，从 Studio 13 切到 Studio 14。在 UX 版先输入未知编号，再查 ST-140。核对实际系统后改查 Desktop OS 5，保存模拟驱动清单文本。

## IBM · Compare monitoring snapshots

Open `index.html#ibm`. Filter to Atlas in UX, start renaming Support answers and choose **Fail next refresh** under Local simulation. Refresh, inspect the timestamp and retry. Verify the saved name stays with task #3 and the search batch advances to 7 of 12.

在 `index.html#ibm` 的 UX 版筛选 Atlas，开始修改 Support answers 的名称。在 Local simulation 选择 **Fail next refresh**，刷新后核对时间，重试并保存。确认名称仍属于任务 #3，搜索批次进度变为 7/12。

## NVIDIA · Viewport performance

Open `index.html#nvidia`. In UX calculate the gap, choose **Compare 4K**, then **Use 4K for both**. Try Ultra detail and check what happens to the difference when no run is available.

打开 `index.html#nvidia`。在 UX 版计算差值，依次选择 **Compare 4K** 和 **Use 4K for both**。尝试 Ultra 画质，检查缺少记录时如何处理差值。

## Oura · Review a missing day

Open `index.html#oura`. Remove Wednesday and check coverage. Compare June 3 with May 27, then return and restore the sample. The ring image was generated for this example. Activity minutes are fictional.

打开 `index.html#oura`。移除周三并核对覆盖天数。比较 6 月 3 日与 5 月 27 日，再返回恢复记录。戒指图片为本例生成，活动分钟数为模拟数据。

## Pinterest · Weekend inspiration

Open `index.html#pinterest`. Save Harbor to two boards and undo one membership. Preview the remaining board, locate Harbor, open its photo and resize before closing. The six coastal images were generated for this local exercise.

打开 `index.html#pinterest`。将 Harbor 存到两个画板后撤销其中一个。预览另一画板，定位 Harbor，打开大图并在关闭前调整窗口宽度。六张海岸图为本地案例生成。

## PlayStation · Cloudbreak Reach

Open `index.html#playstation`. Save Deluxe on the current console. Switch to the previous console and compare the extra flights. Switch to Core, cancel the review and restore the original choice. The title, artwork and prices are fictional.

打开 `index.html#playstation`。在当前代主机保存 Deluxe，切到旧主机后比较新增航线。改选 Core，取消核对，再恢复原选择。游戏、主视觉及价格均为本例虚构。

## SpaceX · Mission 08

Open `index.html#spacex`. Pause the silent orbital rehearsal. In UX add Beijing time, save a reminder and delay the fictional launch. Put it on hold and set the new window. Check both dates before updating the local reminder.

打开 `index.html#spacex`。暂停无声轨道预演。UX 版加上北京时间，保存提醒并模拟延期。将发射改为待定，再设置新窗口。核对两个日期后更新本地提醒。

## Spotify · Evening walk

Open `index.html#spotify`. Play Orbit, move Echo to next and undo. In UX add the copy and try a failed move before skipping tracks. The three previews are excerpts from one original instrumental reel generated with Sound. The cue positions and track names are fictional.

打开 `index.html#spotify`。播放 Orbit，将 Echo 提到下一首并撤销。在 UX 版追加副本，模拟一次移动失败后再切歌。三个试听片段来自用 Sound 生成的一段原创器乐音频。曲名和起播位置为模拟数据。

## Suno · Night train

Open `index.html#suno`. Switch at 00:38 to the 24-second cut. Compare the opening in UX and restore the previous cue. The full instrumental was generated with Sound and edited locally. The example makes no generation requests.

打开 `index.html#suno`。从 00:38 切到 24 秒短版，在 UX 版从头试听再恢复原位置。器乐原稿由 Sound 生成，短版在本地剪辑。示例不会发起生成请求。

## The Verge · The signal

At `index.html#theverge`, open the 09:18 story, choose **Refresh lead** and return to the feed. The same story now occupies the cover. In UX, save both 09:18 and 08:35 first. Jump to the promoted title and remove the unavailable feature separately.

在 `index.html#theverge` 打开 09:18 的文章，选择 **Refresh lead** 后返回，验证该文已升为头条。体验版先收藏 09:18 和 08:35 两篇，分别定位头条和移除已不可用的文章。

## Threads · Riverside walk

At `index.html#threads`, start a reply to Robin, select a few words and expand the earlier replies. Follow the quote to Eli and return. Simulate removal while drafting, restore the post and submit locally.

在 `index.html#threads` 给 Robin 起草回复，选中几个字并展开前文。通过引用回看 Eli 再返回。模拟移除帖子，恢复后在本地提交。

## Uber · Central Station pickup

At `index.html#uber`, confirm the west gate. In UX, search for **taxi**, select the east entrance and preview the note. Cancel the change to check the previous confirmation. Approve it to replace the gate locally.

在 `index.html#uber` 确认西门。体验版搜索 **taxi**，选择东门并预览说明。取消变更后查看原确认，再次复核并在本地确认替换。

## Vodafone · Mobile usage

At `index.html#vodafone`, open roaming usage for May. Zero usage leaves 5 GB available. In UX, compare months, simulate a roaming delay and switch to April before retrying May. Only the unavailable comparison should be withheld.

在 `index.html#vodafone` 展开五月漫游明细，零用量对应剩余 5 GB。体验版开启对比，模拟漫游延迟，切至四月再重试五月读数，核对仅受影响的差值暂缺。

## WIRED · Inside the Night Train

At `index.html#wired`, go to **03 Timetable**. Compare weekly departures, then open the exhibit from the western route paragraph. Enlarge it, change the type size and press Escape twice to resume at the second citation.

在 `index.html#wired` 前往 **03 Timetable**，核对每周班次变化，再从西线段落打开图表。放大、调字号后按两次 Escape，检查是否回到第二处引用。

## Deloitte · Find a specialist

At `index.html#deloitte`, draft an energy question. Switch to Retail, North and Risk to inspect a missing match. Choose South and verify the question and new recipient before saving locally.

在 `index.html#deloitte` 起草能源咨询。选择 Retail、North 和 Risk 查看无匹配状态，改选 South 后核对原问题和新收件人，再在本地保存。

## McKinsey · Changing patterns of work

At `index.html#mckinsey`, open the data for Exhibit 03. In UX, check Q1’s 34 hybrid teams out of 80, then inspect the Q3 export. Q3 has no verified counts. Return to Q1 and close the table with Escape.

在 `index.html#mckinsey` 打开图表 03 的数据。体验版核对第一季度 80 个团队中的 34 个混合办公团队，再查看缺少团队数的第三季度导出文件。切回第一季度后按 Escape 关闭表格。

## Palantir · Inventory exception

At `index.html#palantir`, trace both records for case 402. In UX prepare the handoff, simulate a reassignment and try to assign the old revision. Refresh the owner and transfer again. The discrepancy remains open.

在 `index.html#palantir` 核对案例 402 的两条记录。体验版准备交接，模拟其他人分派后尝试提交旧版本。刷新责任人再转交，确认数量差异仍未解决。

## BMW · Electric touring

At `index.html#bmw`, select Dual motor and filter to differences. In UX switch to millimetres, inspect the wheels and try Cabin. Restore shared equipment, then return to Driving and verify both the powertrain and units.

在 `index.html#bmw` 选择双电机并只看差异。体验版切换毫米、查看轮辋、打开座舱分类。恢复共同配置后回到驾驶组，核对动力和单位。

## BMW M · North course

At `index.html#bmw-m`, select Sector 2 and inspect the simulated replay. In UX compare its 28 seconds with the end time of 01:02. Select Sector 3 to inspect the timing-only interval, then return to recorded footage.

在 `index.html#bmw-m` 选择第二段查看模拟回放。体验版核对用时 28 秒和结束时刻 01:02。选择第三段查看仅有计时的区间，再切回已录制赛段。

## Bugatti · Exterior inspection

At `index.html#bugatti`, inspect the wheel and the C-line in one generated side profile. In UX, open the inspection key, zoom the arc, inspect the wheel and return to the arc. Its magnification and numbered location should survive.

在 `index.html#bugatti` 查看同一张生成侧视图的轮毂与车身弧线。在 UX 版展开索引，放大弧线，查看前轮再切回弧线，核对倍率与编号。

## Ferrari · Monza racing archive

In `index.html#ferrari` open 1984 and read the fictional pit log. Switch to **Text archive** and back to 1983 with the comparison open. Only one season has a pit sheet. The generated still is decorative.

在 `index.html#ferrari` 阅读 1984 年的虚构进站记录。切换到文字档案，保留对照并回到 1983 年，核对哪年缺少进站记录。生成的赛车图仅作示意。

## Lamborghini · Paint comparison

At `index.html#lamborghini` choose Glacier blue, zoom to the door and compare both finishes. Both previews use one generated photograph and a colour transform. Switching back to a single car retains the selected paint and zoom. Check a physical sample before choosing a real finish.

在 `index.html#lamborghini` 选择冰川蓝，放大车门并对照两种漆色。两幅预览由同一张生成图和颜色变换得到。返回单车时保留选色与倍率。实际选漆需查看实物。

## Renault · Wheel packages

Open `index.html#renault`. Try Touring, compare the wheels, then cancel. Sport should remain installed. Try again and refresh the sample quote. Reviewing €265 and confirming the replacement are separate actions. The generated car image illustrates the model.

在 `index.html#renault` 试选旅行套件，对比后取消，检查运动轮组仍在。再次试选并刷新模拟报价，复核 265 欧元后还需单独确认替换。生成的车型图仅供示意。

## Tesla · Revisit a build

At `index.html#tesla` try seven seats before changing graphite to red. Open the receipt and verify the non-default cabin, then try standard range. The fictional dependency should block the change until you explicitly choose five seats. This local exercise uses a generated illustration.

在 `index.html#tesla` 先改为七座，再从石墨色改为红色。从配置单核对座位，试选标准续航。按示例规则，主动改为五座后才能切换。页面使用生成的示意图。

## Dell 1996 · Printed references

Open `index.html#dell-1996` and follow the notebook link with Tab and Enter. In the text index look up `B16` and then try the incomplete `N-22`. Only the full reference opens the notebook record.

在 `index.html#dell-1996` 用 Tab 与 Enter 打开笔记本条目。在文字目录中查询 `B16` 和不完整的 `N-22`，只有完整编号会进入笔记本详情。

## Nintendo 2001 · Media library

At `index.html#nintendo-2001` use the arrow keys on a category button, then open Guide 07. Switch between artwork and text, visit Clip 05 and return to the same page of the eight-page guide. The archive uses original drawings, sample booklets and transcript excerpts. No video plays.

在 `index.html#nintendo-2001` 聚焦栏目后用方向键切换，打开 07 号手册。切换图文和文字模式，访问 05 号短片，再回到八页手册的原页码。示例使用原创插画、模拟手册和文字稿片段，不播放视频。

## Where the examples come from · 示例来源

The [visual references](../../THIRD_PARTY_NOTICES.md) inform palette, typography and components. Both versions are local implementations. Our [page data](pages.js), [page layouts](workspace.js) and [task renderers](scenes) supply the fictional records, decisions and interactions. [Playwright](../../tests/gallery.mjs) captures the versions described above using [task interactions](interactions) with [scenario paths](routes) or [independent journeys](journeys). System fonts stand in for proprietary faces. No original product history, user analytics or A/B test results are implied.

上游 DESIGN.md 提供视觉参考，页面结构、交互方案和数据由本项目编写。两版都是单页演示，控件用英文，导览提供中英文。京都对话、金额、账号和统计值为虚构示例，未采集真实对话或用户行为。ElevenLabs 播放内置录音，交易和服务返回均在本地模拟。可用性结论需要用户验证。完整编辑、重试和回收站恢复见[监测示例](../queue/index.html)。

## Maintain the gallery

Use `state.ux` to decide which controls to render. The offline exporter supplies action labels to both editions. Before interaction, the workspace check expects the UX action exactly once in DESIGN + UX and absent from DESIGN in both the gallery and exported files.

用 `state.ux` 判断显示哪些控件。离线导出器给两版都提供操作文案。测试在交互前检查图库和独立文件，确保体验版的附加操作只出现一次，基础版不出现该操作。

After [browser setup](../../README.md#verification), run from the repository root.

| Command | Effect |
| --- | --- |
| `npm run nintendo-2001:check` | Export `dist/nintendo-2001_design.html` and `dist/nintendo-2001_design_ux.html`. Check keyboard navigation, missing transcripts, reduced motion and all eight manual pages. |
| `npm run dell-1996:check` | Export `dist/dell-1996_design.html` and `dist/dell-1996_design_ux.html`. Check the directory with failed images, exact code lookup and keyboard return. |
| `npm run tesla:check` | Export `dist/tesla_design.html` and `dist/tesla_design_ux.html`. Check receipt navigation, retained choices and both directions of the sample dependency. |
| `npm run renault:check` | Export `dist/renault_design.html` and `dist/renault_design_ux.html`. Check cancellation, changed quotes and swapping the installed wheels back. |
| `npm run lamborghini:check` | Export `dist/lamborghini_design.html` and `dist/lamborghini_design_ux.html`. Check shared crops, paint selection and isolated preview retry. |
| `npm run ferrari:check` | Export `dist/ferrari_design.html` and `dist/ferrari_design_ux.html`. Check the still, year index, source sheet and missing pit record. |
| `npm run bugatti:check` | Export `dist/bugatti_design.html` and `dist/bugatti_design_ux.html`. Check the two crops, independent zoom, marker focus and image retry. |
| `npm run bmw-m:check` | Export `dist/bmw-m_design.html` and `dist/bmw-m_design_ux.html`. Check replay boundaries, missing footage, retry and split times. |
| `npm run bmw:check` | Export `dist/bmw_design.html` and `dist/bmw_design_ux.html`. Check fixed headers, precision, wheel inspection and empty groups. |
| `npm run palantir:check` | Export `dist/palantir_design.html` and `dist/palantir_design_ux.html`. Check both scans, competing assignments, refresh and return. |
| `npm run mckinsey:check` | Export `dist/mckinsey_design.html` and `dist/mckinsey_design_ux.html`. Check all three quarterly samples, downloaded CSV values and exhibit focus. |
| `npm run deloitte:check` | Export `dist/deloitte_design.html` and `dist/deloitte_design_ux.html`. Check the three selectors, unavailable practices and draft recovery. |
| `npm run wired:check` | Export `dist/wired_design.html` and `dist/wired_design_ux.html`. Check both citations, the data table, enlarged reading and focus return. |
| `npm run vodafone:check` | Export `dist/vodafone_design.html` and `dist/vodafone_design_ux.html`. Check balances, reversed comparisons and missing roaming readings. |
| `npm run uber:check` | Export `dist/uber_design.html` and `dist/uber_design_ux.html`. Check map pins, text lookup and review cancellation. |
| `npm run threads:check` | Export `dist/threads_design.html` and `dist/threads_design_ux.html`. Check reply position, draft selection, photo dismissal and unavailable posts. |
| `npm run theverge:check` | Export `dist/theverge_design.html` and `dist/theverge_design_ux.html`. Check edition changes, independent saves and reader focus. |
| `npm run suno:check` | Export `dist/suno_design.html` and `dist/suno_design_ux.html`. Check one shared player, seeking, shorter edits, temporary auditions and load recovery. |
| `npm run spotify:check` | Export `dist/spotify_design.html` and `dist/spotify_design_ux.html`. Check actual playback, duplicate entries, failed reorders and automatic advance. |
| `npm run spacex:check` | Export `dist/spacex_design.html` and `dist/spacex_design_ux.html`. Check delayed and unknown times, midnight rollover, reminder changes and playback isolation. |
| `npm run playstation:check` | Export `dist/playstation_design.html` and `dist/playstation_design_ux.html`. Check content differences, hardware restrictions, review, replacement and restore. |
| `npm run pinterest:check` | Export `dist/pinterest_design.html` and `dist/pinterest_design_ux.html`. Check six image previews, board selection, scoped undo, retry and focus after reflow. |
| `npm run oura:check` | Export `dist/oura_design.html` and `dist/oura_design_ux.html`. Check date selection, missing samples, recorded zeros and weekly averages. |
| `npm run nvidia:check` | Export `dist/nvidia_design.html` and `dist/nvidia_design_ux.html`. Check the shared scale, mismatched conditions, missing samples and gap recovery. |
| `npm run ibm:check` | Export `dist/ibm_design.html` and `dist/ibm_design_ux.html`. Check count switching, stale snapshots and rename recovery. |
| `npm run hp:check` | Export `dist/hp_design.html` and `dist/hp_design_ux.html`. Check model lookup, unsupported systems and the contents of exported lists. |
| `npm run ghost:check` | Export `dist/ghost_design.html` and `dist/ghost_design_ux.html`. Check test counts, pending submissions, revision changes, keyboard editing and retry. |
| `npm run dji:check` | Export `dist/dji_design.html` and `dist/dji_design_ux.html`. Check square frames, zoom, focus, per-shot metadata and downloaded settings. |
| `npm run apple:check` | Export `dist/apple_design.html` and `dist/apple_design_ux.html`. Check sample size estimates, configuration return, pickup recovery and availability by capacity. |
| `npm run aljazeera:check` | Export `dist/aljazeera_design.html` and `dist/aljazeera_design_ux.html`. Check reading position, marker return, corrections and cached updates during a gap. |
| `npm run 1win:check` | Export `dist/1win_design.html` and `dist/1win_design_ux.html`. Check fixture order, late reports, focus, replay and reconnection. |
| `npm run starbucks:check` | Export `dist/starbucks_design.html` and `dist/starbucks_design_ux.html`. Check pickup availability, substitution consent, totals, keyboard return and bag removal. |
| `npm run shopify:check` | Export `dist/shopify_design.html` and `dist/shopify_design_ux.html`. Check measured widths, title wrapping, draft isolation and installation recovery. |
| `npm run ysl:check` | Export `dist/ysl_design.html` and `dist/ysl_design_ux.html`. Check saved and current choices, four image views, focus, scroll return and preview failure recovery. |
| `npm run nike:check` | Export `dist/nike_design.html` and `dist/nike_design_ux.html`. Check size and finish pairs, detail crops, guide selection, sellout recovery and bag removal. |
| `npm run mydealz:check` | Export `dist/mydealz_design.html` and `dist/mydealz_design_ux.html`. Check vote changes, membership errors, independent stock and expiry updates and late confirmation. |
| `npm run meta:check` | Export `dist/meta_design.html` and `dist/meta_design_ux.html`. Check both connector directions, unreadable labels, stock alternatives and dialog focus. |
| `npm run airbnb:check` | Export `dist/airbnb_design.html` and `dist/airbnb_design_ux.html`. Check map return, saved homes, price arithmetic and guest limits. |
| `npm run wise:check` | Export `dist/wise_design.html` and `dist/wise_design_ux.html`. Check decimal input, fee subtraction, signed changes, failed refresh, old terms and expiry during review. |
| `npm run stripe:check` | Export `dist/stripe_design.html` and `dist/stripe_design_ux.html`. Check endpoint scope, HTTP attempt labels, late replies, timeout reconciliation and replay. |
| `npm run squareup:check` | Export `dist/squareup_design.html` and `dist/squareup_design_ux.html`. Check item and line totals, aligned amounts, preview persistence, jam recovery and digital copies. |
| `npm run revolut:check` | Export `dist/revolut_design.html` and `dist/revolut_design_ux.html`. Check account colors, masked markup and accessible names, detail focus, late responses and retry. |
| `npm run ramp:check` | Export `dist/ramp_design.html` and `dist/ramp_design_ux.html`. Check receipt previews, queue reordering, cancellation, lost replies and the empty filtered result. |
| `npm run paypal:check` | Export `dist/paypal_design.html` and `dist/paypal_design_ux.html`. Check same-amount requests, field matches, cancellation focus, withdrawal and undo by ID. |
| `npm run nerdwallet:check` | Export `dist/nerdwallet_design.html` and `dist/nerdwallet_design_ux.html`. Check period changes, ties, cost reversals, one-time charges and recovery from a missing base rate. |
| `npm run mercury:check` | Export `dist/mercury_design.html` and `dist/mercury_design_ux.html`. Check source crops, draft retention, correction failure, retry and undo against the unchanged invoice. |
| `npm run mastercard:check` | Export `dist/mastercard_design.html` and `dist/mastercard_design_ux.html`. Check exclusions, inclusive dates, comparison visibility, guide focus and retries for individual trips. |
| `npm run kraken:check` | Export `dist/kraken_design.html` and `dist/kraken_design_ux.html`. Check equality, cent boundaries, currency drafts, review invalidation and removal undo. |
| `npm run coinbase:check` | Export `dist/coinbase_design.html` and `dist/coinbase_design_ux.html`. Check independent receipts, unknown status, duplicate confirmations and late events. |
| `npm run chase:check` | Export `dist/chase_design.html` and `dist/chase_design_ux.html`. Check cent differences, missing terms, changed minimums and per-account acknowledgment. |
| `npm run binance:check` | Export `dist/binance_design.html` and `dist/binance_design_ux.html`. Check paused rows, sort focus, skipped samples, history and end-of-replay recovery. |
| `npm run webflow:check` | Export `dist/webflow_design.html` and `dist/webflow_design_ux.html`. Check issue IDs, draft recovery, link navigation, blocked publishing and local retries. |
| `npm run sketch:check` | Export `dist/sketch_design.html` and `dist/sketch_design_ux.html`. Check measured spacing, independent resets, library previews and draft recovery. |
| `npm run miro:check` | Export `dist/miro_design.html` and `dist/miro_design_ux.html`. Check moves, identical copies, exhausted credit, focus and stale ballot recovery. |
| `npm run framer:check` | Export `dist/framer_design.html` and `dist/framer_design_ux.html`. Check layout geometry, display scaling, scroll, invalid input and breakpoint return. |
| `npm run figma:check` | Export `dist/figma_design.html` and `dist/figma_design_ux.html`. Check pin alignment, pan, reflow, resolution and layer replacement. |
| `npm run dribbble:check` | Export `dist/dribbble_design.html` and `dist/dribbble_design_ux.html`. Check all eight credits, filtered returns, resize and save failures. |
| `npm run clay:check` | Export `dist/clay_design.html` and `dist/clay_design_ux.html`. Check conflict filtering, changed supplier values and merge recovery. |
| `npm run airtable:check` | Export `dist/airtable_design.html` and `dist/airtable_design_ux.html`. Check same-name stories, hidden selection, draft recovery and rejected approval. |
| `npm run zapier:check` | Export `dist/zapier_design.html` and `dist/zapier_design_ux.html`. Check field and sample changes, failed mappings, focus and notification gates. |
| `npm run todoist:check` | Export `dist/todoist_design.html` and `dist/todoist_design_ux.html`. Check weekday choices, preserved titles, completion and draft-safe undo. |
| `npm run slack:check` | Export `dist/slack_design.html` and `dist/slack_design_ux.html`. Check drafts, channel preview, keyboard shortcuts and failed posts. |
| `npm run sap:check` | Export `dist/sap_design.html` and `dist/sap_design_ux.html`. Check exact limits, changed quotes, revoked delegation and historical decisions. |
| `npm run resend:check` | Export `dist/resend_design.html` and `dist/resend_design_ux.html`. Check late delivery, lost acknowledgments, trace filters and duplicate receipts. |
| `npm run notion:check` | Export `dist/notion_design.html` and `dist/notion_design_ux.html`. Exercise nested disclosures, locked destinations, keyboard indentation and preservation of child edits. |
| `npm run monday:check` | Export `dist/monday_design.html` and `dist/monday_design_ux.html`. Check every status option, keyboard dismissal, focus across simultaneous edits, rejection, retry and per-row undo. |
| `npm run mintlify:check` | Export `dist/mintlify_design.html` and `dist/mintlify_design_ux.html`. Check both bindings, invalid limits, local response counts, stale clipboard replies and both themes. |
| `npm run loom:check` | Export `dist/loom_design.html` and `dist/loom_design_ux.html`. Exercise playback, pointer and keyboard seeks, locking, retiming, failed posting and timestamp navigation. |
| `npm run linear:check` | Export `dist/linear.app_design.html` and `dist/linear.app_design_ux.html`. Check same-name selection, failed reviews and undo, empty filters and keyboard return from the inspector. |
| `npm run intercom:check` | Export `dist/intercom_design.html` and `dist/intercom_design_ux.html`. Check both cases, private and public drafts, preview isolation, recipient changes, retry and undo. |
| `npm run gitbook:check` | Export `dist/gitbook_design.html` and `dist/gitbook_design_ux.html`. Check version-scoped examples, topic filtering, empty results, Escape order and return to a weekly schedule. |
| `npm run gamma:check` | Export `dist/gamma_design.html` and `dist/gamma_design_ux.html`. Exercise all nine slides, chapter boundaries, focus, retry and undo after navigating away. |
| `npm run cal:check` | Export `dist/cal_design.html` and `dist/cal_design_ux.html`. Check city switches, cross-midnight dates, lost slots, exhausted availability and undo. |
| `npm run basecamp:check` | Export `dist/basecamp_design.html` and `dist/basecamp_design_ux.html`. Check dated drafts, retry and undo, team visibility, keyboard focus and light and dark themes. |
| `npm run arc:check` | Export `dist/arc_design.html` and `dist/arc_design_ux.html`. Verify date navigation, folder retention, retry, JSON file contents and confirmation. |
| `npm run supabase:check` | Export `dist/supabase_design.html` and `dist/supabase_design_ux.html`. Verify draft ownership, sorting, filtering, conflict recovery and single-row saves. |
| `npm run snowflake:check` | Export `dist/snowflake_design.html` and `dist/snowflake_design_ux.html`. Verify all job shares, daily totals, offset recovery and keyboard navigation. |
| `npm run sentry:check` | Export `dist/sentry_design.html` and `dist/sentry_design_ux.html`. Check independent scales, sorting, historical stacks and event ownership after a split. |
| `npm run sanity:check` | Export `dist/sanity_design.html` and `dist/sanity_design_ux.html`. Check revision matching, delayed results, retry, local review and trace focus. |
| `npm run prisma:check` | Export `dist/prisma_design.html` and `dist/prisma_design_ux.html`. Verify repeated names, ancestor jumps, missing records, inverse reports and cycle recovery. |
| `npm run posthog:check` | Export `dist/posthog_design.html` and `dist/posthog_design_ux.html`. Verify the playback clock, masked interval, independent bookmark, event return and keyboard seeking. |
| `npm run planetscale:check` | Export `dist/planetscale_design.html` and `dist/planetscale_design_ux.html`. Check branch reversal, affected values, failure recovery, focus and local review invalidation. |
| `npm run oracle:check` | Export `dist/oracle_design.html` and `dist/oracle_design_ux.html`. Verify line quantities, split deliveries, lookup retry and filter recovery. |
| `npm run netlify:check` | Export `dist/netlify_design.html` and `dist/netlify_design_ux.html`. Open both offline previews and verify draft ownership, reversion and expiration. |
| `npm run mongodb:check` | Export `dist/mongodb_design.html` and `dist/mongodb_design_ux.html`. Check path escaping, copied indexes, order changes and missing elements. |
| `npm run mixpanel:check` | Export `dist/mixpanel_design.html` and `dist/mixpanel_design_ux.html`. Exercise the reporting window picker, cohort changes and empty denominators. |
| `npm run hashicorp:check` | Export `dist/hashicorp_design.html` and `dist/hashicorp_design_ux.html`. Check resource comparisons, empty filters, review marks and plan invalidation. |
| `npm run docker:check` | Export `dist/docker_design.html` and `dist/docker_design_ux.html`. Read back copied commands and test unsupported tags, pending copies and manual fallback. |
| `npm run databricks:check` | Export `dist/databricks_design.html` and `dist/databricks_design_ux.html`. Verify versioned return paths, restricted inputs and report switching. |
| `npm run composio:check` | Export `dist/composio_design.html` and `dist/composio_design_ux.html`. Verify account changes, consent dialogs, uncertain callbacks and revocation. |
| `npm run clickhouse:check` | Export `dist/clickhouse_design.html` and `dist/clickhouse_design_ux.html`. Check query identity, independent scales, filtering and historical details. |
| `npm run circleci:check` | Export `dist/circleci_design.html` and `dist/circleci_design_ux.html`. Verify pinned failures, pending retries, cancellations and independent commit histories. |
| `npm run algolia:check` | Export `dist/algolia_design.html` and `dist/algolia_design_ux.html`. Check rank movement, query changes, score details and empty results. |
| `npm run warp:check` | Export `dist/warp_design.html` and `dist/warp_design_ux.html`. Check recall, directory selection, review invalidation and local simulation counts. |
| `npm run vite:check` | Export `dist/vite_design.html` and `dist/vite_design_ux.html`. Verify bar lengths, timing denominators, keyboard inspection and incomplete traces. |
| `npm run vercel:check` | Export `dist/vercel_design.html` and `dist/vercel_design_ux.html`. Check preview navigation, stale review handling and local plan contents. |
| `npm run tailwindcss:check` | Export `dist/tailwindcss_design.html` and `dist/tailwindcss_design_ux.html`. Verify computed grid tracks, ruler stops, local scrolling and invalid width recovery. |
| `npm run svelte:check` | Export `dist/svelte_design.html` and `dist/svelte_design_ux.html`. Exercise independent drafts, starter previews, invalid input and recovery. |
| `npm run superhuman:check` | Export `dist/superhuman_design.html` and `dist/superhuman_design_ux.html`. Check last-message focus, per-invoice undo, filter restoration and failed sync. |
| `npm run storybook:check` | Export `dist/storybook_design.html` and `dist/storybook_design_ux.html`. Check canvas sizing, story navigation, copied links, portable files and upload recovery. |
| `npm run retool:check` | Export `dist/retool_design.html` and `dist/retool_design_ux.html`. Check row identity, blank policies, missing fields and the downloaded mapping. |
| `npm run replit:check` | Export `dist/replit_design.html` and `dist/replit_design_ux.html`. Check setup, lost responses, workspace isolation and the running JSON snapshot. |
| `npm run raycast:check` | Export `dist/raycast_design.html` and `dist/raycast_design_ux.html`. Check command focus, filtering, arithmetic previews, launch counts and shortcut recovery. |
| `npm run nuxt:check` | Export `dist/nuxt_design.html` and `dist/nuxt_design_ux.html`. Check version and rendering changes, held choices, clipboard contents and manual copy recovery. |
| `npm run lovable:check` | Export `dist/lovable_design.html` and `dist/lovable_design_ux.html`. Check sample isolation, selection, outline changes, failure recovery and editable previews. |
| `npm run jenkins:check` | Export `dist/jenkins_design.html` and `dist/jenkins_design_ux.html`. Check reading position, follow mode, rotation and the contents of both downloads. |
| `npm run gitlab:check` | Export `dist/gitlab_design.html` and `dist/gitlab_design_ux.html`. Check prerequisite navigation, stale previews, job order and reused results. |
| `npm run github:check` | Export `dist/github_design.html` and `dist/github_design_ux.html`. Check linked comments, browser history, independent discussions and record-based focus. |
| `npm run expo:check` | Export `dist/expo_design.html` and `dist/expo_design_ux.html`. Use jsQR to decode rendered symbols and check links, tester notes and missing builds. |
| `npm run cursor:check` | Export `dist/cursor_design.html` and `dist/cursor_design_ux.html`. Check independent edits, measured widths, conflict recovery and downloads. |
| `npm run bitbucket:check` | Export `dist/bitbucket_design.html` and `dist/bitbucket_design_ux.html`. Check historical diffs, superseded approvals, withdrawal and focus. |
| `npm run xai:check` | Export `dist/x.ai_design.html` and `dist/x.ai_design_ux.html`. Verify both response shapes, invalid drafts, keyboard switching and original downloads. |
| `npm run voltagent:check` | Export `dist/voltagent_design.html` and `dist/voltagent_design_ux.html`. Check pause, filter, reconnect, missing events and frozen downloads. |
| `npm run v0:check` | Export `dist/v0_design.html` and `dist/v0_design_ux.html`. Verify revision copies, interactive comparisons, draft retention and failed builds. |
| `npm run together:check` | Export `dist/together.ai_design.html` and `dist/together.ai_design_ux.html`. Check demand matching, unit conversion, malformed rates and recovery. |
| `npm run runway:check` | Export `dist/runwayml_design.html` and `dist/runwayml_design_ux.html`. Verify loop frames, touch and keyboard marks, invalid ranges, retry and edit lists. |
| `npm run replicate:check` | Export `dist/replicate_design.html` and `dist/replicate_design_ux.html`. Compare downloaded PNG bytes, frozen inputs and editable drafts. Exercise invalid seeds, failed rendering and retry. |
| `npm run perplexity:check` | Export `dist/perplexity_design.html` and `dist/perplexity_design_ux.html`. Check citation focus, rail resizing, unavailable evidence and notebook downloads. |
| `npm run opencode:check` | Export `dist/opencode.ai_design.html` and `dist/opencode.ai_design_ux.html`. Check real browser paste, manual selection, format help, whitespace and delayed clipboard responses. |
| `npm run openai:check` | Export `dist/openai_design.html` and `dist/openai_design_ux.html`. Exercise every publication, browser history, focus after reflow, empty results and reading list removal. |
| `npm run ollama:check` | Export `dist/ollama_design.html` and `dist/ollama_design_ux.html`. Check platform drafts, command copying, guide downloads, the open picker and version recovery. |
| `npm run mistral:check` | Export `dist/mistral.ai_design.html` and `dist/mistral.ai_design_ux.html`. Check picker states, capacity failures, path isolation, recovery and plan downloads. |
| `npm run minimax:check` | Export `dist/minimax_design.html` and `dist/minimax_design_ux.html`. Check timing, format eligibility, revision, cancellation and plan downloads. |
| `npm run midjourney:check` | Export `dist/midjourney_design.html` and `dist/midjourney_design_ux.html`. Check framing, linked pan, overlay, retry, picks and downloads. |
| `npm run langchain:check` | Export `dist/langchain_design.html` and `dist/langchain_design_ux.html`. Check graph selection, duration scales, ordering, restricted results, clipboard fallback and JSON downloads. |
| `npm run jobright:check` | Export `dist/jobright_design.html` and `dist/jobright_design_ux.html`. Verify filters, portfolio criteria, saving, hidden jobs, recovery and keyboard or touch controls. |
| `npm run huggingface:check` | Export `dist/huggingface_design.html` and `dist/huggingface_design_ux.html`. Check owner selection, release recovery, clipboard contents and keyboard or touch operation. |
| `npm run gemini:check` | Export `dist/gemini_design.html` and `dist/gemini_design_ux.html`. Check report-only answers, upload recovery, chat isolation, download contents and menu focus. |
| `npm run elevenlabs:check` | Export `dist/elevenlabs_design.html` and `dist/elevenlabs_design_ux.html`. Check cue playback, voice switching, recovery and downloaded audio. |
| `npm run deepseek:check` | Export `dist/deepseek_design.html` and `dist/deepseek_design_ux.html`. Check input composition, queued edits, cancellation, one delivery and the downloaded exchange. |
| `npm run cohere:check` | Export `dist/cohere_design.html` and `dist/cohere_design_ux.html`. Check pairing, query ranks, focus and CSV contents. |
| `npm run anthropic:check` | Export `dist/anthropic_design.html` and `dist/anthropic_design_ux.html`. Check the study notes, citation return, missing appendix recovery, audience scope and downloaded brief. |
| `npm run claude:check` | Export `dist/claude_design.html` and `dist/claude_design_ux.html`. Check preview, rewrite recovery, individual undo and downloaded text. |
| `npm run character:check` | Export `dist/character_design.html` and `dist/character_design_ux.html`. Check both files and the gallery, including draft recovery and downloaded text. |
| `npm run gallery:offline` | Bundle CSS, scripts and the project license into `dist/frontend-md.html` for offline use. |
| `node tests/routes.mjs` | Exercise 129 paths at 1280, 901, 899 and 320 px. Add `--offline` to test the single file. |
| `node tests/journeys.mjs` | Test the five journeys at 1280, 701, 700 and 320 px. Add `--offline` after bundling to check the single HTML file. |
| `npm run test:pages -- shopify` | Check the selected route or journey, both gallery modes and the dedicated offline and control tests where available. Use catalog IDs such as `linear.app` or enterprise folder names such as `scan`. |
| `npm run test:pages -- nike shopify --capture` | Share one browser for affected pages. Write just their screenshots in this checkout once all checks pass. Omit `--capture` to leave screenshots alone. |
| `npm run gallery:check` | Check profile text, check PNG signatures and end markers, verify both Wiki sections and exercise all examples with pointer and keyboard at two viewport widths. |
| `npm run gallery:refresh` | For a full gallery rebuild, replace the two PNGs per profile, refresh the marked blocks in profile Markdown and stage Wiki Markdown in `wiki-preview/`. Review changes before publishing. |

The refresh command only writes local files. It leaves the remote Wiki untouched. The [gallery styles](gallery.css), [shared renderers](components.js), [catalog](catalog.js) and [category scenarios](scenes) are plain browser files. The markup helpers accept only repository-authored text. User drafts are restored as input values.

Edit the dedicated UX.md by hand when the task changes. The gallery check verifies the interaction text and leaves the file intact. To refresh only the Markdown after editing navigation, run `node scripts/gallery-docs.mjs --write` from the repository root with Chromium installed. Review the changes to the profiles and the staged `Gallery*.md`, `Example-*.md` and `UX-Questions.md` pages. The same command generates both home pages from [wiki-home.mjs](../../scripts/wiki-home.mjs). Edit the tutorials, sidebar and footer in the Wiki checkout. Follow the [Wiki guide](../../docs/wiki/README.md) to check the combined preview. For preview changes, verify that GitHub keeps both images inside the summary without wrapping them in links. Check pointer and keyboard toggling, the jump back to the thumbnails and the category return link on desktop and mobile. Preserve the `Example-` page names when editing headings so profile links keep working.
