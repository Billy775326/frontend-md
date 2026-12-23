# PM / Redmine · Issue assignment · 问题状态与分派

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pm)

> When can an issue be assigned to the current user?　什么时候可以把问题指派给自己？

[redmine/redmine · 71482a88](https://github.com/redmine/redmine/tree/71482a889ea6c7a120fd13b9c53026e156927c2e) · [File change · 文件变更 2026-12-10](https://github.com/redmine/redmine/commit/a929e35b0958a2ef4d4563d12f648bbaf4f9efb5) · [Project reference · 项目参考](https://github.com/redmine/redmine/tree/71482a889ea6c7a120fd13b9c53026e156927c2e)

## Review path · 核对路径

Status　状态变更 → Priority　优先级 → Assignment　指派给我

### Status　状态变更

The form can show a selector, transition warning or read-only status.　表单按条件展示选择器、状态警告或只读文本。

[_attributes.html.erb · L5–19](https://github.com/redmine/redmine/blob/71482a889ea6c7a120fd13b9c53026e156927c2e/app/views/issues/_attributes.html.erb#L5-L19)　`allowed_statuses` `transition_warning` `status_id`

### Priority　优先级

Priority is required when its selector is rendered.　优先级选择器出现时必填。

[_attributes.html.erb · L21–23](https://github.com/redmine/redmine/blob/71482a889ea6c7a120fd13b9c53026e156927c2e/app/views/issues/_attributes.html.erb#L21-L23)　`safe_attribute` `priority_id` `required`

### Assignment　指派给我

The shortcut checks membership and current assignment.　快捷入口检查当前用户是否可分派及是否已是负责人。

[_attributes.html.erb · L25–32](https://github.com/redmine/redmine/blob/71482a889ea6c7a120fd13b9c53026e156927c2e/app/views/issues/_attributes.html.erb#L25-L32)　`assigned_to_id` `assignable_users` `User.current`

**Verify in source · 源码复核**　Locate both checks for the self-assignment link.　查明指派给我的两个条件。

**Scope · 边界**　No issue or assignment is changed.　未修改问题或分派关系。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
