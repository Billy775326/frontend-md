# Uber · Confirm a pickup point

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L401) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/uber/DESIGN.md?plain=1#L483)

**给参与者的任务**　不依赖地图颜色，为东门接车写一句能找到乘客的说明。换回西门后还能照用吗？

## 上车点确认 · User decision

A rider at a station needs a pickup gate identifiable from words as well as the map.

**体验目标**　黑白地址栏联动地图与入口，文字选择也能更换上车点。

## Journey · 操作路径

**试走路径**　切到东门，预览接车说明，再切到西门确认路标和地址。

`East entrance` → `Preview pickup note` → `West entrance`

After **Preview pickup note** look for `Taxi lane` · After **West entrance** look for `Bus stop`.

## Transfer and evaluation · 迁移与验证

For a venue with several doors, ask riders to describe the pickup without seeing the map. Check whether they name both the gate and landmark, and whether they can tell which gate is confirmed after canceling a change.

在多入口场馆让乘客不看地图描述上车点，检查能否说出入口和地标，并在取消变更后认出已确认的入口。

## Control choice and limits · 控件与适用边界

[Canvas tools · 画布工具](../../../patterns/layout/canvas.md)　Use words and map pins as equivalent entrance selectors. A street match alone cannot resolve a station with multiple gates. The fictional map uses no location access. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/uber/DESIGN.md).

入口文字和图钉均可选择同一上车点。共用街道地址的多个门须进一步选择。示意图不请求定位权限。

## Design preservation · 视觉保护

A black-and-white structure gives location text high priority beside a map.

Keep the pickup label and address visible while the pin moves. Provide a searchable text alternative to dragging.

**Trade-off** — A pin alone cannot distinguish nearby entrances with the same street address.

## Confirm the exact entrance

Offer a textual pickup card keyed to the active gate. Recompute the landmark and direction on entrance change before sharing.

Bind address, gate and marker to one pickup choice. If location permission is missing, keep text selection usable. Ask for review before accepting an updated pickup point.

**交互取舍**　按当前入口生成可读上车说明，切换后同步更新方向、站点和地标。

## Distinguish lookup from confirmation · 区分查找与确认

1. Search by street, gate or landmark. Keep the current selection until a rider chooses a match or a pin. Disable review while a query is unresolved. Clear or Escape restores both gates without discarding the last confirmation.
2. Drive the pin, entrance, summary and note from one selection. In text mode update the entire meeting instruction when switching sides. Return to the same gate on the map.
3. Review the gate and landmark in a dialog. When replacing a confirmed pickup, identify both gates. Go back and Escape retain the previous confirmation and return focus to review.
4. Confirm once, return focus to the selected gate and prevent a duplicate confirmation. No location lookup, ride request or external message is sent.

### 中文操作规则

1. 按街道、门号或地标查找。选中结果或图钉前保留当前选择。查询尚未解决时禁用复核。清除或 Escape 恢复两个入口，保留此前确认。
2. 图钉、入口、摘要和说明共用同一选择。文字模式切换方向时整句重算接车说明，返回地图后仍选中同一入口。
3. 在弹窗复核门号和地标。更改已确认的上车点时列出新旧门号。返回或 Escape 保留原确认，并把焦点还给复核按钮。
4. 确认一次后聚焦已选入口，防止重复确认。示例不查定位、不呼叫车辆、不发送外部消息。

[Example · 示例实现](../../../examples/gallery/uber.js) · [Browser checks · 浏览器验证](../../../tests/uber.mjs)

## Acceptance

Select a different entrance by text and verify both marker and summary update before confirmation.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#uber`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **East entrance** and check for **Gate E**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview pickup note**. Look for **West · Bus stop**.
3. Use **Return to map** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-uber) · [Profile](../../../profiles/media/uber.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
