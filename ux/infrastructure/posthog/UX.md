# PostHog · Link a replay to an event

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md?plain=1#L507)

**给参与者的任务**　六秒处有个值得回看的动作。先查结账失败原因，再找回最初的位置。

## 会话回放定位 · User decision

A researcher needs to inspect a checkout error without moving an earlier bookmark.

**体验目标**　暖色边栏承载事件说明，定位错误后从原时间继续回放。

## Journey · 操作路径

**试走路径**　标记六秒处，定位四十二秒的错误，返回后核对标记仍属原时刻。

`Bookmark 00:06` → `Inspect error` → `Return to start`

After **Inspect error** look for `00:42 paused` · After **Return to start** look for `Saved · 00:06`.

## Transfer and evaluation · 迁移与验证

Ask someone to bookmark 00:06, inspect the error from 00:18 and recover both times. Scrubbing to recover either position or mistaking a held frame for payment footage would challenge the design. 请参与者标记第 6 秒，从第 18 秒查错，再找回两个时刻。如果仍需手动拖动寻找，或把保留画面当成支付录像，应重新设计。

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Let an event in the warm side list seek the recording. If that interval is redacted, keep the event available and explain the gap. See [replay and event states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/posthog/DESIGN.md).

事件定位录屏，脱敏区间保留事件并解释缺口。

## Design preservation · 视觉保护

A cream documentation surface and playful marginal illustrations invite exploration.

Keep illustration outside the replay. Link timeline markers to an event list with precise times.

**Trade-off** — A separate event browser breaks playback context.

## Resume a replay

Bookmark playback before seeking to the error. Offer a return to the captured time without forcing replay from the beginning.

Give markers a timestamp and keyboard target. On missing frames identify the gap and keep the last playable position. Never jump to a different session as fallback.

**交互取舍**　查错前记下当前时间，定位错误后仍可回到刚才的播放点。

## Playback, inspection and saved time · 播放、查错与书签

1. Use the same fictional checkout in both editions. Start paused at 00:06. Event selection and timeline input pause playback. Opening Recording stops the clock. At 00:59 Replay starts at zero.
2. Save the current playable second. Seeking and inspecting never move that bookmark. Its timestamp seeks back while Clear bookmark removes it without moving the playhead.
3. Capture the inspection origin once. Selecting the validation event again pauses at 00:42 without overwriting that origin. Return to start restores the captured time in UX and the initial 00:06 in DESIGN.
4. Keep payment metadata selectable. A seek into 00:26–00:31 holds the previous frame and explains the gap. Playback stops at 00:25. Play again to continue at 00:32. One more arrow key at a blocked boundary crosses the gap in the requested direction.
5. Use simulated frames and a local timer. No visitor recording, payment details or remote event stream are required.

### 中文操作规则

1. 两版使用同一模拟结账流程，从第 6 秒暂停开始。选择事件或调整时间轴时暂停，打开录制说明时停止计时。第 59 秒结束后重播从零开始。
2. 保存当前可播放秒数。跳转和查错不改写书签。点击已保存时间可以返回，清除书签不移动播放位置。
3. 只在开始查错时记录起点。重复选择校验错误时暂停在第 42 秒，保留最初起点。返回时 UX 版恢复查错前的位置，DESIGN 版恢复初始第 6 秒。
4. 支付事件仍可选。定位到第 26 至 31 秒时保留上一个可播放画面并解释原因。连续播放停在第 25 秒，再播放从第 32 秒继续。键盘遇到边界时再按一次同方向键可跳过缺口。
5. 使用模拟画面和本地计时器，无需访问真实访客录像、支付信息或远端事件流。

[Example · 示例实现](../../../examples/gallery/posthog.js) · [Browser checks · 浏览器验证](../../../tests/posthog.mjs)

## Acceptance

Select a recorded error, inspect its properties and resume from the same timestamp.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#posthog`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect error** and check for **00:42 paused**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Bookmark 00:06**. Look for **Saved · 00:06**.
3. Use **Clear bookmark** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-posthog) · [Profile](../../../profiles/infrastructure/posthog.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
