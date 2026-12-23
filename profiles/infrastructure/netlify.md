# Netlify · Review a site preview

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md)

**站点预览验收** — 白色预览区固定构建版本，出现新构建也不替换正在验收的页面。

## Visual evidence

Large rounded white stages frame content, with cyan reserved for the strongest action.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L496) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/netlify/DESIGN.md?plain=1#L556)

## Proposed interaction

Show a preview and its build status together. Open the selected preview in a separate tab with its version visible.

## Trade-off

A global latest link can replace the build under review.

## Acceptance case

Finish a newer build while reviewing an older one. The active preview remains pinned.
