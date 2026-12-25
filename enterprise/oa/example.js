apps.set('oa', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Reveal the destination selector inside the return action. Rejection has different consequences and must never reuse a pending return reason silently.",
      "仅退回操作展开目标节点，拒绝不能默认沿用退回理由。"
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
    "Approver",
    "审批人"
  ],
  "pattern": [
    "Decision form",
    "审批决策表单"
  ],
  "action": [
    "Choose return",
    "选择退回"
  ],
  "delta": [
    "Expose the target and separate rejection from revision.",
    "展示退回目标并分开拒绝与修订。"
  ],
  "rule": 4,
  "title": [
    "Task decisions",
    "审批退回与拒绝"
  ],
  "repo": "yudaocode/yudao-ui-admin-vue3",
  "revision": "96de5789c50a6d89b794f5cb4dde65a075467a67",
  "change": "9f79968fe6d00e8c3b0f5be3e762a3f99150dc6e",
  "date": "2026-12-22",
  "guide": "https://doc.iocoder.cn/bpm/task-todo-done/",
  "files": {
    "src/views/bpm/task/todo/index.vue": "2b2a5cfb6bd05333749d47f363b76be0c5b37686503a66904feab8dc85f9d8d9",
    "src/views/bpm/process-instance/detail/modules/operation-button.vue": "40d3a95e327047e9518b589064bb6fbef26a02f1e8fc64cd2f0c44d3e76c278c"
  },
  "question": [
    "How does a reviewer send work back to a specific step?",
    "审批人如何把任务退回到指定节点？"
  ],
  "layout": [
    "Show the applicant and current review step above the decision. Return opens a target and reason.",
    "申请人与当前节点置于决策区上方，选择退回时展开目标节点与理由。"
  ],
  "sections": [
    {
      "title": [
        "Task queue",
        "待办定位"
      ],
      "path": "src/views/bpm/task/todo/index.vue",
      "start": 205,
      "end": 250,
      "keys": [
        "processInstance",
        "startUser",
        "createTime"
      ],
      "fact": [
        "The approval list exposes process context, initiator and time before handling.",
        "待办展示流程信息、发起人和时间，提供办理入口。"
      ],
      "proposal": [
        "Retain the current filters and row when returning from task detail.",
        "办理后恢复筛选与行位置，移出待办时明确下一条任务。"
      ]
    },
    {
      "title": [
        "Return task",
        "退回节点"
      ],
      "path": "src/views/bpm/process-instance/detail/modules/operation-button.vue",
      "start": 575,
      "end": 595,
      "keys": [
        "targetTaskDefinitionKey",
        "returnReason"
      ],
      "fact": [
        "Return carries a target task definition and a reason.",
        "退回请求带有目标节点标识和退回理由。"
      ],
      "proposal": [
        "Show the destination in the final action. Keep the reason if the target changes.",
        "确认动作显示目标节点，节点失效时保留理由并重新选择。"
      ]
    },
    {
      "title": [
        "Reject task",
        "拒绝审批"
      ],
      "path": "src/views/bpm/process-instance/detail/modules/operation-button.vue",
      "start": 420,
      "end": 432,
      "keys": [
        "rejectTask",
        "revisionId"
      ],
      "fact": [
        "Rejection calls a separate operation with revision information.",
        "拒绝使用独立操作，传递修订信息。"
      ],
      "proposal": [
        "Separate rejection from return and name its process consequence before submission.",
        "将拒绝与退回分开，提交前说明拒绝对当前流程的影响。"
      ]
    }
  ],
  "verify": [
    "Identify the return target and show which handler performs rejection.",
    "指出退回目标字段与拒绝处理函数，确认两条路径各自的参数。"
  ],
  "limit": [
    "Actual routing and eligible nodes depend on the deployed process model.",
    "可退回节点、拒绝后的具体路由取决于已部署流程模型。"
  ],
  "trial": [
    "Choose the department lead, change the reason and return the task. Verify the destination and undo.",
    "选择部门经理，修改理由后退回。核对目标节点并撤销。"
  ]
})
