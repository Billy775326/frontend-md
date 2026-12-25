apps.set('buy', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Give the purchasing approver a distinct decision after the quotation handoff. A pending order can identify its next owner without implying approval.",
      "询价交接后标明下一处理人，批准独立于转单。"
    ]
  },
  "category": "ERP",
  "project": "Odoo",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Buyer",
    "采购员"
  ],
  "pattern": [
    "Order header",
    "单据状态栏"
  ],
  "action": [
    "Open approval review",
    "查看待批准动作"
  ],
  "delta": [
    "Name the handoff and isolate the approval step.",
    "明确交接对象，单独放置批准动作。"
  ],
  "rule": 4,
  "title": [
    "Request for quotation",
    "询价转采购订单"
  ],
  "repo": "odoo/odoo",
  "revision": "29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "change": "8e2236764da419a98abba018b60707fce7427f84",
  "date": "2026-11-24",
  "guide": "https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "files": {
    "addons/purchase/views/purchase_views.xml": "030e06278ef3299fe7238e979ab77894d68f59a2d7deb93c11329ce9212eeeca"
  },
  "question": [
    "When does the buyer need a separate approval action?",
    "采购员什么时候需要单独的批准动作？"
  ],
  "layout": [
    "Read the order header before comparing fulfillment columns.",
    "先看订单头动作，再比较收货与开票列。"
  ],
  "sections": [
    {
      "title": [
        "Quotation",
        "发送与确认"
      ],
      "path": "addons/purchase/views/purchase_views.xml",
      "start": 115,
      "end": 122,
      "keys": [
        "action_rfq_send",
        "button_confirm",
        "draft",
        "sent"
      ],
      "fact": [
        "Draft and sent states both expose confirmation.",
        "草稿与已发送状态均有确认入口。"
      ],
      "proposal": [
        "Name the document type in the send action.",
        "发送时写明发的是询价单还是采购单。"
      ]
    },
    {
      "title": [
        "Approval",
        "批准入口"
      ],
      "path": "addons/purchase/views/purchase_views.xml",
      "start": 116,
      "end": 119,
      "keys": [
        "button_approve",
        "groups"
      ],
      "fact": [
        "Approval has state and group restrictions.",
        "批准入口受状态和用户组约束。"
      ],
      "proposal": [
        "Explain the approval handoff when confirmation is pending.",
        "进入待批准后提示下一步由谁处理。"
      ]
    },
    {
      "title": [
        "Fulfillment",
        "履约列"
      ],
      "path": "addons/purchase/views/purchase_views.xml",
      "start": 299,
      "end": 311,
      "keys": [
        "qty_received",
        "qty_invoiced",
        "price_unit"
      ],
      "fact": [
        "Billed quantity affects unit price editing.",
        "已开票数量影响单价可编辑性。"
      ],
      "proposal": [
        "Explain the price lock beside billed quantity.",
        "单价锁定时关联提示已开票数量。"
      ]
    }
  ],
  "verify": [
    "Trace confirmation and approval to separate buttons.",
    "指出确认和批准各自的显示条件。"
  ],
  "limit": [
    "View declarations do not specify local approval limits.",
    "视图无法确定企业实际审批额度。"
  ],
  "trial": [
    "Follow PO-708 into approval, check the handoff and approve. Undo to return to the decision.",
    "进入 PO-708 的待批准阶段，核对交接后批准。撤销后回到原决策点。"
  ]
})
