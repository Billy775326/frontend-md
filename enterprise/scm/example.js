apps.set('scm', {
  "category": "SCM",
  "project": "frePPLe",
  "title": [
    "Purchase order status",
    "采购计划与入库"
  ],
  "repo": "frePPLe/frepple",
  "revision": "23f2924b4978361597c660ad411ae989cbf38b52",
  "change": "884aea0c58e3d296289a950e9ecfc655d98c6c44",
  "date": "2026-10-21",
  "guide": "https://frepple.com/docs/current/model-reference/purchase-orders.html",
  "files": {
    "freppledb/input/views/purchasing.py": "0f112bbf4edaf76469a9f837959d29adf7845ffd3755eea8fc14bf20185cae7e",
    "doc/model-reference/purchase-orders.rst": "48a6ce893c63965ad3ca68500b8945a0748e4d3e885be9b843dcf0a2a5594f1a"
  },
  "question": [
    "When does completion imply a stock increase?",
    "采购执行完成时，库存是否已经增加？"
  ],
  "layout": [
    "Follow the grid from order reference to dates. Read status against the model definition.",
    "沿采购订单表从引用号读到发出与接收日期，再按数据模型解释状态。"
  ],
  "sections": [
    {
      "title": [
        "Order identity",
        "订单定位"
      ],
      "path": "freppledb/input/views/purchasing.py",
      "start": 795,
      "end": 836,
      "keys": [
        "reference",
        "computed_color",
        "item",
        "location",
        "supplier"
      ],
      "fact": [
        "Stock urgency and supplier are separate columns.",
        "库存紧急度与供应商分别成列。"
      ],
      "proposal": [
        "Keep reference visible horizontally and add text for urgency.",
        "横向滚动时固定引用号，紧急度补文字。"
      ]
    },
    {
      "title": [
        "Ordering and receipt",
        "发出与接收"
      ],
      "path": "freppledb/input/views/purchasing.py",
      "start": 837,
      "end": 858,
      "keys": [
        "startdate",
        "enddate",
        "quantity",
        "status"
      ],
      "fact": [
        "Ordering and receipt dates have different column labels.",
        "计划发出与接收是两列日期。"
      ],
      "proposal": [
        "Show both labels when comparing delivery windows.",
        "比较交货窗口时保留两种日期标签，避免只写开始和结束。"
      ]
    },
    {
      "title": [
        "Stock effect",
        "库存影响"
      ],
      "path": "doc/model-reference/purchase-orders.rst",
      "start": 29,
      "end": 44,
      "keys": [
        "proposed",
        "approved",
        "confirmed",
        "completed",
        "closed"
      ],
      "fact": [
        "Completed means executed before the stock increase. Closed includes delivery and stock increase.",
        "completed 表示已执行且尚未增加库存，closed 表示已交付且库存已增加。"
      ],
      "proposal": [
        "Explain the stock consequence beside the status instead of relying on color.",
        "状态旁直写库存影响，避免只凭颜色推断已入库。"
      ]
    }
  ],
  "verify": [
    "Find the distinction between completed and closed in the model.",
    "从模型定义解释 completed 与 closed 对库存的不同含义。"
  ],
  "limit": [
    "The model describes semantics. No supplier lead times are available.",
    "模型描述状态语义，此处没有供应商实际交期。"
  ]
})
