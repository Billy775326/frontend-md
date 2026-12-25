apps.set('erp', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Place the date label in the source picker, keeping order delivery and receipt posting dates separate. Switch sources with the same date in both fields and ask which date filters the lines. Matching and posting require separate checks.",
      "取数面板区分订单交货日与收货过账日。用同一天切换来源，核对日期含义。匹配与过账另验。"
    ]
  },
  "category": "ERP",
  "project": "ERPNext",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Payables clerk",
    "应付会计"
  ],
  "pattern": [
    "Document picker",
    "单据取数表单"
  ],
  "action": [
    "Choose receipt as the source",
    "切换到采购收货"
  ],
  "delta": [
    "Show the applicable date and exclude returns beside the picker.",
    "在取数时标明日期口径及退货限制。"
  ],
  "rule": 1,
  "title": [
    "Purchase invoice sources",
    "采购发票取数"
  ],
  "repo": "frappe/erpnext",
  "revision": "fc7d31b2946d8ea1de6681c01f6b3935e05abdf3",
  "change": "32171d72e3f02ef71dff71ede4e84b249d35a902",
  "date": "2026-12-05",
  "guide": "https://docs.frappe.io/erpnext/purchase-invoice",
  "files": {
    "erpnext/accounts/doctype/purchase_invoice/purchase_invoice.json": "918199d9912c7eccfacab20ed07a734884a3426e6e484e38a83da19c88c348dc",
    "erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js": "3167e65b6e104a50ac36a2111a6872b7015af87242a8f0e407329539b1ca277c"
  },
  "question": [
    "Which source supplies the invoice lines?",
    "应付会计如何确定取数来源和日期口径？"
  ],
  "layout": [
    "Keep the supplier and company above the item table. Compare order and receipt filters before inspecting a line.",
    "先确定供应商与公司，再在物料表上方选择取数来源。两条路径共用物料列，切换时只强调筛选条件的差异。"
  ],
  "sections": [
    {
      "title": [
        "Invoice header",
        "发票抬头"
      ],
      "path": "erpnext/accounts/doctype/purchase_invoice/purchase_invoice.json",
      "start": 230,
      "end": 650,
      "keys": [
        "supplier",
        "company",
        "posting_date",
        "bill_no",
        "bill_date",
        "items"
      ],
      "fact": [
        "The posting date and supplier bill date are separate fields.",
        "过账日与供应商发票日期是两个字段。"
      ],
      "proposal": [
        "Keep both date labels visible when space is tight.",
        "窄屏也保留两种日期的完整标签，防止录反。"
      ]
    },
    {
      "title": [
        "Purchase order",
        "采购订单"
      ],
      "path": "erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js",
      "start": 169,
      "end": 193,
      "keys": [
        "schedule_date",
        "per_billed",
        "supplier",
        "company"
      ],
      "fact": [
        "The picker filters submitted orders by company and billing progress and excludes closed or held orders.",
        "订单入口按公司和开票进度过滤已提交订单，排除关闭和暂停状态。"
      ],
      "proposal": [
        "Explain the billing filter beside an empty list before suggesting a new invoice.",
        "列表为空时先列出开票进度和状态限制，允许返回调整交货日期。"
      ]
    },
    {
      "title": [
        "Purchase receipt",
        "采购收货"
      ],
      "path": "erpnext/accounts/doctype/purchase_invoice/purchase_invoice.js",
      "start": 195,
      "end": 218,
      "keys": [
        "posting_date",
        "is_return",
        "qty",
        "amount",
        "billed_amt"
      ],
      "fact": [
        "The receipt picker uses posting date and excludes returns and certain terminal states.",
        "收货入口按过账日期查询，排除退货及部分终态单据。"
      ],
      "proposal": [
        "Clear the schedule filter on switching and name the date in the new filter.",
        "切换时清掉订单交货日期条件，明确显示收货过账日，保留公司上下文。"
      ]
    }
  ],
  "verify": [
    "Verify the date key for each picker and identify the return exclusion.",
    "核对两个入口的日期键，并指出收货入口的退货排除条件。"
  ],
  "limit": [
    "The picker alone cannot establish three-way matching or posting authority.",
    "取数条件无法证明系统已完成三单匹配或允许过账。"
  ],
  "trial": [
    "Choose a receipt date, switch back to orders and verify that each date stays with its source. Add the selected lines and undo.",
    "选择收货日期再切回订单，核对两种日期各自保留。加入所选行后撤销。"
  ]
})
