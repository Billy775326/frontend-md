apps.set('met', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Let the alert summary read the direction, target and cadence together. A changed query needs a fresh metric check before reusing that threshold.",
      "提醒摘要同时核对方向、目标与周期，换查询后复核指标。"
    ]
  },
  "category": "BI",
  "project": "Metabase",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Analyst",
    "分析师"
  ],
  "pattern": [
    "Alert builder",
    "提醒配置"
  ],
  "action": [
    "Select below goal",
    "选择低于目标"
  ],
  "delta": [
    "Restate trigger direction and frequency together.",
    "在保存前一并复核方向与检查频率。"
  ],
  "rule": 1,
  "title": [
    "Question alerts",
    "查询提醒"
  ],
  "repo": "metabase/metabase",
  "revision": "946506f58eccd6b1017181379a9eddaa6e99ec97",
  "change": "a5bb0cb88269ae5c9ce744d3f15a38df197e181a",
  "date": "2026-11-13",
  "guide": "https://github.com/metabase/metabase/tree/946506f58eccd6b1017181379a9eddaa6e99ec97",
  "files": {
    "frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx": "521774a1c5d28779ab27e24562cfd0790bd40656030e4d847b5f1d9413d6f83e"
  },
  "question": [
    "Can the analyst distinguish trigger direction from frequency?",
    "分析师如何分清触发方向和检查频率？"
  ],
  "layout": [
    "Separate alert conditions, schedule and save feedback.",
    "将提醒条件、检查频率与保存反馈分组。"
  ],
  "sections": [
    {
      "title": [
        "Trigger",
        "目标方向"
      ],
      "path": "frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx",
      "start": 72,
      "end": 89,
      "keys": [
        "goal_above",
        "goal_below",
        "isMetric"
      ],
      "fact": [
        "Trigger labels distinguish exceeding and falling below a goal.",
        "触发文案区分高于和低于目标。"
      ],
      "proposal": [
        "Repeat the selected direction near save.",
        "保存前重述所选触发方向。"
      ]
    },
    {
      "title": [
        "Schedule",
        "检查周期"
      ],
      "path": "frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx",
      "start": 91,
      "end": 98,
      "keys": [
        "hourly",
        "daily",
        "weekly",
        "monthly",
        "cron"
      ],
      "fact": [
        "The schedule options include intervals and cron.",
        "周期选项包含固定间隔与 cron。"
      ],
      "proposal": [
        "Translate a custom schedule into readable timing.",
        "将自定义周期转述为可读的检查时间。"
      ]
    },
    {
      "title": [
        "Save",
        "创建与更新"
      ],
      "path": "frontend/src/metabase/notifications/modals/CreateOrEditQuestionAlertModal/CreateOrEditQuestionAlertModal.tsx",
      "start": 215,
      "end": 239,
      "keys": [
        "isEditMode",
        "updateNotification",
        "createNotification",
        "errorText"
      ],
      "fact": [
        "Create and edit use separate calls and surface errors.",
        "创建与编辑分别调用接口并处理失败。"
      ],
      "proposal": [
        "Keep trigger and schedule editable after a failed save.",
        "保存失败保留触发条件和周期供修改。"
      ]
    }
  ],
  "verify": [
    "Find the direction keys and both save branches.",
    "找出方向键与两条保存路径。"
  ],
  "limit": [
    "No alert is scheduled and no message is sent.",
    "未创建提醒或发送消息。"
  ],
  "trial": [
    "Set the goal to 80 and select daily. Check the direction and schedule before saving locally.",
    "设目标为 80、周期为每天，保存前核对低于目标的触发方向。"
  ]
})
