apps.set('pm', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Place assignee eligibility near the status selector. A status that prevents reassignment should leave the independent priority choice intact.",
      "状态影响分派资格，优先级独立保留。"
    ]
  },
  "category": "PM",
  "project": "Redmine",
  "area": [
    "Service",
    "服务与协作"
  ],
  "role": [
    "Project lead",
    "项目负责人"
  ],
  "pattern": [
    "Issue form",
    "问题表单"
  ],
  "action": [
    "Inspect self-assignment",
    "查看指派给我"
  ],
  "delta": [
    "Show eligibility beside the owner and retain priority.",
    "显示可分派条件并保留优先级。"
  ],
  "rule": 3,
  "title": [
    "Issue assignment",
    "问题状态与分派"
  ],
  "repo": "redmine/redmine",
  "revision": "71482a889ea6c7a120fd13b9c53026e156927c2e",
  "change": "a929e35b0958a2ef4d4563d12f648bbaf4f9efb5",
  "date": "2026-12-10",
  "guide": "https://github.com/redmine/redmine/tree/71482a889ea6c7a120fd13b9c53026e156927c2e",
  "files": {
    "app/views/issues/_attributes.html.erb": "f7dbf93506c163102523351c148e65b944144c1070f12f5b7e2a3fec8bdc67b8"
  },
  "question": [
    "When can an issue be assigned to the current user?",
    "什么时候可以把问题指派给自己？"
  ],
  "layout": [
    "Put priority and self-assignment eligibility on the same issue form.",
    "优先级与接手资格放在同一个问题表单里。"
  ],
  "sections": [
    {
      "title": [
        "Status",
        "状态变更"
      ],
      "path": "app/views/issues/_attributes.html.erb",
      "start": 5,
      "end": 19,
      "keys": [
        "allowed_statuses",
        "transition_warning",
        "status_id"
      ],
      "fact": [
        "The form can show a selector, transition warning or read-only status.",
        "表单按条件展示选择器、状态警告或只读文本。"
      ],
      "proposal": [
        "Expose the transition reason without hovering.",
        "无需悬停即可阅读状态变更限制。"
      ]
    },
    {
      "title": [
        "Priority",
        "优先级"
      ],
      "path": "app/views/issues/_attributes.html.erb",
      "start": 21,
      "end": 23,
      "keys": [
        "safe_attribute",
        "priority_id",
        "required"
      ],
      "fact": [
        "Priority is required when its selector is rendered.",
        "优先级选择器出现时必填。"
      ],
      "proposal": [
        "Preserve the selection on status refresh.",
        "刷新状态字段时保留已选优先级。"
      ]
    },
    {
      "title": [
        "Assignment",
        "指派给我"
      ],
      "path": "app/views/issues/_attributes.html.erb",
      "start": 25,
      "end": 32,
      "keys": [
        "assigned_to_id",
        "assignable_users",
        "User.current"
      ],
      "fact": [
        "The shortcut checks membership and current assignment.",
        "快捷入口检查当前用户是否可分派及是否已是负责人。"
      ],
      "proposal": [
        "Show the selected owner when the shortcut disappears.",
        "快捷入口消失时明确显示选中的负责人。"
      ]
    }
  ],
  "verify": [
    "Locate both checks for the self-assignment link.",
    "查明指派给我的两个条件。"
  ],
  "limit": [
    "No issue or assignment is changed.",
    "未修改问题或分派关系。"
  ],
  "trial": [
    "Set high priority and toggle eligibility. Check that priority survives while the assignee changes.",
    "设置高优先级，切换接手资格。负责人变化时优先级应保留。"
  ]
})
