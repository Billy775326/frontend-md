apps.set('wms', {
  "category": "WMS",
  "project": "OpenBoxes",
  "title": [
    "Outbound picking",
    "出库拣货分配"
  ],
  "repo": "openboxes/openboxes",
  "revision": "dcec6a798b754bd73d0311040bb408cc74aa2e08",
  "change": "df6a007b722e505ecc19fffe43dea522d00433ba",
  "date": "2026-02-02",
  "guide": "https://help.openboxes.com/article/74-outbound-shipment-page-by-page-pick",
  "files": {
    "src/js/components/stock-movement-wizard/outbound/PickPage.jsx": "1af43458c08bc7c3171140de6992498697ca1e1782f872f22aad12ee6ed38c38",
    "src/js/components/stock-movement-wizard/modals/EditPickModal.jsx": "07c322fc7caed97445ccb3302914597ec4f9efaa08672849c7d03950f9b72477"
  },
  "question": [
    "What must a picker check before changing a lot or refreshing the pick list?",
    "拣货员换批次或刷新拣货单前应核对什么？"
  ],
  "layout": [
    "Use the pick list for demand and the edit dialog for available stock. Align lot, expiry and bin across both surfaces.",
    "拣货清单看需求，分配窗口看可用库存。两个视图的批次、效期和库位应按同一顺序排列。"
  ],
  "sections": [
    {
      "title": [
        "Pick list",
        "拣货清单"
      ],
      "path": "src/js/components/stock-movement-wizard/outbound/PickPage.jsx",
      "start": 68,
      "end": 159,
      "keys": [
        "productCode",
        "lotNumber",
        "expirationDate",
        "binLocation",
        "quantityRequired",
        "quantityPicked"
      ],
      "fact": [
        "The list pairs demand with picked quantity. Bin display depends on location support.",
        "清单并列需求量和已拣量，库位列随库位支持配置变化。"
      ],
      "proposal": [
        "Keep lot and expiry beside product code even when the bin column disappears.",
        "隐藏库位后仍让批次、效期与产品编码一起换行，避免跨行误读。"
      ]
    },
    {
      "title": [
        "Edit allocation",
        "修改分配"
      ],
      "path": "src/js/components/stock-movement-wizard/modals/EditPickModal.jsx",
      "start": 64,
      "end": 134,
      "keys": [
        "lotNumber",
        "expirationDate",
        "binLocation",
        "quantityOnHand",
        "quantityAvailable",
        "quantityPicked"
      ],
      "fact": [
        "The dialog distinguishes on-hand, available and picked stock. Editing depends on available or previously picked quantity.",
        "窗口区分在手、可用、已拣数量，能否填写与可用量及已有拣货量有关。"
      ],
      "proposal": [
        "Keep the selected lot visible while editing quantity and explain disabled rows in place.",
        "改数量时固定显示批次与效期，在禁用行直接说明数量限制。"
      ]
    },
    {
      "title": [
        "Refresh picks",
        "重新分配"
      ],
      "path": "src/js/components/stock-movement-wizard/outbound/PickPage.jsx",
      "start": 724,
      "end": 741,
      "keys": [
        "refresh"
      ],
      "fact": [
        "The refresh confirmation covers automatic picking across all items.",
        "刷新确认涉及所有物料的重新自动拣货。"
      ],
      "proposal": [
        "Name the full scope on the confirmation button and return to the edited lot on cancellation.",
        "确认动作写清全部物料，取消后回到刚核对的批次，避免把刷新误当成单行操作。"
      ]
    }
  ],
  "verify": [
    "Trace lot and expiry into the dialog and identify the scope of refresh.",
    "从清单追踪批次与效期至分配窗口，并确认刷新影响范围。"
  ],
  "limit": [
    "No stock records, scanner integration or inventory updates are included.",
    "这里没有接入真实库存、扫描设备或库存写入接口。"
  ]
})
