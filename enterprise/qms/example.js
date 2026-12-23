apps.set('qms', {
  "category": "QMS",
  "project": "ERPNext",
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
    "Which inspection decisions are manual and which are calculated?",
    "哪些检验结果由人工指定，哪些自动判定？"
  ],
  "layout": [
    "Separate the inspection reference, specification readings and document decision.",
    "分层显示检验来源、每项读数和整单判定，区分人工覆盖的范围。"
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
  ]
})
