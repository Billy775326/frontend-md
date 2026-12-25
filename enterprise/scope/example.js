apps.set('scope', {
  "control": {
    "path": "navigation/breadcrumb",
    "title": [
      "Ancestry and paths",
      "层级与路径"
    ],
    "decision": [
      "Give the tree disclosure and department checkbox separate names. A collapsed branch keeps its selection in the submitted scope summary.",
      "展开与勾选各自命名，折叠分支仍计入提交范围。"
    ]
  },
  "category": "ADMIN",
  "project": "芋道 Yudao",
  "projectEn": "Yudao",
  "area": [
    "Administration",
    "系统管理"
  ],
  "role": [
    "Access administrator",
    "权限管理员"
  ],
  "pattern": [
    "Scope tree",
    "范围树"
  ],
  "action": [
    "Select custom departments",
    "选择自定义部门"
  ],
  "delta": [
    "Separate expansion from selection and explain the submitted scope.",
    "区分展开与选择，说明实际提交范围。"
  ],
  "rule": 4,
  "title": [
    "Department access",
    "角色部门数据范围"
  ],
  "repo": "yudaocode/yudao-ui-admin-vue3",
  "revision": "96de5789c50a6d89b794f5cb4dde65a075467a67",
  "change": "b4fe03de77de1383a86a965aeb2d7f37f81ae1e6",
  "date": "2026-12-22",
  "guide": "https://github.com/yudaocode/yudao-ui-admin-vue3/tree/96de5789c50a6d89b794f5cb4dde65a075467a67",
  "files": {
    "src/views/system/role/modules/data-permission-form.vue": "0a353b18549cb72638072677aedf034406eec95ec2cfc1d6d51fa2df38d95a57"
  },
  "question": [
    "What happens to selected departments outside custom scope?",
    "切出自定义范围后，部门选择如何提交？"
  ],
  "layout": [
    "Read role identity and scope above the conditional department tree.",
    "部门树上方保留角色标识与数据范围。"
  ],
  "sections": [
    {
      "title": [
        "Role",
        "角色定位"
      ],
      "path": "src/views/system/role/modules/data-permission-form.vue",
      "start": 135,
      "end": 150,
      "keys": [
        "name",
        "code",
        "dataScope"
      ],
      "fact": [
        "The form shows role name, code and scope.",
        "表单同时显示角色名称、标识与权限范围。"
      ],
      "proposal": [
        "Keep the role code visible while editing a long tree.",
        "浏览长树时固定角色标识。"
      ]
    },
    {
      "title": [
        "Departments",
        "部门树"
      ],
      "path": "src/views/system/role/modules/data-permission-form.vue",
      "start": 151,
      "end": 174,
      "keys": [
        "DEPT_CUSTOM",
        "treeNodeAll",
        "deptExpand"
      ],
      "fact": [
        "Custom scope reveals separate select-all and expand controls.",
        "自定义范围展示独立的全选和展开开关。"
      ],
      "proposal": [
        "Separate expansion from selection and announce selection changes.",
        "展开与全选拉开距离，播报选中变化。"
      ]
    },
    {
      "title": [
        "Submit",
        "提交范围"
      ],
      "path": "src/views/system/role/modules/data-permission-form.vue",
      "start": 55,
      "end": 81,
      "keys": [
        "dataScopeDeptIds",
        "getCheckedKeys",
        "assignRoleDataScope"
      ],
      "fact": [
        "Only custom scope collects checked IDs. Other scopes send an empty list.",
        "仅自定义范围读取勾选标识，其他范围提交空列表。"
      ],
      "proposal": [
        "Warn before switching away from a populated custom selection.",
        "切出已有勾选的自定义范围前说明提交影响。"
      ]
    }
  ],
  "verify": [
    "Find the empty list initialization and missing-tree guard.",
    "定位空列表初始化与部门树未挂载的处理。"
  ],
  "limit": [
    "Runtime data access remains a server decision.",
    "实际数据访问由服务端判定。"
  ],
  "trial": [
    "Collapse and expand the tree. East stays selected. Clear both departments to check the empty-selection guard.",
    "收起再展开，East 应保持选中。清空勾选后核对保存限制。"
  ]
})
