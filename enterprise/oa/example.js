apps.set('oa', {
  "category": "OA",
  "project": "芋道 Yudao",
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
    "Read the work queue first. Distinguish the return target and reason from the rejection action on the detail page.",
    "先在待办清单定位流程摘要与发起人，再在详情页区分退回的目标节点、理由和拒绝动作。"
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
  ]
})
