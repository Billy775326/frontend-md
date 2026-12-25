apps.set('bi', {
  "control": {
    "path": "navigation/return",
    "title": [
      "Return to an item",
      "原位返回"
    ],
    "decision": [
      "Keep chart filters above drill-down rows and reset the page when page size changes. Returning to the chart must restore its filter scope.",
      "下钻沿用图表筛选，改页容量回首页，退出保留图表范围。"
    ]
  },
  "category": "BI",
  "project": "Apache Superset",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Analyst",
    "分析师"
  ],
  "pattern": [
    "Drilldown table",
    "下钻表格"
  ],
  "action": [
    "Change page size",
    "切换每页条数"
  ],
  "delta": [
    "Retain the filter and announce the page reset.",
    "保留过滤条件，提示返回第一页。"
  ],
  "rule": 11,
  "title": [
    "Drill to detail",
    "图表明细下钻"
  ],
  "repo": "apache/superset",
  "revision": "52aab02771d89f73f9f73beff8f95a5009ea7ce4",
  "change": "a77fec68d405227f2dfceb176b0285d946fdfbec",
  "date": "2026-05-12",
  "guide": "https://github.com/apache/superset",
  "files": {
    "superset-frontend/src/components/Chart/DrillDetail/DrillDetailModal.tsx": "65b6375cc8617682d4aadd10ed381b2c9ec2cd328c8ecbb6562a817624d49bb7",
    "superset-frontend/src/components/Chart/DrillDetail/DrillDetailPane.tsx": "7e9547f46f20e24abd899f71b81f3e2223dc9415a18b418c1d1434c606cf43d9",
    "superset-frontend/src/components/Chart/DrillDetail/DrillDetailTableControls.tsx": "226b7dcac4a9623f7b4513fa7bd778d8e059c76603b58256e44b964736dc83c9"
  },
  "question": [
    "What changes when an analyst adjusts the page size?",
    "分析师调整明细页大小后哪些状态会改变？"
  ],
  "layout": [
    "Keep the revenue and row count above a paged invoice table with region and page size controls.",
    "收入和记录数位于发票表上方，区域与每页条数控制明细范围。"
  ],
  "sections": [
    {
      "title": [
        "Chart context",
        "图表上下文"
      ],
      "path": "superset-frontend/src/components/Chart/DrillDetail/DrillDetailModal.tsx",
      "start": 138,
      "end": 165,
      "keys": [
        "maskClosable"
      ],
      "fact": [
        "The detail modal restricts dismissal via the backdrop.",
        "明细弹窗限制点击遮罩关闭。"
      ],
      "proposal": [
        "Return focus to the originating chart after closing.",
        "关闭后焦点回到发起图表，保留其过滤状态。"
      ]
    },
    {
      "title": [
        "Pagination",
        "分页重算"
      ],
      "path": "superset-frontend/src/components/Chart/DrillDetail/DrillDetailPane.tsx",
      "start": 374,
      "end": 451,
      "keys": [
        "responseError",
        "resultsPage",
        "setPageSize",
        "setResultsPages",
        "setPageIndex"
      ],
      "fact": [
        "Page size changes clear cached pages and restart at index zero. Error and empty states differ.",
        "切换页大小会清除分页缓存并返回第一页，错误与空结果分开处理。"
      ],
      "proposal": [
        "Announce the first-page return and retain filter tags through reload.",
        "播报已回到第一页，重载时保留过滤标签以便核对。"
      ]
    },
    {
      "title": [
        "Data controls",
        "明细操作"
      ],
      "path": "superset-frontend/src/components/Chart/DrillDetail/DrillDetailTableControls.tsx",
      "start": 113,
      "end": 175,
      "keys": [
        "filterTags",
        "totalCount",
        "canDownload",
        "copyEnabled"
      ],
      "fact": [
        "Download and clipboard controls have distinct conditions.",
        "下载和复制分别检查可用条件。"
      ],
      "proposal": [
        "Explain each unavailable action near its control.",
        "分别解释下载与复制的不可用原因，避免以为数据为空。"
      ]
    }
  ],
  "verify": [
    "Identify the cache reset and the separate copy and download gates.",
    "定位分页缓存清空、复制与下载的独立条件。"
  ],
  "limit": [
    "No dashboard, query results or measured latency is included.",
    "未接入实际仪表盘、查询结果或延迟指标。"
  ],
  "trial": [
    "Start on page two, change to four rows, then filter to East. Verify four rows and a total of 130 USD.",
    "从第二页切到每页四条，再筛选 East，核对四条记录合计 130 美元。"
  ]
})
