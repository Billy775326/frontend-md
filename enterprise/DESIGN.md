# Enterprise example design

[Role index](README.md) · [Styles](styles.css) · [Interaction defaults](../UX.md)

The examples serve employees, operations teams, field workers and administrators. Use the role heading and record identity to establish who is acting on what. Keep version controls outside the business workspace. Each module owns its visual hierarchy, palette and decision. Compare both modes at the same task step with the same records.

## Layout and type

Use the system font, 16 px body text, 14 px metadata, tabular numbers and a 26–40 px fluid heading. Individual modules can override heading and counter typography. The workspace fits 1,140 px. A 700 px media query stacks split views and turns horizontal sequences into lists. Keep wide numeric tables in their own scroll area. The warehouse lane stays within 720 px even on a desktop.

## States

Use a native labeled field for input. Put errors with the relevant field, retain entered values and focus the error target. A primary button commits only the named step. Show a textual result and stable reference on completion. Never treat a visible selection as saved data. Keep pressed state available to assistive technology. Use a visible keyboard outline, with a dark focus color against the yellow warehouse controls.

The shell stays light. The production station is deliberately dark in both modes. Fixed palettes make the two screenshots comparable. No animation, external font or third-party asset is needed. Validate task completion at 320 px and around the layout change. Test scanners, gloves, glare, translated controls and high zoom in the target environment before adoption.

## 设计边界

角色和业务对象始终可辨。自助表单让申请人能改回原值，后台列表对齐可比字段，现场作业优先当前步骤，管理员先预览生效范围。按钮语义、校验和权限边界在两版中保持一致。每个子目录的 DESIGN.md 记录具体布局、配色与模式参考。
