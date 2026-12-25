apps.set('crm', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Preview the surviving opportunity and owning team together. Changing the assignee requires a fresh membership check before merging.",
      "合并前核对保留商机与团队，更换负责人后重新检查归属。"
    ]
  },
  "category": "CRM",
  "project": "Odoo",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Sales manager",
    "销售主管"
  ],
  "pattern": [
    "Merge wizard",
    "合并向导"
  ],
  "action": [
    "Review reassignment",
    "复核归属"
  ],
  "delta": [
    "Check team membership before accepting an owner change.",
    "改负责人时优先检查团队归属。"
  ],
  "rule": 4,
  "title": [
    "Merge opportunities",
    "商机合并向导"
  ],
  "repo": "odoo/odoo",
  "revision": "29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "change": "22d286b70edb6ecfe4814a2a3a8231998552d6d8",
  "date": "2026-02-13",
  "guide": "https://github.com/odoo/odoo/tree/HEAD/addons/crm",
  "files": {
    "addons/crm/wizard/crm_merge_opportunities_views.xml": "e8eaf53dc4d862fae8361e6914f724cbff80668721c79b681e34b7fc0211b97f",
    "addons/crm/wizard/crm_merge_opportunities.py": "1c446b44c2bb8ad8768326f896654137c3493836c9f43e5c4a08fdd2fc3060ab"
  },
  "question": [
    "Who owns the result when several salespeople are involved?",
    "合并不同销售人员的商机时，归属如何决定？"
  ],
  "layout": [
    "Compare contacts in the candidate table. Choose the new owner and team below it.",
    "先在候选表核对联系人，再在下方并排选择新负责人和团队。"
  ],
  "sections": [
    {
      "title": [
        "Merge dialog",
        "候选对照"
      ],
      "path": "addons/crm/wizard/crm_merge_opportunities_views.xml",
      "start": 8,
      "end": 37,
      "keys": [
        "user_id",
        "team_id",
        "opportunity_ids",
        "contact_name",
        "email_from",
        "stage_id"
      ],
      "fact": [
        "The wizard presents ownership and contact columns in one dialog.",
        "向导在同一窗口展示归属和联系人列。"
      ],
      "proposal": [
        "Keep ownership visible while scrolling long candidate lists.",
        "滚动候选时保留归属栏，防止把某行负责人当成合并结果。"
      ]
    },
    {
      "title": [
        "Eligibility",
        "可选范围"
      ],
      "path": "addons/crm/wizard/crm_merge_opportunities.py",
      "start": 20,
      "end": 33,
      "keys": [
        "active_ids",
        "won_status",
        "opportunity_ids"
      ],
      "fact": [
        "Default selection filters out won opportunities.",
        "默认选择排除已赢单商机。"
      ],
      "proposal": [
        "Explain exclusions before asking the reviewer to confirm.",
        "确认前说明排除原因，允许返回核对原选集。"
      ]
    },
    {
      "title": [
        "Assignment",
        "合并后归属"
      ],
      "path": "addons/crm/wizard/crm_merge_opportunities.py",
      "start": 46,
      "end": 62,
      "keys": [
        "user_in_team",
        "team_id",
        "user_id"
      ],
      "fact": [
        "A single shared salesperson can carry over. Changing the owner can recompute the team.",
        "唯一的共同负责人可自动带入，修改负责人时可能重新选择团队。"
      ],
      "proposal": [
        "Flag a recomputed team and ask for review before merging.",
        "突出联动改变的团队，提交前允许复核。"
      ]
    }
  ],
  "verify": [
    "Find the won filter and the rule for multiple owners.",
    "找出赢单过滤与多负责人时的归属规则。"
  ],
  "limit": [
    "No customer data or merge operation is included.",
    "未读取客户记录或执行合并。"
  ],
  "trial": [
    "Switch the owner to Noah. Match the team to West before merging, then undo the merge.",
    "改给 Noah 后，将团队切到 West 再合并，随后撤销。"
  ]
})
