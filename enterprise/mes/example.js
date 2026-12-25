apps.set('mes', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Put the reported total beside accepted and rejected units. On an overrun, return to the edited quantity and retain the other count for reconciliation.",
      "良品与不良品旁展示合计，超计划只定位刚改的数量。"
    ]
  },
  "category": "MES",
  "project": "KTG MES",
  "area": [
    "Field",
    "现场作业"
  ],
  "role": [
    "Shop operator",
    "报工员"
  ],
  "pattern": [
    "Production counter",
    "数量录入台"
  ],
  "action": [
    "Open quantity review",
    "核对报工数量"
  ],
  "delta": [
    "Keep the sum beside both counts and locate missing inputs.",
    "在两项旁显示合计，定位未填数量。"
  ],
  "rule": 5,
  "title": [
    "Production feedback",
    "生产报工审核"
  ],
  "repo": "scott1978/ktg-mes-ui",
  "revision": "b6b128f4eb11d98f16f10c6302c8818bad51b30d",
  "change": "8f625fd283fcc71d631d97e2fd3751b4d100dbfd",
  "date": "2022-11-05",
  "guide": "https://github.com/scott1978/ktg-mes",
  "files": {
    "src/views/mes/pro/feedback/index.vue": "e05ffd17213ec492a418d9d6184b1ebc89fd8f17e0cae238cefac8905547e88b"
  },
  "question": [
    "Can the operator catch a report that exceeds planned output?",
    "报工员能否在提交前发现数量超过计划？"
  ],
  "layout": [
    "Identify the station and order first. Enter qualified and rejected counts together, then review the sum.",
    "先确认工作站与工单，在同一组输入合格与不合格数量，再核对合计。"
  ],
  "sections": [
    {
      "title": [
        "Report list",
        "报工清单"
      ],
      "path": "src/views/mes/pro/feedback/index.vue",
      "start": 112,
      "end": 163,
      "keys": [
        "PREPARE"
      ],
      "fact": [
        "The row actions for editing and removal are gated by PREPARE.",
        "行内修改、删除入口检查 PREPARE 状态。"
      ],
      "proposal": [
        "Place deletion away from routine editing and retain the selected workstation after closing.",
        "删除与常用修改分开，关闭窗口后保留工作站定位。"
      ]
    },
    {
      "title": [
        "Output quantities",
        "合格与不合格"
      ],
      "path": "src/views/mes/pro/feedback/index.vue",
      "start": 175,
      "end": 249,
      "keys": [
        "workorderCode",
        "taskCode",
        "quantityFeedback",
        "quantityQualified",
        "quantityUnquanlified"
      ],
      "fact": [
        "The total is read-only. The two quality counts are editable controls.",
        "报工总数为只读，合格和不合格数量分开录入。"
      ],
      "proposal": [
        "Keep the total visible during input and flag the operand needing correction.",
        "录入时就近显示合计，异常直接定位到有问题的分项。"
      ]
    },
    {
      "title": [
        "Review actions",
        "提交与审核"
      ],
      "path": "src/views/mes/pro/feedback/index.vue",
      "start": 285,
      "end": 289,
      "keys": [
        "PREPARE",
        "APPROVING",
        "recordId"
      ],
      "fact": [
        "Save and submit require preparation outside view mode. Review checks approval state and record identity.",
        "准备状态且非查看模式可保存提交，审核动作检查审批中状态和记录标识。"
      ],
      "proposal": [
        "Separate reporting and review actions by state and reload the status before a retry.",
        "按状态切换报工与审核操作，重试前先读取最新状态，防止重复提交。"
      ]
    }
  ],
  "verify": [
    "Locate the read-only total and identify the status and ID checks for review.",
    "找出只读合计与审核入口的状态和记录标识条件。"
  ],
  "limit": [
    "This historical UI snapshot cannot establish current server permissions or machine output.",
    "此处采用历史前端快照，无法据此判断现行服务端权限或设备产量。"
  ],
  "trial": [
    "Change rejected units to 6 to exceed the plan. Correct to 4 and submit exactly 50 units.",
    "把不合格数改为 6 触发超计划提示，改为 4 后提交合计 50 件。"
  ]
})
