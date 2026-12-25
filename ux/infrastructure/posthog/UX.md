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

For interview analysis store annotations by media time. Count attempts to find the original moment by scrubbing.

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Let an event in the warm side list seek the recording. If that interval is redacted, keep the event available and explain the gap.

事件定位录屏，脱敏区间保留事件并解释缺口。

## Design preservation · 视觉保护

A cream documentation surface and playful marginal illustrations invite exploration.

Keep illustration outside the replay. Link timeline markers to an event list with precise times.

**Trade-off** — A separate event browser breaks playback context.

## Resume a replay

Bookmark playback before seeking to the error. Offer a return to the captured time without forcing replay from the beginning.

Give markers a timestamp and keyboard target. On missing frames identify the gap and keep the last playable position. Never jump to a different session as fallback.

**交互取舍**　查错前记下当前时间，定位错误后仍可回到刚才的播放点。

## Acceptance

Select a recorded error, inspect its properties and resume from the same timestamp.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#posthog`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect error** and check for **00:42 paused**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Bookmark 00:06**. Look for **Saved · 00:06**.
3. Use **Clear bookmark** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-posthog) · [Profile](../../../profiles/infrastructure/posthog.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
