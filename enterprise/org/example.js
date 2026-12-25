apps.set('org', {
  "control": {
    "path": "overlays/dialog",
    "title": [
      "Temporary dialog",
      "临时弹窗"
    ],
    "decision": [
      "Keep the identity source beside the locked role. A removal dialog names the organization and restores the member row on cancellation.",
      "角色锁定处展示身份来源，移除确认标明组织，取消回成员行。"
    ]
  },
  "category": "ADMIN",
  "project": "Grafana",
  "area": [
    "Administration",
    "系统管理"
  ],
  "role": [
    "Organization admin",
    "组织管理员"
  ],
  "pattern": [
    "Editable grid",
    "可编辑表格"
  ],
  "action": [
    "Inspect identity sync",
    "查看身份源同步"
  ],
  "delta": [
    "Keep the lock reason visible without hovering.",
    "直接展示锁定原因，无需悬停。"
  ],
  "rule": 14,
  "title": [
    "Organization members",
    "组织成员角色"
  ],
  "repo": "grafana/grafana",
  "revision": "58acf8a9174c51f1011e78e40b6adb6c6314f55f",
  "change": "669bc408a23c419ff8bd6464743969004777dd77",
  "date": "2026-12-10",
  "guide": "https://github.com/grafana/grafana/tree/58acf8a9174c51f1011e78e40b6adb6c6314f55f",
  "files": {
    "public/app/features/admin/Users/OrgUsersTable.tsx": "1689000b708c8d2b21084beaf3528c348fe4d9cc13229177037cc084fc31472d"
  },
  "question": [
    "How can an administrator recognize a synchronized role?",
    "怎样判断角色是否受身份源管理？"
  ],
  "layout": [
    "Place identity source and role controls together. Keep organization removal separate.",
    "身份来源与角色控件相邻，移出组织另设入口。"
  ],
  "sections": [
    {
      "title": [
        "Role picker",
        "角色选择"
      ],
      "path": "public/app/features/admin/Users/OrgUsersTable.tsx",
      "start": 142,
      "end": 182,
      "keys": [
        "basicRoleDisabled",
        "UserRolePicker",
        "OrgRolePicker"
      ],
      "fact": [
        "The role cell supports different pickers and a disabled state.",
        "角色单元格按条件显示选择器及禁用状态。"
      ],
      "proposal": [
        "Keep role scope visible during edits.",
        "修改时保留角色范围。"
      ]
    },
    {
      "title": [
        "Synchronization",
        "身份同步"
      ],
      "path": "public/app/features/admin/Users/OrgUsersTable.tsx",
      "start": 186,
      "end": 213,
      "keys": [
        "getBasicRoleDisabled",
        "Tooltip",
        "synchronized"
      ],
      "fact": [
        "The help tooltip describes synchronized permissions.",
        "提示说明身份源同步限制。"
      ],
      "proposal": [
        "Explain the lock without hover.",
        "直接显示锁定原因。"
      ]
    },
    {
      "title": [
        "Removal",
        "移除"
      ],
      "path": "public/app/features/admin/Users/OrgUsersTable.tsx",
      "start": 244,
      "end": 282,
      "keys": [
        "OrgUsersRemove",
        "setUserToRemove",
        "ConfirmModal"
      ],
      "fact": [
        "Removal has a distinct permission check and confirmation.",
        "移除动作单独检查权限并要求确认。"
      ],
      "proposal": [
        "Keep removal away from role changes.",
        "将移除与角色调整分开。"
      ]
    }
  ],
  "verify": [
    "Trace the disabled state and removal confirmation.",
    "核对锁定提示与移除确认。"
  ],
  "limit": [
    "This view cannot change identity provider settings.",
    "无法更改身份源设置。"
  ],
  "trial": [
    "Check why the role is locked. Start removing Billy and cancel. Switching sync off restores role editing.",
    "查看锁定原因，打开移除确认后取消。关闭同步后可改角色。"
  ]
})
