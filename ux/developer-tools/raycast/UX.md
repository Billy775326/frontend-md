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

In a desktop launcher separate preview from execution. Ask how many apps were opened and count launches of the wrong match.

## Control choice and limits · 控件与适用边界

[Temporary dialog · 临时弹窗](../../../patterns/overlays/dialog.md)　Keep the active command adjacent to search for rapid keyboard execution. For destructive commands, name the exact target before accepting another Enter.

搜索框旁标明当前命令，危险操作另核对目标。

## Design preservation · 视觉保护

Thin dark frames and compact command cards put the query and results in one small area.

Focus search immediately. Show the highlighted action and shortcut together, with a second decision for destructive commands.

**Trade-off** — A nested toolbar forces a pointer detour for common commands.

## Protect keyboard intent

Resolve the ambiguous query before running a command. Let the calculator preview replace the calendar result without opening either application.

Keep focus in the query while arrows move the active result. Enter invokes the named result only. When results change, clear obsolete selection. Offer a separate confirmation for destructive commands.

**交互取舍**　搜索结果可直接切换到计算器预览，回到日历后再执行，避免误开应用。

## Acceptance

Filter, move down twice and press Enter. Only the highlighted command is chosen and Escape returns focus.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#raycast`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Open calendar** and check for **Calendar opened**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview calculator**. Look for **Calculator · Local**.
3. Use **Back to matches** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-raycast) · [Profile](../../../profiles/developer-tools/raycast.md) · [All UX specs](../../README.md#developer-tools)

[Interaction path](../../../examples/gallery/routes/developer-tools.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
