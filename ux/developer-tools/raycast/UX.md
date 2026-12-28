# Raycast · Launch a keyboard command

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L419) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L478)

**给参与者的任务**　输入 cal 后想先算一个数，再去日历看安排。哪些动作真的打开了应用？

## 键盘命令启动 · User decision

A keyboard user searching for cal wants to disambiguate a utility from a calendar before launch.

**体验目标**　深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。

## Journey · 操作路径

**试走路径**　预览计算器，返回候选，打开日历，再回到原搜索。

`Preview calculator` → `Back to matches` → `Open calendar` → `Return to commands`

After **Open calendar** look for `Calendar opened`.

## Transfer and evaluation · 迁移与验证

Ask the reader to calculate 12 + 24 and read the Friday appointment. Compare their estimate of application launches with the counter. If a preview feels like a second launch, revisit the return label and state indicator. 请参与者计算 12 + 24 并查看周五日程。对照主观判断和启动计数。若预览被当成第二次启动，应调整返回文案和状态提示。

## Control choice and limits · 控件与适用边界

[Temporary dialog · 临时弹窗](../../../patterns/overlays/dialog.md)　Keep the active command adjacent to search for rapid keyboard execution. For destructive commands, name the exact target and focus Cancel first. See [command states](https://github.com/Billy775326/frontend-md/blob/main/ux/developer-tools/raycast/DESIGN.md).

搜索框旁标明当前命令，危险操作另核对目标。

## Design preservation · 视觉保护

Thin dark frames and compact command cards put the query and results in one small area.

Focus search immediately. Show the highlighted action and shortcut together, with a second decision for destructive commands.

**Trade-off** — A nested toolbar forces a pointer detour for common commands.

## Protect keyboard intent

Resolve the ambiguous query before running a command. Let the calculator preview replace the calendar result without opening either application.

Keep focus in the query while arrows move the active result. Enter invokes the named result only. When results change, clear obsolete selection. Offer a separate confirmation for destructive commands.

**交互取舍**　搜索结果可直接切换到计算器预览，回到日历后再执行，避免误开应用。

## Command scope · 命令作用范围

1. Start with focus in the search field and three matches for `cal`. Up and Down wrap through the visible matches without moving DOM focus. Keep the active descendant, selected row and named launch action in sync. Tapping a row selects it. A separate action executes it.
2. Recompute the active match after a query change. With no results, remove the launch and preview controls. Ignore Enter during composition or key repeat. Clearing the query restores all available commands.
3. Enhanced mode offers local arithmetic when Calculator matches. Preview leaves both the active result and launch count intact. Accept two signed decimal numbers and one basic operator. Keep an invalid expression editable. Escape returns to the search or the calendar that opened the preview.
4. Launching Calendar or Calculator increments the local count once. Return to commands with the query and selection intact. The exercise simulates openings and personal shortcuts without accessing an operating system launcher or a real calendar.
5. For shortcut removal, show the exact personal shortcut and focus Cancel. Enter on Cancel and Escape both keep the shortcut. Require a distinct removal action. Keep calendar data intact and allow undo from the same window.

### 中文操作规则

1. 初始焦点在搜索框，`cal` 对应三个候选。上下键在可见项间循环，焦点留在输入框。辅助技术读出的当前项、行高亮和启动文案必须一致。触摸候选只做选择，另按动作按钮执行。
2. 查询变化后重新确定选中项。没有结果时移除启动和预览操作。输入法组字及长按重复产生的回车不执行命令。清空后恢复全部可用项。
3. 增强版在计算器匹配时提供本地预览，保留选中项和启动次数。接受两个带符号的十进制数和一个四则运算符。错误表达式可原位修改。Esc 回到打开预览的搜索框或日历。
4. 打开日历或计算器只增加一次本地启动计数。返回后保留查询和选择。本例模拟应用启动和个人快捷方式，不访问系统启动器或真实日历。
5. 移除时明确列出个人快捷方式，默认聚焦取消。此时按回车或 Esc 都保留快捷方式。只有单独选择移除才生效，日历数据保留，原窗口可撤销。

[Launcher implementation · 启动器实现](../../../examples/gallery/raycast.js) · [Browser checks · 浏览器验证](../../../tests/raycast.mjs)

## Acceptance

Filter, move down twice and press Enter. Only the highlighted command is chosen and Escape returns focus.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#raycast`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Open calendar** and check for **Calendar opened**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview calculator**. Look for **Calculator · Local**.
3. Use **Back to matches** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-raycast) · [Profile](../../../profiles/developer-tools/raycast.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
