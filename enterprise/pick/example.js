apps.set('pick', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Give reserved and moved units different labels at the transfer decision. Recount availability if another picker consumes stock before confirmation.",
      "调拨区分已预留与已移动，并发占用后先复核可用量。"
    ]
  },
  "category": "WMS",
  "project": "Odoo",
  "area": [
    "Field",
    "现场作业"
  ],
  "role": [
    "Warehouse clerk",
    "仓管员"
  ],
  "pattern": [
    "Order header",
    "单据状态栏"
  ],
  "action": [
    "Inspect reservation",
    "查看预留步骤"
  ],
  "delta": [
    "Distinguish reserving stock from validating a move.",
    "区分预留库存与确认移动。"
  ],
  "rule": 3,
  "title": [
    "Transfer validation",
    "调拨预留与确认"
  ],
  "repo": "odoo/odoo",
  "revision": "29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "change": "14313fc90a302259ea85e0bec5fb0a70eedf306d",
  "date": "2026-09-16",
  "guide": "https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "files": {
    "addons/stock/views/stock_picking_views.xml": "6760ae2d0f572d32d44f51ec453bfa296993f8514bc59ef7fd7743478b0958b3"
  },
  "question": [
    "When does validation take priority over reservation?",
    "何时应突出确认调拨而非预留？"
  ],
  "layout": [
    "Pair the transfer direction with a reservation control before validation.",
    "在调拨方向下方选择是否预留，再确认移动。"
  ],
  "sections": [
    {
      "title": [
        "Transfer",
        "调拨方向"
      ],
      "path": "addons/stock/views/stock_picking_views.xml",
      "start": 72,
      "end": 92,
      "keys": [
        "location_id",
        "location_dest_id",
        "date_deadline"
      ],
      "fact": [
        "The list separates source, destination and deadline.",
        "清单区分来源、目的库位与截止日期。"
      ],
      "proposal": [
        "Preserve both endpoints while scrolling.",
        "横向浏览时同时保留调拨起点与终点。"
      ]
    },
    {
      "title": [
        "Reserve",
        "预留与确认"
      ],
      "path": "addons/stock/views/stock_picking_views.xml",
      "start": 176,
      "end": 181,
      "keys": [
        "action_assign",
        "show_check_availability",
        "button_validate",
        "validate_button_style"
      ],
      "fact": [
        "Reservation and validation have independent visibility checks.",
        "预留有单独的可见条件，确认有主次两种样式。"
      ],
      "proposal": [
        "Explain why stock can be reserved before validating a movement.",
        "在预留旁说明与实际确认移动的区别。"
      ]
    },
    {
      "title": [
        "Signature",
        "签收入口"
      ],
      "path": "addons/stock/views/stock_picking_views.xml",
      "start": 182,
      "end": 185,
      "keys": [
        "picking_type_code",
        "outgoing",
        "done",
        "is_signed"
      ],
      "fact": [
        "Signature depends on an existing completed outgoing transfer and signature state.",
        "签名入口检查已存在的出库单、完成状态和签名状态。"
      ],
      "proposal": [
        "Show signature status without repeating the signing action.",
        "已签收时保留状态，避免重复签名入口。"
      ]
    }
  ],
  "verify": [
    "Locate the style flag and signature guard.",
    "核对确认样式与签名显示条件。"
  ],
  "limit": [
    "No transfer, signature or stock reservation is performed.",
    "没有执行调拨、签名或库存预留。"
  ],
  "trial": [
    "Reserve 12 units. Verify that no stock moves until validation, then undo the transfer.",
    "预留 12 件。确认调拨前移动量应为零，确认后撤销。"
  ]
})
