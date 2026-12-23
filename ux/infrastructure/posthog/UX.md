# PostHog · Link a replay to an event

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md?plain=1#L507)

**会话回放定位**　暖色边栏承载事件说明，定位错误后从原时间继续回放。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#posthog`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Inspect error** and check for **00:42 paused**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Bookmark 00:06**. Look for **Saved · 00:06**.
3. Use **Clear bookmark** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-posthog) · [Profile](../../../profiles/infrastructure/posthog.md) · [All UX specs](../../README.md#infrastructure)
