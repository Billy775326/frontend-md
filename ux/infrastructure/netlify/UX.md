# Netlify · Review a site preview

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L556)

**给参与者的任务**　正在给预览提意见时新构建完成了。你刚写的批注会交给哪一版？

## 站点预览验收 · User decision

A reviewer writing feedback must keep the preview attached to the build originally inspected.

**体验目标**　白色预览区固定构建版本，出现新构建也不替换正在验收的页面。

## Journey · 操作路径

**试走路径**　先在 41 上写批注，再让 42 完成，确认原预览和批注归属后重放。

`Annotate build 41` → `Finish newer build` → `Replay build`

After **Finish newer build** look for `Review for #41`.

## Transfer and evaluation · 迁移与验证

Ask the reviewer to draft a morning caption and finish build 42. Can they find the draft again after inspecting the evening edition? Check which build they expect a local save to affect. 写一条清晨渡轮的批注，再完成构建 42。查看傍晚版本后，观察能否找回草稿，并说明本地保存对应哪次构建。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the build identifier beside the white preview. A newer build can offer a switch, but its review must start with its own evidence. See [preview states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/netlify/DESIGN.md).

预览锁定构建，新版本可切换且须独立验收。

## Design preservation · 视觉保护

Large rounded white stages frame content, with cyan reserved for the strongest action.

Show a preview and its build status together. Open the selected preview in a separate tab with its version visible.

**Trade-off** — A global latest link can replace the build under review.

## Bind review notes to builds

Record review notes against build 41. A newer build may announce readiness but must never inherit a draft for the older preview.

If a preview expires preserve unsent notes with its build ID. Ask for explicit navigation to a replacement and reset the review status for the new build.

**交互取舍**　验收意见绑定固定的构建 41，新构建就绪时不迁移草稿。

## Review by build · 按构建验收

1. Pin build 41. Finishing build 42 announces availability without replacing the pinned content. A separate preview tab contains only the selected edition and its ID. It never receives draft text.
2. Both versions keep independent notes for each build. The enhanced editor names the active build and reports an unsaved draft on the other one. Hide or Escape inside the editor preserves the draft. Switching requires a deliberate action.
3. Disable saving for empty, whitespace-only or unchanged text. Limit the field to 280 characters. Revert restores the last saved note. Undo revert recovers the previous draft until the next edit.
4. Expiration removes the open link and disables saving for that edition. Keep its draft editable. Restore the preview to save. Replay on 41 restarts the simulated readiness of 42 without moving either note.
5. All previews and notes are local. Reloading or resetting clears this session. A connected implementation must verify the preview ID and permission at submission.

### 中文操作规则

1. 初始固定构建 41。完成 42 后只报告就绪，不替换固定内容。新标签页仅包含所选期刊与构建号，不带入批注。
2. 两版按构建分别保留批注。增强版标明当前验收版本，并提示另一版仍有未保存草稿。隐藏编辑器或在输入框按 Esc 均保留草稿，切换版本须显式操作。
3. 空文本、纯空白或没有修改时禁用保存。输入上限为 280 个字符。还原恢复上次保存的批注，在下次编辑前可撤销还原并找回草稿。
4. 预览过期时移除打开入口并禁用该版本保存，保留可编辑草稿。恢复预览后可保存。在 41 上重放会重新模拟 42 的就绪过程，不迁移批注。
5. 预览和批注均为本地数据。刷新或重置页面会清空会话。实际接入时须在提交时检查预览编号与权限。

[Example · 示例实现](../../../examples/gallery/netlify.js) · [Browser checks · 浏览器验证](../../../tests/netlify.mjs)

## Acceptance

Finish a newer build while reviewing an older one. The active preview remains pinned.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#netlify`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Finish newer build** and check for **Build 42 ready**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Annotate build 41**. Look for **Review for #41**.
3. Use **Hide review note** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-netlify) · [Profile](../../../profiles/infrastructure/netlify.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
