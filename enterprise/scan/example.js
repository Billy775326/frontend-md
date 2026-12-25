apps.set('scan', {
  "control": {
    "path": "forms/draft",
    "title": [
      "Scoped input",
      "输入归属"
    ],
    "decision": [
      "Put the scan mode beside the barcode field and return focus there after processing. An unplanned code must state whether it creates a line before counting units.",
      "扫码框旁标明模式，计划外条码先说明是否新增，处理后回扫码框。"
    ]
  },
  "category": "WMS",
  "project": "ERPNext",
  "area": [
    "Field",
    "现场作业"
  ],
  "role": [
    "Picker",
    "拣货员"
  ],
  "pattern": [
    "Scan station",
    "扫码工作台"
  ],
  "action": [
    "Enable manual picking",
    "开启手动拣货"
  ],
  "delta": [
    "State whether scanning may add a row and where quantity goes.",
    "说明扫描能否新增行以及数量去向。"
  ],
  "rule": 5,
  "title": [
    "Barcode picking",
    "扫码拣货"
  ],
  "repo": "frappe/erpnext",
  "revision": "fc7d31b2946d8ea1de6681c01f6b3935e05abdf3",
  "change": "464970979b49303584be991e1939fd49aa38c3d0",
  "date": "2026-12-01",
  "guide": "https://github.com/frappe/erpnext/tree/fc7d31b2946d8ea1de6681c01f6b3935e05abdf3",
  "files": {
    "erpnext/stock/doctype/pick_list/pick_list.js": "b0fa16775f2464224c6db115816bbef2b346de7f36d7697bd2702335c509426c"
  },
  "question": [
    "Can a scan append an unplanned item?",
    "扫描能否增加计划外的物料？"
  ],
  "layout": [
    "Put picking mode and quantity prompts near the scan target.",
    "拣货模式与数量提示靠近扫码输入区。"
  ],
  "sections": [
    {
      "title": [
        "Stock",
        "可用库存"
      ],
      "path": "erpnext/stock/doctype/pick_list/pick_list.js",
      "start": 127,
      "end": 138,
      "keys": [
        "locations",
        "show_stock_availability",
        "Completed"
      ],
      "fact": [
        "Availability opens only for eligible lists with locations.",
        "有库位行且状态合适时显示库存入口。"
      ],
      "proposal": [
        "Explain why availability is missing.",
        "说明库存入口缺失原因。"
      ]
    },
    {
      "title": [
        "Scan",
        "扫码"
      ],
      "path": "erpnext/stock/doctype/pick_list/pick_list.js",
      "start": 293,
      "end": 306,
      "keys": [
        "picked_qty",
        "dont_allow_new_row",
        "pick_manually",
        "prompt_qty"
      ],
      "fact": [
        "Scan options control row insertion and quantity prompting.",
        "扫描参数控制新增行和数量提示。"
      ],
      "proposal": [
        "Preview the row policy before scanning.",
        "扫码前展示新增行规则。"
      ]
    },
    {
      "title": [
        "Tracking",
        "追溯"
      ],
      "path": "erpnext/stock/doctype/pick_list/pick_list.js",
      "start": 438,
      "end": 459,
      "keys": [
        "has_serial_no",
        "has_batch_no",
        "SerialBatchPackageSelector"
      ],
      "fact": [
        "Serial and batch tracking change the selector.",
        "批次和序列号配置改变选择器。"
      ],
      "proposal": [
        "Name the required identifiers.",
        "写清需要的追溯标识。"
      ]
    }
  ],
  "verify": [
    "Check scan mode and serial selection separately.",
    "分别核对扫码模式和追溯选择。"
  ],
  "limit": [
    "No scanner or inventory is connected.",
    "未连接扫码设备或库存。"
  ],
  "trial": [
    "Type BX-70. Compare manual and planned modes before processing the scan. Undo the new line.",
    "输入 BX-70，对比手动与计划模式，处理后撤销新增行。"
  ]
})
