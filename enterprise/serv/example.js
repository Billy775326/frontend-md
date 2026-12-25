apps.set('serv', {
  "control": {
    "path": "tables/comparison",
    "title": [
      "Aligned comparison",
      "对齐比较"
    ],
    "decision": [
      "Keep urgency and impact as the two matrix axes. If policy allows a manual override, record that choice separately from the calculated priority.",
      "紧急度与影响面对应矩阵两轴，人工覆盖单列记录。"
    ]
  },
  "category": "ITSM",
  "project": "GLPI",
  "area": [
    "Service",
    "服务与协作"
  ],
  "role": [
    "Service agent",
    "服务台专员"
  ],
  "pattern": [
    "Linked selectors",
    "联动选择器"
  ],
  "action": [
    "Change impact",
    "调整影响范围"
  ],
  "delta": [
    "Show the example matrix used to calculate priority.",
    "显示演示优先级矩阵，方便核对联动结果。"
  ],
  "rule": 10,
  "title": [
    "Ticket priority",
    "服务工单优先级"
  ],
  "repo": "glpi-project/glpi",
  "revision": "20ca650b17d57e38abb5e5f9a818634c09bb74f4",
  "change": "d8865c45048e47ea4a9f042aeb90ecfc1eb880f3",
  "date": "2026-12-03",
  "guide": "https://github.com/glpi-project/glpi/tree/20ca650b17d57e38abb5e5f9a818634c09bb74f4",
  "files": {
    "templates/components/itilobject/fields/priority_matrix.html.twig": "e8a2c1ce2106ce18e910cbf940e10d5815f40eefece146641c4be5ecdb6ebcf4"
  },
  "question": [
    "How do urgency and impact change priority?",
    "紧急度与影响范围如何影响优先级？"
  ],
  "layout": [
    "Read the two input selectors and the resulting priority as a group.",
    "将两个输入与优先级结果放在同一区域核对。"
  ],
  "sections": [
    {
      "title": [
        "Urgency",
        "紧急度"
      ],
      "path": "templates/components/itilobject/fields/priority_matrix.html.twig",
      "start": 38,
      "end": 60,
      "keys": [
        "urgency",
        "isMandatoryField",
        "isReadonlyField"
      ],
      "fact": [
        "The template checks mandatory and read-only settings for urgency.",
        "模板分别检查紧急度必填与只读条件。"
      ],
      "proposal": [
        "Explain when the ticket template locks urgency.",
        "锁定时说明工单模板限制。"
      ]
    },
    {
      "title": [
        "Impact",
        "影响范围"
      ],
      "path": "templates/components/itilobject/fields/priority_matrix.html.twig",
      "start": 64,
      "end": 86,
      "keys": [
        "impact",
        "isMandatoryField",
        "isReadonlyField"
      ],
      "fact": [
        "Impact has its own field settings.",
        "影响范围有独立字段约束。"
      ],
      "proposal": [
        "Clarify who is affected separately from time pressure.",
        "单独说明受影响对象，避免与时效混淆。"
      ]
    },
    {
      "title": [
        "Priority",
        "联动计算"
      ],
      "path": "templates/components/itilobject/fields/priority_matrix.html.twig",
      "start": 118,
      "end": 135,
      "keys": [
        "urgency",
        "impact",
        "priority",
        "getJson"
      ],
      "fact": [
        "A selector change requests priority and updates the result.",
        "改变输入后请求优先级并更新控件。"
      ],
      "proposal": [
        "Ignore stale responses after rapid changes and keep errors visible.",
        "连续修改时忽略过期返回，请求失败保留提示。"
      ]
    }
  ],
  "verify": [
    "Trace both selectors into the priority request.",
    "核对优先级请求的两个输入。"
  ],
  "limit": [
    "The view does not define an organization’s calculation matrix.",
    "视图无法确定组织的计算矩阵。"
  ],
  "trial": [
    "Switch impact to team, then urgency to urgent. Check the example matrix and record P1.",
    "切至团队影响，再选紧急，对照示例矩阵登记 P1。"
  ]
})
