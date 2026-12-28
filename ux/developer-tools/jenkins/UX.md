# Jenkins · Diagnose a build log

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md?plain=1#L425) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md?plain=1#L487)

**给参与者的任务**　构建日志还在增长。找到最初缺少的文件，读完最新输出后再回到那一行。

## 构建日志诊断 · User decision

A build owner wants a stable failure line while a log continues to grow.

**体验目标**　目录按阶段跳转错误行，日志继续追加时保留原阅读位置。

## Journey · 操作路径

**试走路径**　定位第 82 行并固定，返回最新日志，再用阶段入口核对文件名。

`Jump to error` → `Pin failure` → `Back to latest` → `Jump to error`

After **Back to latest** look for `082 · missing`.

## Transfer and evaluation · 迁移与验证

Compare both versions after appending six lines and rotating Build 419. Ask which file was missing and which lines are still retained. If readers cite exit code 1 as the cause or submit a saved excerpt as current output, revise the source labels. 在两版中都追加六行并轮换日志，请参与者指出缺失文件及现存行号。如果把退出码当成原因或把旧片段当成当前日志，应调整来源提示。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Let the stage index jump to an error line without enabling tail mode. After log rotation, identify the original build before offering newer output. See [console states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/jenkins/DESIGN.md).

跳错行时暂停跟随，日志轮换后先标明原构建。

## Design preservation · 视觉保护

Document-like white pages pair a dark header with a contents list and code listings.

Use stage anchors in the contents list. Jump to the first error with neighboring lines and a stable line link.

**Trade-off** — A modal per log section makes adjacent context hard to compare.

## Keep log anchors stable

Bookmark the failed line independently of the latest output. Preserve line numbers when switching between the error and the tail.

Use stable line numbers, even when appending output. If a line has aged out, identify the retained range and provide a return to the tail. Allow horizontal scrolling only inside code.

**交互取舍**　把失败行固定为书签，切回实时日志后仍保留原行号和错误上下文。

## Build 419 · Reading a growing log

1. Start at lines 073–093. In either edition, jump by stage or choose **Jump to error**. Focus the output with 080–084 visible. Keep line 082 selected while appending three lines. Update the unread count without moving either scroll axis. **Back to latest** resumes following.
2. In the enhanced edition, scrolling away from the tail pauses following. Keep keyboard and touch scrolling uninterrupted. A direct error jump connects the fixture load at 081 to the missing file at 082 and exit at 084. Let the reader download 080–084 before deciding whether to bookmark it.
3. **Pin failure** preserves the five lines with the build ID during this exercise. Visit the tail, then use **Return to line 082**. Removing the bookmark clears its return action. Open and dismiss build metadata without losing the reading position.
4. **Rotate log** keeps the latest eight lines at that moment. If the requested line has expired, identify the remaining range and offer the tail. Only a previously pinned excerpt can still show 080–084. Keep its download separate from **Download log**, which exports the retained lines.
5. Stop appending at 099. **Restart** clears the bookmark and restores the original sample. These local controls simulate events. A live console needs a stable build identifier and permission to retain log excerpts. Omit saving when policy disallows it.

### 构建 419 · 阅读增长中的日志

1. 初始日志为 073–093。两版均可跳转阶段或定位错误。焦点进入日志，080–084 行同时可见。追加三行后保持第 082 行选中、横纵滚动位置不变，只更新未读数。回到末尾后恢复跟随。
2. 增强版中，从末尾往上滚动即暂停跟随。键盘和触摸滚动不能中途被打断。直接定位错误后，串联 081 加载数据、082 文件缺失与 084 异常退出。固定前也能下载五行原文。
3. 固定失败行时，在本次演练内保留构建编号和五行片段。读完最新输出后可直接返回第 082 行。移除书签后清除返回入口。查看和关闭构建详情后仍保留阅读位置。
4. 轮换时仅保留当时最后八行。目标行过期后告知剩余范围并允许返回末尾。只有轮换前固定的片段仍能展示 080–084，与当前保留日志分别下载。
5. 追加到第 099 行后停止。重新演练时清除书签并恢复初始样本。演练使用本地模拟事件。接入实际构建系统时需要稳定的构建标识和保存权限，禁止留存日志时应取消保存功能。

[Console implementation · 日志实现](../../../examples/gallery/jenkins.js) · [Browser checks · 浏览器验证](../../../tests/jenkins.mjs)

## Acceptance

Append output while reading an error. Its line anchor and scroll position stay fixed.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#jenkins`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Jump to error** and check for **Line 082**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin failure**. Look for **082 · missing sample.csv**.
3. Use **Remove bookmark** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-jenkins) · [Profile](../../../profiles/developer-tools/jenkins.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
