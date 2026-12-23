# GitLab · Locate a failed pipeline stage

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md)

**流水线失败定位** — 方形阶段块串联依赖，失败项旁预览重试范围，避免误跑整个流水线。

## Visual evidence

Square graphite sections and mono labels give stage names and identifiers distinct weight.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md?plain=1#L563) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gitlab/DESIGN.md?plain=1#L622)

## Proposed interaction

Connect stages in order. Open the first failed job beside its dependencies and identify the retry scope.

## Trade-off

A single pipeline retry obscures which successful stages would repeat.

## Acceptance case

Select a failed job with two dependents. Preview exactly which jobs a retry includes.
