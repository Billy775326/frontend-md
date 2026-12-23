# UX.md

[English](../README.md) · [中文规范](UX.zh-CN.md) · [英文规范](../UX.md)

先确定用户要完成的任务，再结合项目的 DESIGN.md 选择交互方式。把选择依据写进业务流程，用浏览器验证结果。

## 同一批数据，两种任务

| 跨行比较最近批次 | 连续审阅监测计划 |
| --- | --- |
| [![按列对齐的监测表格](table.png)](../profiles/ibm.md) | [![列表和常驻详情面板](split.png)](../profiles/linear.md) |
| [IBM 风格表格](../profiles/ibm.md)让完成数对齐，点任务名查看详情。 | [Linear 风格队列](../profiles/linear.md)保留详情区，切换选中项即可继续审阅。 |

任务名已经能打开结果，重复的“进入任务”会挤占比较空间。示例把重命名和移至回收站放在详情里。若用户的主要任务变成连续修改多条记录，应验证行内编辑是否更顺手。增删查改放在规范附录，最后检查遗漏。

## 如何接入

1. 先阅读项目的 DESIGN.md、共享组件和相邻流程。把[中文版规范](UX.zh-CN.md)复制为项目根目录的 UX.md，或将适用规则合入现有规范。保留项目已有决策。
2. 根据[流程模板](../templates/ui.md)记录用户要做的判断、设计依据、操作对象、入口位置和放弃另一种布局的原因。可参考[完整示例](ui.md)。
3. 把[协作规则](../templates/AGENTS.md)合入已有 AGENTS.md，在真实浏览器验证主要路径和异常恢复。

可直接给编程助手的任务示例

> 阅读 DESIGN.md、UX.md 和 docs/ui.md。走一遍运营人员找到异常批次、检查结果并返回原筛选列表的路径。解释哪些操作要保留在列表上及原因。复用现有组件实现，并验证键盘操作和窄屏布局。

## 体验和验证

下载仓库，用浏览器打开 [examples/queue/index.html](../examples/queue/index.html)。无需构建或启动服务。可切换中英文和布局，搜索“移动端”，查看任务、模拟保存失败、移至回收站并恢复。刷新后重置全部示例数据。

贡献者使用 Node.js 22 或更高版本和 npm，在仓库根目录执行以下命令。浏览器测试需要 Playwright Chromium 及其系统依赖。

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

仅检查本地链接和双语规则结构可执行 `npm run check`。完整测试还会运行[浏览器场景](../tests/queue.mjs)。示例使用模拟数据，服务端保护与真实用户体验需另行验证。

[视觉规范](../DESIGN.md) · [架构边界](spec.md) · [贡献指南](../AGENTS.md) · [更新记录](../CHANGELOG.md)

## 致谢与许可

感谢 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 提供设计参考。两套方案分别链接了原始视觉分析文档。交互提案和示例流程由本项目独立设计，与相关品牌无隶属关系。

[MIT 许可证](../LICENSE) © 2026 Billy775326。
