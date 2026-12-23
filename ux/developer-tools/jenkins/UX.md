# Jenkins · Diagnose a build log

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md?plain=1#L425) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/jenkins/DESIGN.md?plain=1#L487)

**构建日志诊断**　目录按阶段跳转错误行，日志继续追加时保留原阅读位置。

## Design fit

Document-like white pages pair a dark header with a contents list and code listings.

Use stage anchors in the contents list. Jump to the first error with neighboring lines and a stable line link.

**Trade-off** — A modal per log section makes adjacent context hard to compare.

## Keep log anchors stable

Bookmark the failed line independently of the latest output. Preserve line numbers when switching between the error and the tail.

Use stable line numbers, even when appending output. If a line has aged out, identify the retained range and provide a return to the tail. Allow horizontal scrolling only inside code.

**交互取舍**　把失败行固定为书签，切回实时日志后仍保留原行号和错误上下文。

## Acceptance

Append output while reading an error. Its line anchor and scroll position stay fixed.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#jenkins`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Jump to error** and check for **Line 082**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Pin failure**. Look for **082 · missing sample.csv**.
3. Use **Remove bookmark** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-jenkins) · [Profile](../../../profiles/developer-tools/jenkins.md) · [All UX specs](../../README.md#developer-tools)
