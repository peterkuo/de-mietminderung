/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.deMietminderungCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('de-mietminderung: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "de-bgb-536-mietminderung-2026",
    region: "DE",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Bundesministerium der Justiz (BMJ) — § 536, § 536 Abs. 1a & § 536c BGB; BGH VIII ZR 225/03",
    officialUrl: "https://www.gesetze-im-internet.de/bgb/__536.html",
    currency: "EUR",
    timeZone: "Europe/Berlin"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'de-mietminderung-state-v2',
    mirrorV2: 'de-mietminderung-mirror-v2',
    optIn: 'de-mietminderung-optin-v2',
    optInGen: 'de-mietminderung-optingen-v2',
    lang: 'de-mietminderung-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "bruttowarmmieteEur": "1000.00",
  "reductionPct": "20",
  "affectedDays": "30",
  "daysInMonth": "30",
  "defectReported": "true",
  "isEnergeticModernizationWithin3m": "false"
});

  const PRESETS = Object.freeze({
  "mold20": {
    "bruttowarmmieteEur": "1000.00",
    "reductionPct": "20",
    "affectedDays": "30",
    "daysInMonth": "30",
    "defectReported": "true",
    "isEnergeticModernizationWithin3m": "false"
  },
  "halfMonth50": {
    "bruttowarmmieteEur": "1200.00",
    "reductionPct": "50",
    "affectedDays": "15",
    "daysInMonth": "30",
    "defectReported": "true",
    "isEnergeticModernizationWithin3m": "false"
  },
  "heating100": {
    "bruttowarmmieteEur": "1500.00",
    "reductionPct": "100",
    "affectedDays": "31",
    "daysInMonth": "31",
    "defectReported": "true",
    "isEnergeticModernizationWithin3m": "false"
  },
  "modBar3m": {
    "bruttowarmmieteEur": "1000.00",
    "reductionPct": "20",
    "affectedDays": "30",
    "daysInMonth": "30",
    "defectReported": "true",
    "isEnergeticModernizationWithin3m": "true"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeDeMietminderung: evaluate,
    evaluateRuntimeWithDrafts
  });
});
