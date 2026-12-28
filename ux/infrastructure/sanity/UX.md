# Sanity · Preview editorial changes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L210) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sanity/DESIGN.md?plain=1#L98)

**给参与者的任务**　早先的预览比新预览更晚返回。编辑现在应审阅哪一版，依据是什么？

## 内容发布前预览 · User decision

An editor waiting for two previews needs to know which revision is safe to review.

**体验目标**　深色面板标注预览修订，迟到响应不得覆盖新内容。

## Journey · 操作路径

**试走路径**　模拟旧预览迟到，查看请求记录，重放并确认新版标题不回退。

`Receive late preview` → `Trace requests` → `Replay`

After **Trace requests** look for `v18 → displayed`.

## Transfer and evaluation · 迁移与验证

Ask which article can enter review when v20 fails and v19 arrives last. If the editor chooses either the most recent response or the old visible preview, revisit the status labels. 当 v20 失败且 v19 最后返回时，询问哪篇文章可以进入审阅。若用户选择了最后返回的结果或仍可见的旧稿，需要调整状态提示。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Keep the revision badge on the preview side of the dark editor. If the preview lags, retain its own revision until the new render arrives. See [draft and preview states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/sanity/DESIGN.md).

预览标明实际渲染版本，迟到响应不能冒充新稿。

## Design preservation · 视觉保护

A structured near-black working surface leaves room for visually independent content.

Pair editable fields with a preview. Mark the revision rendered in the preview and indicate pending changes.

**Trade-off** — An unlabeled live preview can make unsaved edits appear published.

## Ignore stale previews

Expose request order alongside the preview revision. When a stale response arrives, record the discard and retain the newer article.

Match responses to draft revisions. If the newest request fails, label the last successful preview with its revision and keep editing available. A late response cannot clear a newer error.

**交互取舍**　用请求记录核对返回顺序，迟到的旧预览标记为已丢弃，正文仍绑定新修订。

## Draft snapshots and response order · 草稿快照与返回顺序

1. Keep the editable draft separate from the rendered snapshot. Require a nonblank headline. Editing either field clears the local review and leaves the previous preview intact.
2. Request preview captures both fields. Receive newest resolves the current request. A late response for another version or an already edited draft is discarded. Replay queues v17 again without resetting edits.
3. On failure retain the last successful article, show the failed revision and keep the draft editable. A late success cannot erase that error. Retry the same revision unless the draft changed.
4. Enable review only for a matching successful preview. Mark and undo are local to this page. Show the last 12 request events in order. Escape closes the trace and restores focus.
5. The simulator allows six outstanding requests. At capacity, resolve an older one before requesting another. It never publishes an article.

### 中文操作规则

1. 编辑中的草稿与已渲染快照分开保存。标题不能为空白。修改任一字段即清除本地审阅标记，保留上次预览。
2. 请求预览时捕获两个字段。接收最新响应时处理当前请求。其他版本或草稿已修改时返回的旧结果直接丢弃。重放只重新排入 v17，保留编辑内容。
3. 失败时保留最后成功的文章，标明失败版本并允许继续编辑。旧响应不能清除新错误。草稿未变时重试同一版本。
4. 只允许审阅与当前草稿一致的成功预览。标记和撤销仅作用于本页。按顺序展示最近 12 条请求事件，Escape 关闭记录并恢复焦点。
5. 模拟器最多保留六个待处理请求。达到上限时先接收一个旧响应，再请求新预览。页面不会发布文章。

[Example · 示例实现](../../../examples/gallery/sanity.js) · [Browser checks · 浏览器验证](../../../tests/sanity.mjs)

## Acceptance

Delay preview rendering and type twice. An older response cannot replace the newest revision.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#sanity`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Receive late preview** and check for **Older response ignored**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace requests**. Look for **v18 → displayed**.
3. Use **Close trace** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-sanity) · [Profile](../../../profiles/infrastructure/sanity.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
