# HP · Find support for a device

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hp/DESIGN.md?plain=1#L479)

**设备支持查询**　蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。

## Design fit

White backgrounds and one electric blue signal give a device lookup clear priority.

Accept a model name or identifier, then show the matched product and operating system above relevant resources.

**Trade-off** — A single generic download list mixes incompatible revisions.

## Require an exact match

Tie the package check to model and OS together. Update the package identifier when the model changes so old downloads cannot carry over.

Clear stale download targets as soon as model or OS changes. If no package matches, retain the selection and offer compatible alternatives. Name the model in the download control.

**交互取舍**　型号与系统共同决定驱动包，换机后复核包名，防止沿用旧下载。

## Acceptance

Change the matched model and verify stale downloads clear before new ones appear.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#hp`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Studio 14** and check for **Driver 14B**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Verify package**. Look for **13 → 13A**.
3. Use **Close package check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-hp) · [Profile](../../../profiles/media/hp.md) · [All UX specs](../../README.md#media)
