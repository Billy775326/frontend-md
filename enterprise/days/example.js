apps.set('days', {
  "control": {
    "path": "tables/queue",
    "title": [
      "Queue decisions",
      "队列处理"
    ],
    "decision": [
      "Put common actions beside the selected count. Narrowing a mixed batch to pending requests must reveal who leaves the selection before approval.",
      "批量工具栏只放共同动作，缩小范围时先说明被排除人员。"
    ]
  },
  "category": "HRM",
  "project": "OrangeHRM",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Supervisor",
    "主管"
  ],
  "pattern": [
    "Selectable rows",
    "批量选择表"
  ],
  "action": [
    "Select Ivy alongside Noah",
    "保留 Noah 并勾选 Ivy"
  ],
  "delta": [
    "Show only common decisions and explain the missing ones.",
    "只保留共同动作并解释缺失项。"
  ],
  "rule": 4,
  "title": [
    "Bulk leave review",
    "批量休假审批"
  ],
  "repo": "orangehrm/orangehrm",
  "revision": "230e9cfbe33c45a81e0186d5077709171cea2c7e",
  "change": "5e6c96d4ab2b8e6b33518bc34b2fa31366a0727d",
  "date": "2024-07-01",
  "guide": "https://help.orangehrm.com/hc/en-us/articles/360036161154-How-to-Assign-Approve-Cancel-Leave-Requests",
  "files": {
    "src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue": "812565b0cd70e4680c0fe32d5b2341ff0ac6f6355b993b3c8c5b9dc9987bc1b2"
  },
  "question": [
    "Which actions apply to every selected request?",
    "怎样确认所选申请都能执行同一动作？"
  ],
  "layout": [
    "Display the selection count above the requests. Put actions for the selection below the rows.",
    "在申请表上方显示勾选数量，表格下方提供所选申请的处理动作。"
  ],
  "sections": [
    {
      "title": [
        "Selection",
        "选集"
      ],
      "path": "src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue",
      "start": 29,
      "end": 48,
      "keys": [
        "checkedItems",
        "leaveBulkActions",
        "oxd-card-table"
      ],
      "fact": [
        "The card table shares its selection with the header.",
        "卡片表与表头共享选集。"
      ],
      "proposal": [
        "Keep the selected scope visible.",
        "持续显示选择范围。"
      ]
    },
    {
      "title": [
        "Common actions",
        "共同动作"
      ],
      "path": "src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue",
      "start": 312,
      "end": 336,
      "keys": [
        "allActions",
        "APPROVE",
        "REJECT",
        "CANCEL"
      ],
      "fact": [
        "Each action checks every selected row.",
        "每个动作都检查所有选中行。"
      ],
      "proposal": [
        "Show which conditions prevent approval.",
        "说明哪些条件阻止批量批准。"
      ]
    },
    {
      "title": [
        "Confirmation",
        "确认"
      ],
      "path": "src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue",
      "start": 509,
      "end": 550,
      "keys": [
        "showDialog",
        "processLeaveRequestBulkAction",
        "resetDataTable"
      ],
      "fact": [
        "Confirmation precedes processing and refresh.",
        "确认后处理并刷新列表。"
      ],
      "proposal": [
        "Allow cancellation without losing the selection.",
        "取消确认时保留选择。"
      ]
    }
  ],
  "verify": [
    "Compare the action intersection with the confirmation guard.",
    "核对共同动作与确认条件。"
  ],
  "limit": [
    "Approval rights depend on the deployed policy.",
    "审批权限由实际部署决定。"
  ],
  "trial": [
    "With Noah and Ivy selected, only cancellation is shared. Keep pending requests, approve and undo.",
    "同时选择 Noah 和 Ivy 时只有取消是共同动作。仅保留待审批后批准，再撤销。"
  ]
})
