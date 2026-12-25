apps.set('apply', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Compare revised dates against the submitted leave request. Returning the end date to its original value removes that difference without restarting approval.",
      "复核修订只看相对原单的变化，日期改回去应消除差异。"
    ]
  },
  "category": "OA",
  "project": "芋道 Yudao",
  "projectEn": "Yudao",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Employee",
    "员工"
  ],
  "pattern": [
    "Revision form",
    "修订表单"
  ],
  "action": [
    "Switch to revision",
    "切换到修订"
  ],
  "delta": [
    "Retain the draft and show exactly which fields changed.",
    "保留输入并标出实际变动字段。"
  ],
  "rule": 11,
  "title": [
    "Leave workflow",
    "请假发起与修订"
  ],
  "repo": "yudaocode/yudao-ui-admin-vue3",
  "revision": "96de5789c50a6d89b794f5cb4dde65a075467a67",
  "change": "e197572cfff29c73502c73f89cb764d5db0abf2e",
  "date": "2026-12-22",
  "guide": "https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67",
  "files": {
    "src/views/bpm/oa/leave/create/index.vue": "3368394c02ed48cb1deb60ee97357a39caf691526a4f9fe550bf365545d0a7be"
  },
  "question": [
    "Does editing a request launch another approval?",
    "修改申请是否会重新发起流程？"
  ],
  "layout": [
    "Compare the original and revised request before following the submission branch.",
    "沿表单校验、发起选人和编辑差异查看两种提交路径。"
  ],
  "sections": [
    {
      "title": [
        "Request",
        "日期校验"
      ],
      "path": "src/views/bpm/oa/leave/create/index.vue",
      "start": 36,
      "end": 52,
      "keys": [
        "isUpdate",
        "startTime",
        "endTime",
        "originalData"
      ],
      "fact": [
        "Start and end are required. Original values are retained for editing.",
        "起止时间必填，编辑保留原始值。"
      ],
      "proposal": [
        "Keep the original interval visible during revision.",
        "修订时保留原时段供核对。"
      ]
    },
    {
      "title": [
        "Start",
        "发起选人"
      ],
      "path": "src/views/bpm/oa/leave/create/index.vue",
      "start": 70,
      "end": 96,
      "keys": [
        "startUserSelectAssignees",
        "createLeave"
      ],
      "fact": [
        "The create branch handles initiator-selected approvers.",
        "创建分支处理发起人自选审批人。"
      ],
      "proposal": [
        "Locate the node with an empty reviewer selection.",
        "缺审批人时定位到具体节点。"
      ]
    },
    {
      "title": [
        "Revise",
        "差异保存"
      ],
      "path": "src/views/bpm/oa/leave/create/index.vue",
      "start": 104,
      "end": 123,
      "keys": [
        "originalData",
        "updateLeave",
        "back"
      ],
      "fact": [
        "Editing sends the ID and changed fields before returning.",
        "编辑发送编号与变更字段，成功后返回。"
      ],
      "proposal": [
        "Label the action as saving changes and show a short difference summary.",
        "按钮标注保存修改，提交前列出变更项。"
      ]
    }
  ],
  "verify": [
    "Compare the create payload with the update payload.",
    "对照创建与编辑请求载荷。"
  ],
  "limit": [
    "Server-side workflow routing requires separate verification.",
    "后端是否重新路由需单独核实。"
  ],
  "trial": [
    "Move the end date back to July 10 to remove the change. Restore July 11 and save the revision.",
    "将结束日改回 7 月 10 日清除差异，再改为 11 日并保存修订。"
  ]
})
