# MES / KTG MES · Production feedback · 生产报工审核

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

> Which controls belong to reporting and which belong to review?　报工员和审核人在什么状态下可以操作？

[scott1978/ktg-mes-ui · b6b128f4](https://github.com/scott1978/ktg-mes-ui/tree/b6b128f4eb11d98f16f10c6302c8818bad51b30d) · [File change · 文件变更 2022-11-05](https://github.com/scott1978/ktg-mes-ui/commit/8f625fd283fcc71d631d97e2fd3751b4d100dbfd) · [Project reference · 项目参考](https://github.com/scott1978/ktg-mes)

## Review path · 核对路径

Report list　报工清单 → Output quantities　合格与不合格 → Review actions　提交与审核

### Report list　报工清单

The row actions for editing and removal are gated by PREPARE.　行内修改、删除入口检查 PREPARE 状态。

[index.vue · L112–163](https://github.com/scott1978/ktg-mes-ui/blob/b6b128f4eb11d98f16f10c6302c8818bad51b30d/src/views/mes/pro/feedback/index.vue#L112-L163)　`PREPARE`

### Output quantities　合格与不合格

The total is read-only. The two quality counts are editable controls.　报工总数为只读，合格和不合格数量分开录入。

[index.vue · L175–249](https://github.com/scott1978/ktg-mes-ui/blob/b6b128f4eb11d98f16f10c6302c8818bad51b30d/src/views/mes/pro/feedback/index.vue#L175-L249)　`workorderCode` `taskCode` `quantityFeedback` `quantityQualified` `quantityUnquanlified`

### Review actions　提交与审核

Save and submit require preparation outside view mode. Review checks approval state and record identity.　准备状态且非查看模式可保存提交，审核动作检查审批中状态和记录标识。

[index.vue · L285–289](https://github.com/scott1978/ktg-mes-ui/blob/b6b128f4eb11d98f16f10c6302c8818bad51b30d/src/views/mes/pro/feedback/index.vue#L285-L289)　`PREPARE` `APPROVING` `recordId`

**Verify in source · 源码复核**　Locate the read-only total and identify the status and ID checks for review.　找出只读合计与审核入口的状态和记录标识条件。

**Scope · 边界**　This historical UI snapshot cannot establish current server permissions or machine output.　此处采用历史前端快照，无法据此判断现行服务端权限或设备产量。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
