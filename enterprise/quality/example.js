apps.set('quality', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Separate corrective and preventive inputs from the linked review status. Saving a preventive plan leaves closure to the review process.",
      "纠正与预防分别录入，保存计划不代替评审关闭。"
    ]
  },
  "category": "QMS",
  "project": "ERPNext",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Quality engineer",
    "质量工程师"
  ],
  "pattern": [
    "Revision form",
    "修订表单"
  ],
  "action": [
    "Select prevention",
    "选择预防措施"
  ],
  "delta": [
    "Separate the action type from the read-only status.",
    "分开措施类型与只读状态。"
  ],
  "rule": 3,
  "title": [
    "Quality action",
    "纠正与预防措施"
  ],
  "repo": "frappe/erpnext",
  "revision": "fc7d31b2946d8ea1de6681c01f6b3935e05abdf3",
  "change": "09d5b6e50682b04c96ea98f1a2d2795b4b67d7e9",
  "date": "2026-10-05",
  "guide": "https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3",
  "files": {
    "erpnext/quality_management/doctype/quality_action/quality_action.json": "4c7ee07c833b146ae6fe8ae083f808a455d1634e77f530cfdf163ec3fb796168"
  },
  "question": [
    "Does saving prevention measures close the review?",
    "保存预防措施是否会关闭评审？"
  ],
  "layout": [
    "Keep the review reference and current status above the choice of action and the editable plan.",
    "评审编号和当前状态位于措施类型与可编辑计划上方。"
  ],
  "sections": [
    {
      "title": [
        "Context",
        "目标与程序"
      ],
      "path": "erpnext/quality_management/doctype/quality_action/quality_action.json",
      "start": 25,
      "end": 47,
      "keys": [
        "goal",
        "date",
        "procedure"
      ],
      "fact": [
        "The action references a goal and procedure.",
        "措施包含质量目标与程序引用。"
      ],
      "proposal": [
        "Show the linked procedure beside the goal.",
        "将关联程序放在目标旁便于核对。"
      ]
    },
    {
      "title": [
        "Action",
        "措施类型"
      ],
      "path": "erpnext/quality_management/doctype/quality_action/quality_action.json",
      "start": 49,
      "end": 66,
      "keys": [
        "status",
        "read_only",
        "corrective_preventive"
      ],
      "fact": [
        "Status is read-only and the action type is required.",
        "状态只读，纠正或预防类型必填。"
      ],
      "proposal": [
        "Distinguish the required choice from computed status.",
        "把必选类型与只读状态分组。"
      ]
    },
    {
      "title": [
        "Resolution",
        "处理与评审"
      ],
      "path": "erpnext/quality_management/doctype/quality_action/quality_action.json",
      "start": 77,
      "end": 94,
      "keys": [
        "resolutions",
        "review",
        "feedback"
      ],
      "fact": [
        "Resolution rows, review and feedback have separate fields.",
        "解决记录表与评审、反馈分别关联。"
      ],
      "proposal": [
        "Link each reference without losing unsaved edits.",
        "打开评审时保留未保存的解决记录。"
      ]
    }
  ],
  "verify": [
    "Identify the required type and read-only status.",
    "找出必填类型和只读状态的定义。"
  ],
  "limit": [
    "The schema alone does not explain closure automation.",
    "字段定义无法解释自动关闭规则。"
  ],
  "trial": [
    "Write a prevention plan and save it. Verify that the linked review stays open.",
    "填写预防计划并保存，确认关联评审仍在处理中。"
  ]
})
