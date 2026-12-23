# The Verge · Scan a technology news feed

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md?plain=1#L201) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/theverge/DESIGN.md?plain=1#L99)

**科技资讯速览**　粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。

## Design fit

Heavy display lettering and an almost black canvas make headline scale a strong signal.

Separate the lead story from a compact chronological stream with explicit times and read state.

**Trade-off** — Applying headline scale to every item erases editorial hierarchy.

## Keep the reading list stable

Pin a story by its publication time in the reading list. Keep it reachable even as the large cover headline changes.

Anchor the current item by article ID when the lead changes. If a saved story becomes unavailable, retain its title and offer removal. Never move keyboard focus to the refreshed headline.

**交互取舍**　把时间流中正在看的文章加入稍后阅读，头条更新时保留原标题与时间。

## Acceptance

Return from an older item after the lead story changes. Restore the same feed entry.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#theverge`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Refresh lead** and check for **New lead**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Save 09:18 story**. Look for **Saved · 09:18**.
3. Use **Remove saved story** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-theverge) · [Profile](../../../profiles/media/theverge.md) · [All UX specs](../../README.md#media)
