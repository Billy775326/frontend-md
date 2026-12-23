apps.set('quality', {
  "category": "QMS",
  "project": "ERPNext",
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
    "Where is a corrective action linked to its review?",
    "纠正措施怎样关联评审？"
  ],
  "layout": [
    "Connect the quality goal to action type, resolutions and review.",
    "从质量目标追踪措施类型、解决记录和评审。"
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
  ]
})
