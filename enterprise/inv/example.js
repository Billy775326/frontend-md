apps.set('inv', {
  "control": {
    "path": "tables/comparison",
    "title": [
      "Aligned comparison",
      "对齐比较"
    ],
    "decision": [
      "Keep both reference designators beside the quantity delta when filtering BOM differences. Equal counts alone cannot establish interchangeability.",
      "物料差异同时保留两侧位号，数量相等仍需工程确认。"
    ]
  },
  "category": "PLM",
  "project": "InvenTree",
  "area": [
    "Operations",
    "业务后台"
  ],
  "role": [
    "Design engineer",
    "设计工程师"
  ],
  "pattern": [
    "Split comparison",
    "双栏对照"
  ],
  "action": [
    "Filter differences",
    "仅查看差异"
  ],
  "delta": [
    "Preserve references in both columns while comparing quantities.",
    "比较数量时保留两侧位号。"
  ],
  "rule": 6,
  "title": [
    "Compare bills of materials",
    "装配物料清单对比"
  ],
  "repo": "inventree/InvenTree",
  "revision": "08acf996380f3c020a5e94c5b77c8363d4e4a387",
  "change": "6bca164b38d64e95f9f802c3ad05ffcde6775355",
  "date": "2026-12-11",
  "guide": "https://docs.inventree.org/en/latest/manufacturing/bom/",
  "files": {
    "src/frontend/src/pages/part/bom/BomCompare.tsx": "260abce8b53fe9b2d17b1ef0c2ac7b6de9261a8947210ecfeefa852b1dd62d70"
  },
  "question": [
    "How are repeated parts compared across assemblies?",
    "两个装配件的重复零件怎样对照？"
  ],
  "layout": [
    "Read each difference against the same pair of assemblies.",
    "保持两侧装配件顺序，逐项读取差异。"
  ],
  "sections": [
    {
      "title": [
        "Criteria",
        "差异字段"
      ],
      "path": "src/frontend/src/pages/part/bom/BomCompare.tsx",
      "start": 32,
      "end": 42,
      "keys": [
        "quantity",
        "reference",
        "inherited",
        "setup_quantity",
        "attrition"
      ],
      "fact": [
        "The difference set includes setup quantity and attrition.",
        "差异字段包含准备量与损耗。"
      ],
      "proposal": [
        "Distinguish consumption changes from reference-only edits.",
        "区分用量变化和纯位号变动。"
      ]
    },
    {
      "title": [
        "Matching",
        "重复零件"
      ],
      "path": "src/frontend/src/pages/part/bom/BomCompare.tsx",
      "start": 279,
      "end": 314,
      "keys": [
        "sub_part",
        "primaryPartIds",
        "secondaryPartIds",
        "_dup"
      ],
      "fact": [
        "Each side adds suffixes to distinguish repeated part IDs.",
        "两侧都为重复部件标识追加后缀以便匹配。"
      ],
      "proposal": [
        "Expose row references so reviewers can check the pairing.",
        "并排保留位号，让评审者核对重复行配对。"
      ]
    },
    {
      "title": [
        "Filter",
        "差异过滤"
      ],
      "path": "src/frontend/src/pages/part/bom/BomCompare.tsx",
      "start": 332,
      "end": 352,
      "keys": [
        "different",
        "common",
        "match",
        "localeCompare"
      ],
      "fact": [
        "Match filters precede sorting by part name.",
        "按是否匹配过滤，再按名称排序。"
      ],
      "proposal": [
        "Retain the selected part when changing comparison filters.",
        "切换过滤时保留当前部件定位。"
      ]
    }
  ],
  "verify": [
    "Trace repeated IDs before applying the difference filter.",
    "先追踪重复标识，再核对差异筛选。"
  ],
  "limit": [
    "Matching does not establish engineering interchangeability.",
    "匹配结果无法证明工程互换性。"
  ],
  "trial": [
    "Isolate the changed reference. R-2 increases by two while R-1 disappears from the filtered comparison.",
    "仅查看差异，R-2 增加两件，R-1 从差异结果隐藏。"
  ]
})
