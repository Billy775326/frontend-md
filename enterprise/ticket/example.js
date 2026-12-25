apps.set('ticket', {
  "control": {
    "path": "forms/review",
    "title": [
      "Review before acting",
      "操作前复核"
    ],
    "decision": [
      "Place recipient scope next to the shared reply and attachment. Any selection change invalidates the audience preview before sending.",
      "共享回复和附件旁核对接收人，勾选变化后重新预览。"
    ]
  },
  "category": "Support",
  "project": "Frappe Helpdesk",
  "area": [
    "Service",
    "服务与协作"
  ],
  "role": [
    "Service agent",
    "服务台专员"
  ],
  "pattern": [
    "Message composer",
    "消息编辑器"
  ],
  "action": [
    "Review reply scope",
    "核对回复范围"
  ],
  "delta": [
    "Review the selection before reusing a draft.",
    "复用草稿前先核对接收范围。"
  ],
  "rule": 4,
  "title": [
    "Bulk replies",
    "批量回复工单"
  ],
  "repo": "frappe/helpdesk",
  "revision": "5e1853875e60c480a2758f6d4e96e5170e9ce03d",
  "change": "7cb87d7185c3b517c82f8fb3e6fb2b9b42524e8b",
  "date": "2026-09-12",
  "guide": "https://github.com/frappe/helpdesk/tree/5e1853875e60c480a2758f6d4e96e5170e9ce03d",
  "files": {
    "desk/src/components/ticket-agent/BulkReplyModal.vue": "7c8cf92cf34f73f549c551f5e9b74451d98f081b1d4462f4538baee12cf84cda"
  },
  "question": [
    "Which tickets will receive this reply and its attachment?",
    "哪些工单会收到这条回复及其附件？"
  ],
  "layout": [
    "Put selected tickets beside the reply and optional attachment. Review the scope below.",
    "把工单选集和回复正文、附件并排放置，下方复核范围。"
  ],
  "sections": [
    {
      "title": [
        "Draft",
        "回复草稿"
      ],
      "path": "desk/src/components/ticket-agent/BulkReplyModal.vue",
      "start": 51,
      "end": 68,
      "keys": [
        "selections",
        "useStorage",
        "content",
        "attachments"
      ],
      "fact": [
        "Content and attachments use separate storage keys.",
        "回复正文与附件使用独立存储键。"
      ],
      "proposal": [
        "Flag a change in recipients before reusing a draft.",
        "重用草稿时提示接收范围是否变化。"
      ]
    },
    {
      "title": [
        "Upload",
        "逐单上传"
      ],
      "path": "desk/src/components/ticket-agent/BulkReplyModal.vue",
      "start": 75,
      "end": 85,
      "keys": [
        "Promise.all",
        "ticketId",
        "uploadFunction"
      ],
      "fact": [
        "The upload function iterates over selected tickets.",
        "上传按选中工单逐个调用。"
      ],
      "proposal": [
        "Identify any failed attachment by ticket before retrying.",
        "重试前按工单指出附件失败位置。"
      ]
    },
    {
      "title": [
        "Reply",
        "提交回复"
      ],
      "path": "desk/src/components/ticket-agent/BulkReplyModal.vue",
      "start": 92,
      "end": 114,
      "keys": [
        "ticket_ids",
        "message",
        "attachments",
        "onSuccess"
      ],
      "fact": [
        "The reply payload includes ticket IDs, content and attachment names.",
        "提交载荷包含工单标识、正文和附件名。"
      ],
      "proposal": [
        "Confirm selection scope before sending and reconcile results after timeout.",
        "发送前复核选集，超时后先核实结果。"
      ]
    }
  ],
  "verify": [
    "Trace the selection into upload and send operations.",
    "核对选集如何传入上传与发送。"
  ],
  "limit": [
    "No messages or attachments leave this reader.",
    "阅读器不发送消息或附件。"
  ],
  "trial": [
    "Attach the FAQ, deselect Ivy and review again. Only HD-74 should remain before simulated sending.",
    "附上 FAQ，取消勾选 Ivy 后重新复核。模拟发送前应只剩 HD-74。"
  ]
})
