# QMS / Inspection criteria · 质检判定规则

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

**Role · 岗位**　Inspector · 质检员　　**Design language · 设计语言**　Measurement sheet · 测量记录表

> How can an inspector distinguish a missing reading from a failed measurement? · 质检员怎样区分漏填读数和测量超限？

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

## Layout · 版面

Keep the specification and unit visible above the two readings. Review before recording a decision. · 在两个读数上方展示规格与单位，检查后再记录判定。

**Same action · 同一步操作**　Check missing readings · 检查缺失读数

![Inspection criteria · 质检判定规则 · DESIGN](design-en.png)

**DESIGN.md + UX.md**　Identify blank inputs before evaluating the inclusive limits. · 判定上下界前先定位缺失值。

![Inspection criteria · 质检判定规则 · DESIGN + UX](design-ux-en.png)

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#qms` · Inspection criteria · 质检判定规则

[ERPNext · fc7d31b2](https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3) · [File change · 文件变更 2026-12-15](https://github.com/frappe/erpnext/commit/a0630a896a3804c585bba488d9c027c72cae0b40) · [Reference · 项目参考](https://docs.frappe.io/erpnext/quality-inspection)
