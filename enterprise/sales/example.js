apps.set('sales', {
  "control": {
    "path": "feedback/retry",
    "title": [
      "Retry boundary",
      "重试范围"
    ],
    "decision": [
      "Anchor retry to the failed lead beside its corrected region. Check the last sync result before allowing a repeat after a timeout.",
      "线索行内修正地区并重试，超时先查上次同步结果。"
    ]
  },
  "category": "CRM",
  "project": "Frappe CRM",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Sales operations",
    "销售运营"
  ],
  "pattern": [
    "Log inspector",
    "日志检查器"
  ],
  "action": [
    "Inspect the retry condition",
    "检查重试条件"
  ],
  "delta": [
    "Separate the failure reason from technical details and gate retries.",
    "分离原因和技术详情，限制重复重试。"
  ],
  "rule": 9,
  "title": [
    "Lead sync failures",
    "线索同步失败"
  ],
  "repo": "frappe/crm",
  "revision": "2679242e6b247cab25c26adb6057c5ed77d39201",
  "change": "c3ec5ab68a74338ad77048639cec0215bc29b974",
  "date": "2026-11-30",
  "guide": "https://github.com/frappe/crm/tree/2679242e6b247cab25c26adb6057c5ed77d39201",
  "files": {
    "frontend/src/components/Settings/LeadSyncing/FailureLogs.vue": "23c85c122bcd1d0921504121cb0ff469c72772346240d0232d51464884812c8d"
  },
  "question": [
    "Which failed sync can a sales operator retry?",
    "销售运营人员能重试哪条同步记录？"
  ],
  "layout": [
    "Inspect a failure below its log row, correct the source region and retry locally.",
    "在日志行下方查看失败原因，修正来源区域后本地重试。"
  ],
  "sections": [
    {
      "title": [
        "Source",
        "同步来源"
      ],
      "path": "frontend/src/components/Settings/LeadSyncing/FailureLogs.vue",
      "start": 101,
      "end": 119,
      "keys": [
        "source",
        "lead_data",
        "traceback",
        "type"
      ],
      "fact": [
        "Log loading is scoped to the selected source.",
        "日志按来源加载。"
      ],
      "proposal": [
        "Keep the source and failure type visible after navigation.",
        "进入详情后保留来源和失败类型。"
      ]
    },
    {
      "title": [
        "Failure",
        "失败详情"
      ],
      "path": "frontend/src/components/Settings/LeadSyncing/FailureLogs.vue",
      "start": 2,
      "end": 52,
      "keys": [
        "selectedLog",
        "retrySync",
        "Synced",
        "traceback"
      ],
      "fact": [
        "Retry visibility checks method availability and sync state.",
        "重试入口检查方法可用性与同步状态。"
      ],
      "proposal": [
        "Show the reason first and restrict sensitive technical details.",
        "优先显示原因，限制敏感技术详情的展示。"
      ]
    },
    {
      "title": [
        "Retry",
        "重试结果"
      ],
      "path": "frontend/src/components/Settings/LeadSyncing/FailureLogs.vue",
      "start": 121,
      "end": 145,
      "keys": [
        "retry_sync",
        "onSuccess",
        "onError"
      ],
      "fact": [
        "Retry has distinct success and error callbacks.",
        "重试分别处理成功与错误。"
      ],
      "proposal": [
        "Refresh the selected log before enabling another attempt.",
        "再次允许重试前先刷新该日志状态。"
      ]
    }
  ],
  "verify": [
    "Locate the synced exclusion and the error callback.",
    "定位已同步排除条件和错误回调。"
  ],
  "limit": [
    "No lead payload or traceback is reproduced.",
    "未复制真实线索内容或错误堆栈。"
  ],
  "trial": [
    "Compare eu_1 with EU. Retry only after correcting the region and check the log state.",
    "对比 eu_1 和 EU，修正区域后重试并核对日志状态。"
  ]
})
