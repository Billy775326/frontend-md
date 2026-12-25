apps.set('supply', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Pair the quantity lock with its replenishment mode. Preserve the manual number during automatic calculation and revalidate it on return.",
      "补货数量锁定说明归属模式，切回手动后复核原值。"
    ]
  },
  "category": "SCM",
  "project": "Odoo",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Replenishment planner",
    "补货计划员"
  ],
  "pattern": [
    "Editable grid",
    "可编辑表格"
  ],
  "action": [
    "Enable automatic ordering",
    "开启自动补货"
  ],
  "delta": [
    "Explain the quantity lock and preserve manual input.",
    "说明数量锁定原因并保留手动值。"
  ],
  "rule": 3,
  "title": [
    "Replenishment rules",
    "补货规则"
  ],
  "repo": "odoo/odoo",
  "revision": "29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "change": "5d739f24054bdb894239c21bef0c89820d3c6567",
  "date": "2026-08-19",
  "guide": "https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "files": {
    "addons/stock/views/stock_orderpoint_views.xml": "1cfdfe2b97f7ecf26a37cf226fc357c5a0a7c46210dd553e24b8bfae1a257cec"
  },
  "question": [
    "Can a planner change the suggested order quantity?",
    "计划员能否改写建议订购量？"
  ],
  "layout": [
    "Compare on-hand and forecast stock before the minimum and maximum bands.",
    "先比较在手与预测库存，再看补货上下限。"
  ],
  "sections": [
    {
      "title": [
        "Forecast",
        "预测风险"
      ],
      "path": "addons/stock/views/stock_orderpoint_views.xml",
      "start": 36,
      "end": 45,
      "keys": [
        "qty_on_hand",
        "qty_forecast",
        "unwanted_replenish"
      ],
      "fact": [
        "A warning links to forecast information for future receipts.",
        "未来到货造成的过量风险可从警告进入预测报告。"
      ],
      "proposal": [
        "Keep outstanding receipts visible before ordering.",
        "下单前就近展示未到货背景。"
      ]
    },
    {
      "title": [
        "Override",
        "手动覆盖"
      ],
      "path": "addons/stock/views/stock_orderpoint_views.xml",
      "start": 46,
      "end": 54,
      "keys": [
        "product_min_qty",
        "product_max_qty",
        "qty_to_order",
        "trigger"
      ],
      "fact": [
        "Automatic mode makes order quantity read-only.",
        "自动模式下订购量只读。"
      ],
      "proposal": [
        "Explain the active rule beside the locked quantity.",
        "锁定数量时标明当前补货规则。"
      ]
    },
    {
      "title": [
        "Order",
        "订购与暂缓"
      ],
      "path": "addons/stock/views/stock_orderpoint_views.xml",
      "start": 58,
      "end": 63,
      "keys": [
        "action_replenish",
        "action_orderpoint_snooze",
        "manual"
      ],
      "fact": [
        "Ordering depends on quantity and snoozing on manual mode.",
        "订购入口检查数量，暂缓入口检查手动模式。"
      ],
      "proposal": [
        "Make postponement scope explicit before leaving the queue.",
        "暂缓前说明哪些规则将离开待办。"
      ]
    }
  ],
  "verify": [
    "Compare the quantity lock with the snooze condition.",
    "比较数量锁定和暂缓条件。"
  ],
  "limit": [
    "No demand forecast or purchase quantity is provided.",
    "没有提供实际需求预测和采购量。"
  ],
  "trial": [
    "Enter 19 manually. Check the automatic result of 30, then switch back to recover 19.",
    "手动填 19，切到自动核对结果 30，再切回确认手动值仍为 19。"
  ]
})
