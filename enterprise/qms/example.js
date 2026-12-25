apps.set('qms', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Locate the missing sample before applying limits. Keep the exact boundary visible with its unit when recording an inclusive result.",
      "先定位漏填样本，判定边界时同时显示单位和是否含端点。"
    ]
  },
  "category": "QMS",
  "project": "ERPNext",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Inspector",
    "质检员"
  ],
  "pattern": [
    "Measurement sheet",
    "测量记录表"
  ],
  "action": [
    "Check missing readings",
    "检查缺失读数"
  ],
  "delta": [
    "Identify blank inputs before evaluating the inclusive limits.",
    "判定上下界前先定位缺失值。"
  ],
  "rule": 5,
  "title": [
    "Inspection criteria",
    "质检判定规则"
  ],
  "repo": "frappe/erpnext",
  "revision": "fc7d31b2946d8ea1de6681c01f6b3935e05abdf3",
  "change": "a0630a896a3804c585bba488d9c027c72cae0b40",
  "date": "2026-12-15",
  "guide": "https://docs.frappe.io/erpnext/quality-inspection",
  "files": {
    "erpnext/stock/doctype/quality_inspection/quality_inspection.json": "0d2596cc6e29526dd6c02ec27b2c13663835b5c70c047058956a2d753ffa4007",
    "erpnext/stock/doctype/quality_inspection/quality_inspection.py": "13ba804f8c698f984f41edfc0ed9bd8a188bea61218df4d13a6c19ddcbee6119"
  },
  "question": [
    "How can an inspector distinguish a missing reading from a failed measurement?",
    "质检员怎样区分漏填读数和测量超限？"
  ],
  "layout": [
    "Keep the specification and unit visible above the two readings. Review before recording a decision.",
    "在两个读数上方展示规格与单位，检查后再记录判定。"
  ],
  "sections": [
    {
      "title": [
        "Inspection",
        "检验来源"
      ],
      "path": "erpnext/stock/doctype/quality_inspection/quality_inspection.json",
      "start": 69,
      "end": 140,
      "keys": [
        "inspection_type",
        "reference_type",
        "reference_name",
        "item_code",
        "sample_size"
      ],
      "fact": [
        "Inspection type, reference and sample size belong to the inspection.",
        "检验类型、来源单据与抽样量属于检验单。"
      ],
      "proposal": [
        "Keep the source beside the item before entering readings.",
        "开始录入时同时展示来源单据与物料，减少跨单误录。"
      ]
    },
    {
      "title": [
        "Decision scope",
        "判定层级"
      ],
      "path": "erpnext/stock/doctype/quality_inspection/quality_inspection.py",
      "start": 387,
      "end": 404,
      "keys": [
        "manual_inspection",
        "formula_based_criteria",
        "readings",
        "Rejected"
      ],
      "fact": [
        "Manual checks apply separately to rows and the document. A rejected row affects automatic document status.",
        "行和整单分别检查人工判定开关，拒绝行影响整单自动判定。"
      ],
      "proposal": [
        "Label the scope of each override and link the summary to the rejected rows.",
        "分别标出行级和整单人工覆盖，汇总可定位到拒绝行。"
      ]
    },
    {
      "title": [
        "Numeric limits",
        "数值边界"
      ],
      "path": "erpnext/stock/doctype/quality_inspection/quality_inspection.py",
      "start": 447,
      "end": 473,
      "keys": [
        "has_reading",
        "min_value",
        "max_value",
        "parse_float"
      ],
      "fact": [
        "The range check requires a nonblank reading and uses inclusive limits.",
        "区间判断至少需要一个非空读数，包含上下界。"
      ],
      "proposal": [
        "Distinguish missing readings from values outside the interval.",
        "分别提示缺读数与超出范围，保留原输入。"
      ]
    }
  ],
  "verify": [
    "Locate both manual switches and explain the all-blank case.",
    "定位两层人工判断与全空读数的判定分支。"
  ],
  "limit": [
    "No thresholds, lots or disposition outcomes are supplied.",
    "未提供质检阈值、批次或处置结论。"
  ],
  "trial": [
    "Leave B blank, then enter 10.2. Record and undo. Try 10.3 to compare the out-of-range result.",
    "先留空 B，再填 10.2，记录并撤销。试填 10.3 比较超限结果。"
  ]
})
