# Replicate · Reproduce an inference result

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L404) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/replicate/DESIGN.md?plain=1#L459)

**推理结果复现**　代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。

## Design fit

Warm paper, monospaced code wells and square example images make parameters and outputs easy to pair.

Bind each preview to a frozen input snapshot. Offer a copyable invocation for that snapshot and mark subsequent edits as pending.

**Trade-off** — A live code block bound only to current controls can misrepresent an earlier result.

## Reproduce the saved output

Keep the saved run immutable. Compare pending parameters against the snapshot and flag exactly what a new run would change.

Bind each image to the model revision and parameters used to generate it. Never rewrite the saved seed during editing. On failed execution keep both the draft and the last successful result. Stack the snapshot immediately under the image on mobile.

**交互取舍**　把已生成图片的参数锁定为快照，调整种子后可逐项比较，恢复后差异归零。

## Acceptance

Change the seed after generation. Copying the previous run still yields its original seed and version.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#replicate`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Change seed to 92** and check for **Unsaved seed 92**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Diff parameters**. Look for **No changes**.
3. Use **Close diff** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-replicate) · [Profile](../../../profiles/ai/replicate.md) · [All UX specs](../../README.md#ai)
