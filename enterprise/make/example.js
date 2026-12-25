apps.set('make', {
  "control": {
    "path": "navigation/breadcrumb",
    "title": [
      "Ancestry and paths",
      "层级与路径"
    ],
    "decision": [
      "Link the production prompt back to components before continuing without them. A scheduling change alone cannot establish completed output.",
      "无组件提示可返回核对，改排程不代表完工。"
    ]
  },
  "category": "MES",
  "project": "Odoo",
  "area": [
    "Field",
    "现场作业"
  ],
  "role": [
    "Production planner",
    "生产计划员"
  ],
  "pattern": [
    "Order header",
    "单据状态栏"
  ],
  "action": [
    "Review production without components",
    "核对无组件生产"
  ],
  "delta": [
    "Provide a direct return to materials before continuing.",
    "继续之前可以直接回到组件核对。"
  ],
  "rule": 4,
  "title": [
    "Manufacturing order",
    "制造单排程与生产"
  ],
  "repo": "odoo/odoo",
  "revision": "29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "change": "a490dbddf5938560d48e6725cfd2148597dd8378",
  "date": "2026-11-18",
  "guide": "https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db",
  "files": {
    "addons/mrp/views/mrp_production_views.xml": "176f653c597e31d1c4b43e748ab4ba44745805e3cc00780a08642be4f7f9850a"
  },
  "question": [
    "What changes when production has no components to consume?",
    "无待消耗组件时生产动作有何变化？"
  ],
  "layout": [
    "Place the order and planned output above the components. Show the production decision below.",
    "先展示制造单与计划产量，再展示组件，最后放置生产确认动作。"
  ],
  "sections": [
    {
      "title": [
        "Plan",
        "排程"
      ],
      "path": "addons/mrp/views/mrp_production_views.xml",
      "start": 287,
      "end": 291,
      "keys": [
        "button_plan",
        "is_planned",
        "workorder_ids"
      ],
      "fact": [
        "Planning depends on work orders and existing planning state.",
        "排程入口检查工序工单与计划状态。"
      ],
      "proposal": [
        "Name the missing prerequisite for scheduling.",
        "排程不可用时提示缺少的前提。"
      ]
    },
    {
      "title": [
        "Produce",
        "生产确认"
      ],
      "path": "addons/mrp/views/mrp_production_views.xml",
      "start": 277,
      "end": 286,
      "keys": [
        "move_raw_ids",
        "button_mark_done",
        "confirm"
      ],
      "fact": [
        "Production without component moves prompts for confirmation.",
        "没有原料移动记录时会要求额外确认。"
      ],
      "proposal": [
        "Offer a way back to component review before proceeding.",
        "在确认前提供返回核对组件的入口。"
      ]
    },
    {
      "title": [
        "Batch",
        "批量完工"
      ],
      "path": "addons/mrp/views/mrp_production_views.xml",
      "start": 247,
      "end": 256,
      "keys": [
        "filtered",
        "confirmed",
        "to_close",
        "progress",
        "button_mark_done"
      ],
      "fact": [
        "The batch action filters manufacturing orders by state.",
        "批量完工按制造单状态筛选。"
      ],
      "proposal": [
        "Preview excluded orders before running a batch.",
        "执行前列出将被排除的制造单及原因。"
      ]
    }
  ],
  "verify": [
    "Find the no-component warning and the batch state filter.",
    "找到无组件确认分支与批量状态条件。"
  ],
  "limit": [
    "The XML cannot establish actual consumption or output.",
    "视图定义无法证明实际耗料与产量。"
  ],
  "trial": [
    "Return to components and verify that production has not been confirmed. Retry without components and acknowledge the warning.",
    "返回组件核对，确认尚未完工。重新选择无组件并确认提示。"
  ]
})
