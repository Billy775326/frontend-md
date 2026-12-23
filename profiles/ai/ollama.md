# Ollama · Verify a local installation

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md)

**本地安装验证** — 极简安装页将平台选择、复制命令和验证输出连在一起，区分已复制与已安装。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L117) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L166)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ollama · DESIGN.md](../../docs/gallery/ollama-design.png)](../../docs/gallery/ollama-design.png) | [![Ollama · DESIGN.md + UX.md](../../docs/gallery/ollama-design-ux.png)](../../docs/gallery/ollama-design-ux.png) |

Change the text size and keep the passage in view while checking references. 切换阅读字号，在正文旁查阅资料，保留阅读位置。

**Try · 试一试**　`Linux` → `Linux package`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-ollama)

<!-- gallery:end -->

## Visual evidence

A sparse white page centers a black pill and terminal snippet with almost no decoration.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L333) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ollama/DESIGN.md?plain=1#L386)

## Proposed interaction

Place a platform selector above a copyable command and expected output. Keep installation and verification as distinct steps.

## Trade-off

A download-only hero leaves developers guessing whether the runtime works.

## Acceptance case

Change platform after copying. The visible command and clipboard action agree, and verification remains separately labeled.
