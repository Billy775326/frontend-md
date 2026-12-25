# Ancestry and paths · 层级与路径

[All patterns · 交互模式](../README.md) · [Databricks · Trace a dataset upstream](../../ux/infrastructure/databricks/UX.md) · [Focus · 焦点](../accessibility/focus.md)

## When it fits

Use a breadcrumb for a real ancestor chain. For several parents or a cross-link, distinguish the canonical path from a return to the previous result. Use stable IDs for repeated names.

## Behavior

Label the navigation landmark, identify the current node and give ancestor links full names. Keep disclosure separate from selection. Compact the middle first and expose hidden ancestors on demand.

## Test the boundary

Traverse two same-named nodes, collapse the parent and return by keyboard. Verify the correct revision, selected state and authorized ancestry.

## 适用条件与验收

面包屑表达真实层级，多父级另保留来路。折叠与选择分开，窄屏先压缩中间层。走过同名节点再返回，核对版本、选择和权限。
