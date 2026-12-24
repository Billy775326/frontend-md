# PM / Issue assignment · 问题状态与分派

[Index · 索引](../README.md#service) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pm)

> When can an issue be assigned to the current user? · 什么时候可以把问题指派给自己？

**Role · 岗位**　Project lead · 项目负责人　　**Design language · 设计语言**　Issue form · 问题表单

**Same action · 同一步操作**　Inspect self-assignment · 查看指派给我

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Issue assignment · 问题状态与分派 · DESIGN.md](design-en.png)](design-en.png) | [![Issue assignment · 问题状态与分派 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Show eligibility beside the owner and retain priority. · 显示可分派条件并保留优先级。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#pm` · Issue assignment · 问题状态与分派

**Try it · 试一试**　Set high priority and toggle eligibility. Check that priority survives while the assignee changes. · 设置高优先级，切换接手资格。负责人变化时优先级应保留。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Redmine · 71482a88](https://github.com/redmine/redmine/tree/71482a889ea6c7a120fd13b9c53026e156927c2e) · [File change · 文件变更 2026-12-10](https://github.com/redmine/redmine/commit/a929e35b0958a2ef4d4563d12f648bbaf4f9efb5) · [Reference · 项目参考](https://github.com/redmine/redmine/tree/71482a889ea6c7a120fd13b9c53026e156927c2e)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Status · 状态变更 · L5–19](https://github.com/redmine/redmine/blob/71482a889ea6c7a120fd13b9c53026e156927c2e/app/views/issues/_attributes.html.erb#L5-L19)　The form can show a selector, transition warning or read-only status. · 表单按条件展示选择器、状态警告或只读文本。
- [Priority · 优先级 · L21–23](https://github.com/redmine/redmine/blob/71482a889ea6c7a120fd13b9c53026e156927c2e/app/views/issues/_attributes.html.erb#L21-L23)　Priority is required when its selector is rendered. · 优先级选择器出现时必填。
- [Assignment · 指派给我 · L25–32](https://github.com/redmine/redmine/blob/71482a889ea6c7a120fd13b9c53026e156927c2e/app/views/issues/_attributes.html.erb#L25-L32)　The shortcut checks membership and current assignment. · 快捷入口检查当前用户是否可分派及是否已是负责人。

No issue or assignment is changed. · 未修改问题或分派关系。
