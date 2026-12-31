'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "de-mietminderung",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "DE",
    "jurisdiction": "Germany (BGB — Bundesgerichtshof)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Bundesministerium der Justiz (BMJ) — § 536, § 536 Abs. 1a & § 536c BGB; BGH VIII ZR 225/03",
    "officialUrl": "https://www.gesetze-im-internet.de/bgb/__536.html",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Berlin",
    "sources": [
      "§ 536 BGB (Gesetze im Internet, BMJ): Statutory rent reduction (Mietminderung) for material/legal defects, based on gross rent (Bruttowarmmiete per BGH VIII ZR 225/03).",
      "§ 536 Abs. 1a BGB: 3-month exclusion of rent reduction during energetic modernization measures (§ 555b Nr. 1 BGB).",
      "§ 536c BGB (Gesetze im Internet, BMJ): Tenant duty to promptly report defects; failure to notify forfeits statutory rent reduction."
    ],
    "exclusions": [
      "Does not determine court-binding reduction percentages for individual apartments (German courts evaluate defect severity case-by-case).",
      "Does not cover commercial leases with individual contractual waivers or claims for damages/self-remedy (§ 536a BGB)."
    ],
    "assumptions": [
      "Calculation base is always monthly gross rent (Bruttowarmmiete = Kaltmiete + Betriebskosten- und Heizkostenvorauszahlungen) per BGH VIII ZR 225/03.",
      "Pro-rata daily reduction uses exact calendar days in the affected month (28, 29, 30, or 31) and rounds half-up to 2 decimal places (EUR cents)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "de-bgb-536-mietminderung-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "de2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "bruttowarmmieteEur",
      "type": "money",
      "min": "1",
      "max": "5000000",
      "default": "1000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "reductionPct",
      "type": "integer",
      "min": "0",
      "max": "100",
      "default": "20",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "affectedDays",
      "type": "integer",
      "min": "0",
      "max": "31",
      "default": "30",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "daysInMonth",
      "type": "integer",
      "min": "28",
      "max": "31",
      "default": "30",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "defectReported",
      "type": "enum",
      "options": [
        "true",
        "false"
      ],
      "default": "true",
      "privacy": "private",
      "required": true
    },
    {
      "id": "isEnergeticModernizationWithin3m",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "de2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "hundred": "100",
      "tenThousand": "10000",
      "validBoolTable": {
        "true": "1",
        "false": "1"
      },
      "boolToBitTable": {
        "true": "1",
        "false": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "guardRent",
      "op": "round.clamp",
      "args": [
        "$in.bruttowarmmieteEur"
      ],
      "hardMin": "1",
      "hardMax": "5000000",
      "errorField": "bruttowarmmieteEur"
    },
    {
      "id": "guardPct",
      "op": "round.clamp",
      "args": [
        "$in.reductionPct"
      ],
      "hardMin": "0",
      "hardMax": "100",
      "errorField": "reductionPct"
    },
    {
      "id": "guardAffectedDays",
      "op": "round.clamp",
      "args": [
        "$in.affectedDays"
      ],
      "hardMin": "0",
      "hardMax": "31",
      "errorField": "affectedDays"
    },
    {
      "id": "guardDaysInMonth",
      "op": "round.clamp",
      "args": [
        "$in.daysInMonth"
      ],
      "hardMin": "28",
      "hardMax": "31",
      "errorField": "daysInMonth"
    },
    {
      "id": "daysMargin",
      "op": "math.sub",
      "args": [
        "$in.daysInMonth",
        "$in.affectedDays"
      ],
      "requires": [
        "$n.guardDaysInMonth",
        "$n.guardAffectedDays"
      ]
    },
    {
      "id": "guardDaysWithinMonth",
      "op": "round.clamp",
      "args": [
        "$n.daysMargin"
      ],
      "hardMin": "0",
      "hardMax": "31",
      "errorField": "affectedDays"
    },
    {
      "id": "reportedValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.defectReported"
      ]
    },
    {
      "id": "guardReported",
      "op": "round.clamp",
      "args": [
        "$n.reportedValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "defectReported"
    },
    {
      "id": "modValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.isEnergeticModernizationWithin3m"
      ]
    },
    {
      "id": "guardMod",
      "op": "round.clamp",
      "args": [
        "$n.modValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "isEnergeticModernizationWithin3m"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "oneVal",
      "op": "math.add",
      "args": [
        "$p.one",
        "$p.zero"
      ]
    },
    {
      "id": "twoVal",
      "op": "math.add",
      "args": [
        "$p.two",
        "$p.zero"
      ]
    },
    {
      "id": "reportedBit",
      "op": "lookup.exact",
      "args": [
        "$p.boolToBitTable",
        "$in.defectReported"
      ],
      "requires": [
        "$n.guardReported"
      ]
    },
    {
      "id": "modBit",
      "op": "lookup.exact",
      "args": [
        "$p.boolToBitTable",
        "$in.isEnergeticModernizationWithin3m"
      ],
      "requires": [
        "$n.guardMod"
      ]
    },
    {
      "id": "isNotReported",
      "op": "logic.eq",
      "args": [
        "$n.reportedBit",
        "$p.zero"
      ]
    },
    {
      "id": "isModBarred",
      "op": "logic.eq",
      "args": [
        "$n.modBit",
        "$p.one"
      ]
    },
    {
      "id": "isStatutorilyBarred",
      "op": "logic.or",
      "args": [
        "$n.isNotReported",
        "$n.isModBarred"
      ]
    },
    {
      "id": "barBit1",
      "op": "logic.if",
      "args": [
        "$n.isNotReported",
        "$n.oneVal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "barBit2",
      "op": "logic.if",
      "args": [
        "$n.isModBarred",
        "$n.twoVal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "barReasonCode",
      "op": "math.add",
      "args": [
        "$n.barBit1",
        "$n.barBit2"
      ]
    },
    {
      "id": "pctTimesDays",
      "op": "math.mul",
      "args": [
        "$in.reductionPct",
        "$in.affectedDays"
      ],
      "requires": [
        "$n.guardPct",
        "$n.guardDaysWithinMonth"
      ]
    },
    {
      "id": "prorataDenom",
      "op": "math.mul",
      "args": [
        "$p.hundred",
        "$in.daysInMonth"
      ],
      "requires": [
        "$n.guardDaysInMonth"
      ]
    },
    {
      "id": "rawFullMonthReductionEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.bruttowarmmieteEur",
        "$in.reductionPct",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardPct"
      ]
    },
    {
      "id": "rawDailyReductionEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.bruttowarmmieteEur",
        "$in.reductionPct",
        "$n.prorataDenom"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardPct"
      ]
    },
    {
      "id": "rawReductionEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.bruttowarmmieteEur",
        "$n.pctTimesDays",
        "$n.prorataDenom"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardDaysWithinMonth"
      ]
    },
    {
      "id": "fullMonthReductionEur",
      "op": "logic.if",
      "args": [
        "$n.isStatutorilyBarred",
        "$n.zeroVal",
        "$n.rawFullMonthReductionEur"
      ]
    },
    {
      "id": "dailyReductionEur",
      "op": "logic.if",
      "args": [
        "$n.isStatutorilyBarred",
        "$n.zeroVal",
        "$n.rawDailyReductionEur"
      ]
    },
    {
      "id": "reductionEur",
      "op": "logic.if",
      "args": [
        "$n.isStatutorilyBarred",
        "$n.zeroVal",
        "$n.rawReductionEur"
      ]
    },
    {
      "id": "payableRentEur",
      "op": "math.sub",
      "args": [
        "$in.bruttowarmmieteEur",
        "$n.reductionEur"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "effectiveMonthlyPctBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.reductionEur",
        "$p.tenThousand",
        "$in.bruttowarmmieteEur"
      ],
      "requires": [
        "$n.guardRent"
      ]
    }
  ],
  "outputs": [
    {
      "id": "fullMonthReductionEur",
      "ref": "$n.fullMonthReductionEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "dailyReductionEur",
      "ref": "$n.dailyReductionEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "reductionEur",
      "ref": "$n.reductionEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "payableRentEur",
      "ref": "$n.payableRentEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "effectiveMonthlyPctBps",
      "ref": "$n.effectiveMonthlyPctBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isStatutorilyBarred",
      "ref": "$n.isStatutorilyBarred",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "barReasonCode",
      "ref": "$n.barReasonCode",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
