apps.set('hrm', {
  "category": "HRM",
  "project": "Frappe HR",
  "title": [
    "Leave application",
    "移动端请假"
  ],
  "repo": "frappe/hrms",
  "revision": "740d08f52b48adebb2e44ceae254a21861c2a7dc",
  "change": "d66082a4c530bade3e7e6c48f61fd2e3af9b4c58",
  "date": "2026-06-22",
  "guide": "https://docs.frappe.io/hr/leave-application",
  "files": {
    "frontend/src/views/leave/Form.vue": "755fa41b1e6a0e731864a8f7428cf679d7ade27f8dc2d5886e4cbaa07e524076"
  },
  "question": [
    "When must an employee choose a half-day date?",
    "员工什么时候需要另选半天假日期？"
  ],
  "layout": [
    "Follow the mobile form in date order. Place computed days and remaining leave next to the dates they describe.",
    "沿手机端表单从上到下读取起止日期、半天日期和计算结果，区分请假时长与余额。"
  ],
  "sections": [
    {
      "title": [
        "Date range",
        "起止日期"
      ],
      "path": "frontend/src/views/leave/Form.vue",
      "start": 129,
      "end": 158,
      "keys": [
        "from_date",
        "to_date",
        "autoFilledToDate"
      ],
      "fact": [
        "The end date can follow the start date until the employee chooses an end date.",
        "自动填入的结束日可跟随开始日，手动选择的结束日单独处理。"
      ],
      "proposal": [
        "Mark the automatic value and keep an explicit choice on further edits.",
        "标明自动填入的结束日，修改开始日后保留手选日期并就地指出冲突。"
      ]
    },
    {
      "title": [
        "Half day",
        "半天假"
      ],
      "path": "frontend/src/views/leave/Form.vue",
      "start": 252,
      "end": 274,
      "keys": [
        "half_day",
        "half_day_date",
        "from_date",
        "to_date"
      ],
      "fact": [
        "The half-day control governs visibility and required state. A one-day range supplies its own date.",
        "半天开关控制日期显隐与必填，单日可自动带入，跨日选择受起止日限制。"
      ],
      "proposal": [
        "Show the allowed interval next to the picker and return focus there if the range invalidates it.",
        "跨日时就近展示可选范围，区间收窄造成日期失效时把焦点送回日期控件。"
      ]
    },
    {
      "title": [
        "Leave balance",
        "时长与余额"
      ],
      "path": "frontend/src/views/leave/Form.vue",
      "start": 211,
      "end": 249,
      "keys": [
        "total_leave_days",
        "leave_balance"
      ],
      "fact": [
        "Duration and balance come from distinct calculations.",
        "时长与可用余额分别计算。"
      ],
      "proposal": [
        "Label the balance period and show a pending recalculation when dates change.",
        "标出余额所属时点，改日期后提示正在重算，避免把旧余额当成新结果。"
      ]
    }
  ],
  "verify": [
    "Locate the single-day shortcut and explain why a multi-day request needs a separate date.",
    "指出单日自动带入的条件及跨日时需要选定半天日期的原因。"
  ],
  "limit": [
    "The employee calendar, policy and approval outcome require an authorized HR installation.",
    "实际日历、假期政策和审批结果依赖获授权的人事系统。"
  ]
})
