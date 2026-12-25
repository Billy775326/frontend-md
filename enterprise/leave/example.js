apps.set('leave', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Keep the current approval stage on the leave card when opening an attachment. Recheck reviewer eligibility if the stage advances while reading.",
      "展开附件保留审批阶段，期间流程推进须重核资格。"
    ]
  },
  "category": "HRM",
  "project": "Odoo",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Supervisor",
    "主管"
  ],
  "pattern": [
    "Review card",
    "审批卡片"
  ],
  "action": [
    "Switch to validation",
    "切换到核准阶段"
  ],
  "delta": [
    "Pair the review stage with its permitted decision.",
    "把审核阶段与可用决策放在一起。"
  ],
  "rule": 3,
  "title": [
    "Time off review",
    "休假审批卡片"
  ],
  "repo": "odoo/odoo",
  "revision": "29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "change": "ee41652d91732b5b7a7a9cfd4c9a80e3b45c92bb",
  "date": "2026-11-24",
  "guide": "https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "files": {
    "addons/hr_holidays/views/hr_leave_views.xml": "088e5c9c93ee4674d0372a87b654b30d67511747d9ac2eb3f7cc55ec167ac267"
  },
  "question": [
    "Which action does the reviewer see at each approval stage?",
    "不同审批阶段会显示哪个审批动作？"
  ],
  "layout": [
    "Keep duration, attachments and approval stage together in the card.",
    "在审批卡片内聚合时段、附件和审批阶段。"
  ],
  "sections": [
    {
      "title": [
        "Duration",
        "时段"
      ],
      "path": "addons/hr_holidays/views/hr_leave_views.xml",
      "start": 159,
      "end": 176,
      "keys": [
        "same_day",
        "leave_unit",
        "same_period"
      ],
      "fact": [
        "The card checks day, unit and period before formatting time.",
        "卡片按日期、单位和时段组织时间。"
      ],
      "proposal": [
        "Keep morning and afternoon explicit on short requests.",
        "短假保留上下午标识。"
      ]
    },
    {
      "title": [
        "Evidence",
        "附件"
      ],
      "path": "addons/hr_holidays/views/hr_leave_views.xml",
      "start": 214,
      "end": 223,
      "keys": [
        "supported_attachment_ids_count"
      ],
      "fact": [
        "The attachment control includes a count.",
        "附件入口包含数量。"
      ],
      "proposal": [
        "Return to the same card after preview.",
        "预览后回到原卡片，保留审核位置。"
      ]
    },
    {
      "title": [
        "Review",
        "审批阶段"
      ],
      "path": "addons/hr_holidays/views/hr_leave_views.xml",
      "start": 224,
      "end": 238,
      "keys": [
        "can_approve",
        "can_validate",
        "can_refuse",
        "action_approve"
      ],
      "fact": [
        "Approve and Validate share a handler with different visibility conditions.",
        "批准与核准共用处理函数，显示条件不同。"
      ],
      "proposal": [
        "State the current review stage beside the action.",
        "在动作旁写清当前是批准还是核准。"
      ]
    }
  ],
  "verify": [
    "Identify when Validate replaces Approve.",
    "指出核准替代批准的显示条件。"
  ],
  "limit": [
    "Actual reviewer rights require the deployed HR policy.",
    "实际审核资格由部署环境决定。"
  ],
  "trial": [
    "Compare validation with refusal on AL-807. Open the attachment and check that the selected decision survives.",
    "对照 AL-807 的核准和拒绝。展开附件后应保留选择。"
  ]
})
