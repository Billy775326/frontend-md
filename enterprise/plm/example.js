apps.set('plm', {
  "control": {
    "path": "overlays/dialog",
    "title": [
      "Temporary dialog",
      "临时弹窗"
    ],
    "decision": [
      "List affected assemblies inside the check-in prompt. Cancelling preserves checkout ownership, while skipping the note still requires a named check-in action.",
      "签入弹窗列出级联范围，取消保留签出，跳过说明仍须明确签入。"
    ]
  },
  "category": "PLM",
  "project": "DocDokuPLM",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Design engineer",
    "设计工程师"
  ],
  "pattern": [
    "Revision dialog",
    "版本对话框"
  ],
  "action": [
    "Open cascade check-in",
    "打开级联签入"
  ],
  "delta": [
    "Separate cancelling the action from skipping the note.",
    "区分取消签入与跳过说明。"
  ],
  "rule": 4,
  "title": [
    "BOM check-in",
    "物料清单级联签入"
  ],
  "repo": "docdoku/docdoku-plm-front",
  "revision": "95bdbe3d45f2f271ea7c5c057e38229b42ec5c03",
  "change": "1f04c4bb784f64d34b05deee5cfd2b96c30d1737",
  "date": "2016-06-27",
  "guide": "https://github.com/docdoku/docdoku-plm-front",
  "files": {
    "app/product-structure/js/templates/bom_item.html": "f79322f3dab4663a5a28180f2d5d81501985e886e0226945b13161f713b9f646",
    "app/product-structure/js/views/bom_header_view.js": "78e66497248ff919859df7071662a2dbe6ca9f546d29518806f418bd490de4f5"
  },
  "question": [
    "Does dismissing the revision note stop a cascade check-in?",
    "取消填写修订说明会终止级联签入吗？"
  ],
  "layout": [
    "Read component identity, revision and lock owner on the same row. Treat cascade as a distinct scope.",
    "在同一行核对部件、版本与签出人，将级联动作的影响范围单独标识。"
  ],
  "sections": [
    {
      "title": [
        "Component state",
        "部件状态"
      ],
      "path": "app/product-structure/js/templates/bom_item.html",
      "start": 7,
      "end": 44,
      "keys": [
        "isCheckoutByConnectedUser",
        "getNumber",
        "getVersion",
        "getCheckOutUserName"
      ],
      "fact": [
        "The template distinguishes own and other checkouts and shows the checkout user.",
        "模板区分本人和他人签出，并显示签出人。"
      ],
      "proposal": [
        "Pair the lock icon with the owner and lifecycle state.",
        "锁图标旁常显签出人与生命周期状态。"
      ]
    },
    {
      "title": [
        "Cascade check-in",
        "级联签入"
      ],
      "path": "app/product-structure/js/views/bom_header_view.js",
      "start": 78,
      "end": 106,
      "keys": [
        "checkedPath",
        "cascadeCheckin",
        "prompt-cancel",
        "iterationNote"
      ],
      "fact": [
        "The cancel handler calls cascade check-in with a null note in this revision.",
        "此版本取消说明时仍调用级联签入函数，说明参数为空。"
      ],
      "proposal": [
        "Separate skipping the note from cancelling the operation. A true cancel must issue no request.",
        "分开“跳过说明并签入”和“取消签入”，后者不应发出签入请求。"
      ]
    },
    {
      "title": [
        "Selection scope",
        "选择范围"
      ],
      "path": "app/product-structure/js/views/bom_header_view.js",
      "start": 150,
      "end": 176,
      "keys": [
        "onOnePathSelected",
        "onSeveralPathSelected",
        "canCheckout"
      ],
      "fact": [
        "The toolbar evaluates selection count and permissions.",
        "工具栏根据选择数量和权限更新可用性。"
      ],
      "proposal": [
        "Name the selected scope and explain why a cascade action is unavailable.",
        "写清选中范围和级联入口禁用原因。"
      ]
    }
  ],
  "verify": [
    "Trace both prompt handlers and check the argument passed on cancellation.",
    "对照两个说明框回调，检查取消时传入的参数。"
  ],
  "limit": [
    "Historical frontend behavior only. The handler does not prove a server write succeeded.",
    "仅涉及历史前端行为，调用函数无法证明服务端已写入。"
  ],
  "trial": [
    "Cancel and check the checkout owners. Reopen and skip the note to complete check-in without a revision message.",
    "取消后核对签出人，再打开并跳过说明，完成无说明签入。"
  ]
})
