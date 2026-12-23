# Raycast · Launch a keyboard command

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L419) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/raycast/DESIGN.md?plain=1#L478)

**键盘命令启动**　深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#raycast`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Open calendar** and check for **Calendar opened**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview calculator**. Look for **Calculator · Local**.
3. Use **Back to matches** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-raycast) · [Profile](../../../profiles/developer-tools/raycast.md) · [All UX specs](../../README.md#developer-tools)
