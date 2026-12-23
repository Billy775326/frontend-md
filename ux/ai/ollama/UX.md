# Ollama · Verify a local installation

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L333) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L386)

**本地安装验证**　极简安装页将平台选择、复制命令和验证输出连在一起，区分已复制与已安装。

## Design fit

A sparse white page centers a black pill and terminal snippet with almost no decoration.

Place a platform selector above a copyable command and expected output. Keep installation and verification as distinct steps.

**Trade-off** — A download-only hero leaves developers guessing whether the runtime works.

## Verify the chosen package

Separate the package action from checking the installed version. Compare the returned string with the expected version before showing a match.

Use separate controls for copying and checking. Clear previous verification on platform change. Show a mismatched version with both values and keep the command selectable if clipboard access fails. Allow local scrolling in long commands.

**交互取舍**　安装与验版本分开，比较示例返回值后才显示匹配，切换系统要重新检查。

## Acceptance

Change platform after copying. The visible command and clipboard action agree, and verification remains separately labeled.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#ollama`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Linux** and check for **Linux package**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check sample output**. Look for **Version matches**.
3. Use **Clear check** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-ollama) · [Profile](../../../profiles/ai/ollama.md) · [All UX specs](../../README.md#ai)
