# Workspace navigation · 工作区导航

[Patterns · 交互模式](../README.md) · [Offline example · 离线示例](../../examples/navigation/index.html) · [Checks · 验收](../../tests/navigation.mjs) · [Screenshots · 截图](https://github.com/Billy775326/frontend-md/wiki/Workspace-navigation)

## Does the work need a sidebar?

| Task | Place the control | Reconsider when |
| --- | --- | --- |
| Switch modules in an administrative workspace | End of the navigation heading, above the scrollable links | There is only one destination or a short linear task |
| Repeatedly switch between familiar tools | A compact labeled rail with a centered expand control at the top | Similar icons or long localized names make people guess |
| Read a report | Offer a contents disclosure at the document heading for long chapters | A single column and short citations already serve the reader |
| Edit a board | Put view tools at the [canvas perimeter](../layout/canvas.md) | An edge control covers handles or intercepts a drag |
| Open infrequent navigation on a narrow screen | A labeled menu button in the top bar opens a temporary [dialog](../overlays/dialog.md) | Frequent switching needs persistent destinations |
| Browse a landing page | Keep a short set of links in the header | Add a new level only when a real hierarchy emerges |

The [Carbon left panel guidance](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/guidelines) distinguishes product navigation from the global header. The following dimensions belong to this fictional workspace. Derive the breakpoint from the actual labels, usable content width and zoom in your own project.

## Decision record

**Evidence.** A workspace implementation went through several toggle placements, from both sides of the brand to the top and middle of a panel edge and finally the navigation heading. This is a record of rework. The explanations below are risks to investigate. No participant error rates were collected.

**Context.** An analyst moves between monitoring and history, then needs horizontal room to compare runs. The brand links to the product. The toggle changes only the navigation. The current record, filter and unfinished note belong to the workspace.

**Choice.** Keep the same button in the first navigation row, reachable after scrolling. Its position is relative to its owner. The pointer target moves horizontally when the available width changes. The keyboard focus stays on the button. Show the next action in the name and icon, and the current state in `aria-expanded`.

**Rejected placements.** A button next to the brand competes with the product home link. Floating it at the top corner breaks the alignment with the section it changes. A halfway edge handle competes with row actions and can capture clicks meant for the table. A bottom-only setting forces a detour for a repeated task.

**When to change it.** Observe first-time users returning from a wide table. If they cannot find expand, confuse two icons or repeatedly miss after switching, test persistent text or a fixed header location. If people never leave the table, remove the shell from that workflow. Record misses and mistaken destinations separately from task completion.

| State | Behavior and observable result |
| --- | --- |
| Desktop, 1056 CSS px and wider | Open at 218px by default. Use a borderless double left chevron on the right of the workspace heading with a 44 × 44px target. Hover gives a light gray background. |
| Compact desktop | Use a 72px rail. Center the double right chevron in the same row. Name the control **Expand sidebar**. Identify the current destination with a bar, text or icon emphasis and `aria-current="page"`. |
| Hints | Show names after 350ms of pointer dwell and immediately on keyboard focus. Keep the focused name aligned while resizing the visible rail. Escape hides it until the next focus or hover. Hovering the hint itself keeps it visible. The accessible name works without a hint. |
| Short viewport | Keep the heading and Settings outside the scrolling destinations. Verify that focus reveals every link. Check both edges of the sidebar for intercepted clicks. |
| 1055px and below | Use a menu before the brand. Move navigation into a named modal. Close, backdrop and Escape restore the opener. Choosing a destination moves focus to its main heading. Resizing closes the dialog and restores the desktop choice. |
| Preference | Settings and the toggle write one display preference. Retain only that preference locally. Explain session-only fallback if storage is unavailable. Avoid transition delays and respect reduced motion. |

## Try a regression

Open `examples/navigation/index.html` from the extracted project. Filter for **Atlas**, enter a note and collapse with the keyboard. Resize to 1055px, dismiss the menu and return to 1056px. Expect the compact choice, note, filter and selected page to survive. Open Settings, choose labels and return. See [focus recovery](../accessibility/focus.md).

## 工作区案例

先判断是否反复跨模块。单页表格无需额外侧栏，长文按需展开目录，画布把工具放在不遮挡内容的边缘，营销页优先用短导航。此示例的品牌入口属于产品，开关只改变导航宽度。品牌两侧容易与回首页混淆，悬浮边缘易遮挡表格，放在底部设置里会增加往返。

- 桌面从 1056px 起，展开宽 218px，标题行右端是无边框双左箭头。折叠至 72px 后同一行居中显示双右箭头。点击区均为 44 × 44px。固定的是导航内的位置关系，切换时保留焦点。
- 悬停浅灰底，350ms 后显示名称，键盘聚焦立即显示，调整窗口时提示跟随可见的焦点项。Esc 收起后，单独调整窗口不会再次展开。当前页有选中标识。中间独立滚动，顶部开关与底部设置持续可达。
- 1055px 及以下从品牌左侧打开模态导航。关闭、遮罩和 Esc 返回入口，选页后聚焦主标题。恢复桌面时沿用原偏好。设置与开关同步，只保存显示方式。存储不可用时说明本页有效。
- 用 Atlas 筛选和未提交备注跨断点验证。另观察初次使用者能否找到展开、分清图标和连续点中。若误触集中，比较常显文字或固定顶栏。尺寸只适用于此例。
