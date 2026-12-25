apps.set('admin', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Keep revoke on the direct grant row and show the inherited route beneath it. To remove inherited access, review the parent assignment and affected members separately.",
      "直接授权可在行内撤回。继承权限须回到来源核对受影响成员。"
    ]
  },
  "category": "ADMIN",
  "project": "Keycloak",
  "area": [
    "Administration",
    "系统管理"
  ],
  "role": [
    "Access administrator",
    "权限管理员"
  ],
  "pattern": [
    "Role matrix",
    "角色矩阵"
  ],
  "action": [
    "Reveal inherited roles",
    "显示继承角色"
  ],
  "delta": [
    "Explain non-selectable rows and the scope of removal.",
    "解释继承行禁选与撤权范围。"
  ],
  "rule": 4,
  "title": [
    "Role mappings",
    "直接与继承角色"
  ],
  "repo": "keycloak/keycloak",
  "revision": "7557281e499c75097a37051a31d3b201ce0b3d7d",
  "change": "f9e4f7587dde73476999a541d780f1f172d1b9b8",
  "date": "2026-09-15",
  "guide": "https://www.keycloak.org/docs/latest/server_admin/",
  "files": {
    "js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx": "dc3587da0a4979768d6e180f8a94e9b2bbe2b9e6fbe3144dae8cb9dce88d64f0",
    "js/apps/admin-ui/src/components/role-mapping/AddRoleMappingModal.tsx": "8773b8085dfa071fc3e39edfed63b605f7d6a88437cda82b6d30c42cec512ea0"
  },
  "question": [
    "Can the administrator remove an inherited role from this table?",
    "管理员能在当前表格中直接移除继承角色吗？"
  ],
  "layout": [
    "Keep the member and realm above the role matrix. Select direct grants in the first column.",
    "成员和领域放在角色矩阵上方，直接分配的角色可在首列勾选。"
  ],
  "sections": [
    {
      "title": [
        "Role origins",
        "角色来源"
      ],
      "path": "js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx",
      "start": 43,
      "end": 109,
      "keys": [
        "assignedRoles",
        "effectiveRoles",
        "isInherited",
        "effectiveCount"
      ],
      "fact": [
        "The mapping can expose direct and inherited instances separately.",
        "映射逻辑能分别显示直接和继承的角色实例。"
      ],
      "proposal": [
        "Show an origin label for each instance, even for matching names.",
        "同名角色逐行标出来源，避免去重后丢失继承关系。"
      ]
    },
    {
      "title": [
        "Selection rules",
        "选择限制"
      ],
      "path": "js/apps/admin-ui/src/components/role-mapping/RoleMapping.tsx",
      "start": 235,
      "end": 282,
      "keys": [
        "isRowDisabled",
        "isInherited",
        "hideInheritedRoles",
        "isManager",
        "unAssignRole"
      ],
      "fact": [
        "Inherited rows cannot be selected. Assignment actions depend on manager status.",
        "继承行不可选，授权操作受管理身份条件约束。"
      ],
      "proposal": [
        "Explain the disabled selection and warn that removing a direct assignment can leave effective access.",
        "在禁用选择处解释继承关系，移除直接授权前提醒可能仍有有效权限。"
      ]
    },
    {
      "title": [
        "Assignment scope",
        "授权范围"
      ],
      "path": "js/apps/admin-ui/src/components/role-mapping/AddRoleMappingModal.tsx",
      "start": 95,
      "end": 118,
      "keys": [
        "canViewRealmRoles"
      ],
      "fact": [
        "The picker checks realm-role visibility separately.",
        "选择器单独检查领域角色的可见条件。"
      ],
      "proposal": [
        "Keep the assignment scope in the picker title during search.",
        "搜索过程中在标题保留授权范围，避免选错同名角色。"
      ]
    }
  ],
  "verify": [
    "Find the inherited-row guard and the distinct manager condition.",
    "分别找出继承行禁选条件和管理动作显示条件。"
  ],
  "limit": [
    "The client view cannot certify effective permissions or revocation.",
    "客户端视图无法证明实际生效权限或撤权结果。"
  ],
  "trial": [
    "Remove the direct grant. The inherited role remains disabled and visible. Undo to restore both rows.",
    "移除直接授权，继承行仍可见且不可选。撤销后应恢复两行。"
  ]
})
