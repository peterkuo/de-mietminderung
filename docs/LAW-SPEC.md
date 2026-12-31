# LAW-SPEC: Germany Residential Rent Reduction (Mietminderung — § 536 BGB) (`de-mietminderung`)

## 1. Metadata & Effective Window
- **App Slug**: `de-mietminderung`
- **Jurisdiction**: Germany (DE — BGB / Bundesgerichtshof)
- **Statute / Scheme**: BGB § 536 (Statutory Rent Reduction on Bruttowarmmiete per BGH VIII ZR 225/03), § 536 Abs. 1a (3-Month Energetic Modernization Exclusion), & § 536c (Mandatory Prompt Defect Notice)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Gesetze im Internet (BMJ Germany) | § 536 BGB (Mietminderung bei Sach- und Rechtsmängeln; Abs. 1a 3-Monats-Ausschluss energetische Modernisierung) | https://www.gesetze-im-internet.de/bgb/__536.html |
| S2 | Gesetze im Internet (BMJ Germany) | § 536c BGB (Während der Mietzeit auftretende Mängel; Anzeigepflicht des Mieters) | https://www.gesetze-im-internet.de/bgb/__536c.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `bruttowarmmieteEur` | number | `> 0` | `1000` | Total monthly gross rent (*Bruttowarmmiete* = cold rent + utility/heating advances; BGH VIII ZR 225/03). |
| `reductionPct` | number | `0..100` | `20` | Applicable percentage reduction for defect severity. |
| `affectedDays` | integer | `0..31` | `30` | Days during billing month that defect existed (`<= daysInMonth`). |
| `daysInMonth` | integer | `28..31` | `30` | Total calendar days in the affected month. |
| `defectReported` | boolean | `true` \| `false` | `true` | Tenant promptly notified landlord under § 536c BGB (`false` forfeits reduction). |
| `isEnergeticModernizationWithin3m` | boolean | `true` \| `false` | `false` | § 536 Abs. 1a BGB excludes reduction for first 3 months of energetic modernization. |

### 3.2 Core Statutory Rules (§ 536 / § 536c BGB, S1, S2)
1. **Calculation Base**: Always **`bruttowarmmieteEur`** (never net cold rent alone).
2. **Pro-Rata Daily Reduction**: `reductionEur = round2(bruttowarmmieteEur * (reductionPct / 100) * (affectedDays / daysInMonth))`.
3. **Statutory Bars**: If `defectReported == false` OR `isEnergeticModernizationWithin3m == true`, reduction = **`€0.00`**.

### 3.3 Exact Calculation Algorithm
```text
if (not defectReported) or isEnergeticModernizationWithin3m:
  reductionEur = 0
else:
  reductionEur = round2(bruttowarmmieteEur * (reductionPct / 100) * (affectedDays / daysInMonth))
payableRentEur = round2(bruttowarmmieteEur - reductionEur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (€1,000 Bruttowarmmiete, 20%, full month 30/30 -> reduction €200.00, payable €800.00)**: `bruttowarmmieteEur=1000, reductionPct=20, affectedDays=30, daysInMonth=30, reductionEur=200, payableRentEur=800` (S1).
2. **Case 2 (€1,200 Bruttowarmmiete, 50%, 15/30 days -> reduction €300.00, payable €900.00)**: `bruttowarmmieteEur=1200, reductionPct=50, affectedDays=15, daysInMonth=30, reductionEur=300, payableRentEur=900` (S1).
3. **Case 3 (€1,500 Bruttowarmmiete, 100% winter heating failure, 30/30 -> reduction €1,500.00, payable €0.00)**: `bruttowarmmieteEur=1500, reductionPct=100, affectedDays=30, daysInMonth=30, reductionEur=1500, payableRentEur=0` (S1).
4. **Case 4 (Energetic modernization within first 3 months -> § 536 Abs. 1a bars reduction -> €0.00)**: `bruttowarmmieteEur=1000, reductionPct=20, isEnergeticModernizationWithin3m=true, reductionEur=0` (S1).
5. **Case 5 (Defect not reported under § 536c BGB -> reduction €0.00)**: `bruttowarmmieteEur=1000, reductionPct=20, defectReported=false, reductionEur=0` (S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `HIGH`): In `app.js`, Cases 1–3 only match via preset defect ranges with `days` hardcoded over `/ 30` (blocking `31` days and omitting `payableRentEur` and prorated custom percentage), while Cases 4–5 fail because neither the § 536 Abs. 1a 3-month energetic modernization bar nor the § 536c defect-notice forfeiture check exists to return `€0.00`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Germany § 536 / § 536c BGB Mietminderung rules (Bruttowarmmiete base, pro-rata daily math, 3-mo energetic modernization bar, defect notice rule) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B7 DE | `implementation-bug` | MISMATCH (HIGH): app.js hardcodes / 30 days, omits payableRentEur/customPct, and lacks § 536 Abs. 1a 3-mo energetic modernization bar and § 536c defect-notice forfeiture (Cases 4-5 fail). | S1, S2 |
