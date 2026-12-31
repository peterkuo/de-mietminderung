# HANDOFF — de-mietminderung

- **Status**: `UPGRADED_v1.2_PUBLISHED_LEGACY` (v003; T1-URGENT #17 statutory fix & calculator-kit v1.2 upgrade)
- **Updated**: `2026-12-31`
- **Version**: `v003`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs de-mietminderung`
- **Statutory Fixes (BGB §§ 536, 536c)**:
  - Exact 28/29/30/31-day calendar proration (`affectedDays / daysInMonth` with `affectedDays <= daysInMonth` guard)
  - Full `payableRentEur` calculation (`bruttowarmmieteEur - reductionEur`)
  - Direct custom `reductionPct` (0–100%) on `bruttowarmmieteEur` (BGH VIII ZR 225/03)
  - § 536 Abs. 1a BGB 3-month energetic modernization exclusion (`€0.00`)
  - § 536c BGB mandatory prompt defect notice check (`€0.00` if unreported)
- **Independent Jury 2.2 Audit**: PASS — 97/100 (R1, 0 P0 / 0 P1 / 3 P2)
