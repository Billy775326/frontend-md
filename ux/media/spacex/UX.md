# SpaceX · Track a mission timeline

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md?plain=1#L225) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md?plain=1#L267)

**任务时间线跟踪**　黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。

## Design fit

White uppercase headings and full-bleed imagery stand out against black.

Give the current milestone a text timeline below the media. Pair countdowns with an absolute time and zone.

**Trade-off** — A video-only status page hides changes when playback is unavailable.

## Keep mission time independent

Attach a time conversion to the mission clock independently of video. Propagate schedule changes to both zones together.

Keep the schedule available without video. On delay update both zone labels and dates together. If a new time is unknown, show the hold explicitly and remove the countdown.

**交互取舍**　在暂停视频时也能查看北京时间，延期后两地时钟同步更新。

## Acceptance

Pause media and delay the scheduled event. The new time and status remain readable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#spacex`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Delay 30 min** and check for **14:30 UTC**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Add Beijing time**. Look for **22:00**.
3. Use **UTC only** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-spacex) · [Profile](../../../profiles/media/spacex.md) · [All UX specs](../../README.md#media)
