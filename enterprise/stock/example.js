apps.set('stock', {
  "control": {
    "path": "navigation/tabs",
    "title": [
      "Switching views",
      "同级视图切换"
    ],
    "decision": [
      "Keep completion available on the allocated view only when the transfer qualifies. Undo should reopen that view with its allocation context.",
      "分配页签保留完结条件，撤销后回到原分配上下文。"
    ]
  },
  "category": "WMS",
  "project": "InvenTree",
  "area": [
    "Field",
    "现场作业"
  ],
  "role": [
    "Warehouse clerk",
    "仓管员"
  ],
  "pattern": [
    "Tabbed record",
    "页签详情"
  ],
  "action": [
    "Inspect issued status",
    "查看已签发状态"
  ],
  "delta": [
    "Keep allocation context while showing when completion is possible.",
    "保留分配上下文并显示完结条件。"
  ],
  "rule": 8,
  "title": [
    "Transfer completion",
    "调拨完结"
  ],
  "repo": "inventree/InvenTree",
  "revision": "08acf996380f3c020a5e94c5b77c8363d4e4a387",
  "change": "6bca164b38d64e95f9f802c3ad05ffcde6775355",
  "date": "2026-12-11",
  "guide": "https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387",
  "files": {
    "src/frontend/src/pages/stock/TransferOrderDetail.tsx": "36d62b44ef4ed94fa2aa5c94c09e9c35fd283c7b258d2b66444964daf3d65a4b"
  },
  "question": [
    "When can a transfer be marked complete?",
    "什么条件下可以完结调拨？"
  ],
  "layout": [
    "Keep the allocation tab near the order actions.",
    "分配页签与订单动作相邻。"
  ],
  "sections": [
    {
      "title": [
        "Editability",
        "可编辑状态"
      ],
      "path": "src/frontend/src/pages/stock/TransferOrderDetail.tsx",
      "start": 62,
      "end": 76,
      "keys": [
        "lineItemsEditable",
        "allocationsEditable",
        "CANCELLED"
      ],
      "fact": [
        "Allocation editing follows the line item setting.",
        "分配编辑跟随明细编辑条件。"
      ],
      "proposal": [
        "State the lock reason next to the lines.",
        "在明细旁解释锁定原因。"
      ]
    },
    {
      "title": [
        "Allocation tab",
        "分配页签"
      ],
      "path": "src/frontend/src/pages/stock/TransferOrderDetail.tsx",
      "start": 149,
      "end": 169,
      "keys": [
        "allocations",
        "COMPLETE",
        "TransferOrderAllocationTable"
      ],
      "fact": [
        "Completion changes the label from allocated to transferred stock.",
        "完成后页签从已分配切换为已调拨。"
      ],
      "proposal": [
        "Keep the current tab selected when its label changes.",
        "改名时保留当前页签。"
      ]
    },
    {
      "title": [
        "Completion",
        "完结"
      ],
      "path": "src/frontend/src/pages/stock/TransferOrderDetail.tsx",
      "start": 260,
      "end": 278,
      "keys": [
        "canComplete",
        "canEdit",
        "ISSUED"
      ],
      "fact": [
        "Completion requires edit access and issued status.",
        "完结要求可编辑且已签发。"
      ],
      "proposal": [
        "State which prerequisite is missing.",
        "明确缺少哪项前提。"
      ]
    }
  ],
  "verify": [
    "Check the issued guard and the allocation label.",
    "核对签发条件与页签名称。"
  ],
  "limit": [
    "No stock is transferred.",
    "未调拨库存。"
  ],
  "trial": [
    "Open allocations, complete the issued transfer and check the tab label. Undo to recover the allocation view.",
    "打开已分配页签，完结已签发调拨，核对页签名称。撤销恢复分配视图。"
  ]
})
