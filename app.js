'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'de-mietminderung.language';
const stateStorageKey = 'de-mietminderung.state';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let undoSnapshot = null;

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  if (toastUndo) toastUndo.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, durationMs = 1800, onUndo = null) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (toastUndo) {
    if (typeof onUndo === 'function') {
      toastUndo.hidden = false;
      toastUndo.onclick = () => {
        hideToast();
        onUndo();
      };
    } else {
      toastUndo.hidden = true;
      toastUndo.onclick = null;
    }
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

window.addEventListener('error', () => {
  const banner = el('errorBanner');
  if (banner) banner.hidden = false;
});
window.addEventListener('unhandledrejection', () => {
  const banner = el('errorBanner');
  if (banner) banner.hidden = false;
});

const DEFECTS = [
  {
    id: 'heating_off',
    minPct: 50,
    maxPct: 100,
    defaultPct: 70,
    deadline: 3,
    urgent: true,
    icon: 'M12 3v10.5a3.5 3.5 0 1 1-4 0V5a2 2 0 1 1 4 0ZM16 7h4M16 11h3',
    de: {
      title: 'Heizungsausfall',
      court: 'LG Berlin / AG Charlottenburg · Winter/Heizperiode (Raumtemp. < 16 °C), bis 100 % bei Unbewohnbarkeit',
      subject: 'Totalausfall der Heizungsanlage',
      template: 'Seit dem genannten Datum fällt die Heizung in der gesamten Wohnung vollständig aus. Die Raumtemperaturen liegen deutlich unter 18 °C, sodass eine vertragsgemäße Nutzung nicht möglich ist.'
    },
    en: {
      title: 'Heating failure',
      court: 'LG Berlin / AG Charlottenburg · Winter heating period (< 16 °C), up to 100% if uninhabitable',
      subject: 'Totalausfall der Heizungsanlage',
      template: 'Seit dem genannten Datum fällt die Heizung in der gesamten Wohnung vollständig aus. Die Raumtemperaturen liegen deutlich unter 18 °C, sodass eine vertragsgemäße Nutzung nicht möglich ist.'
    }
  },
  {
    id: 'heating_low',
    minPct: 20,
    maxPct: 50,
    defaultPct: 30,
    deadline: 7,
    urgent: false,
    icon: 'M12 3v11a3 3 0 1 1-3 0V6a1.5 1.5 0 0 1 3 0ZM7 18h10',
    de: {
      title: 'Heizung zu schwach',
      court: 'LG Berlin / AG Köln · Dauerhaft unter 20 °C tagsüber (16–18 °C)',
      subject: 'Unzureichende Heizleistung (< 20 °C)',
      template: 'Trotz voll aufgedrehter Heizkörper erreicht die Raumtemperatur tagsüber lediglich ca. 16–17 °C und unterschreitet damit die geschuldete Mindesttemperatur von 20 °C.'
    },
    en: {
      title: 'Insufficient heating',
      court: 'LG Berlin / AG Köln · Consistently below 20 °C during daytime (16–18 °C)',
      subject: 'Unzureichende Heizleistung (< 20 °C)',
      template: 'Trotz voll aufgedrehter Heizkörper erreicht die Raumtemperatur tagsüber lediglich ca. 16–17 °C und unterschreitet damit die geschuldete Mindesttemperatur von 20 °C.'
    }
  },
  {
    id: 'mold',
    minPct: 10,
    maxPct: 50,
    defaultPct: 20,
    deadline: 14,
    urgent: false,
    icon: 'M7 15a4 4 0 0 1 4-4h2a4 4 0 0 1 0 8H8a3 3 0 0 1-1-5.8M9 7h.01M14 6h.01M17 10h.01',
    de: {
      title: 'Schimmelbefall',
      court: 'LG Berlin / AG Charlottenburg · 10–20 % punktuell; 20–50 % bei erheblichem Befall im Schlaf-/Wohnzimmer',
      subject: 'Feuchtigkeit und Schimmelbefall',
      template: 'An den Außenwänden / Fensterlaibungen im Wohn- bzw. Schlafbereich hat sich sichtbarer Schimmel und Feuchtigkeit gebildet. Trotz regelmäßigen Stoßlüftens und Heizens breitet sich der Befall aus.'
    },
    en: {
      title: 'Mold & dampness',
      court: 'LG Berlin / AG Charlottenburg · 10–20% localized; 20–50% extensive or in bedroom/living room',
      subject: 'Feuchtigkeit und Schimmelbefall',
      template: 'An den Außenwänden / Fensterlaibungen im Wohn- bzw. Schlafbereich hat sich sichtbarer Schimmel und Feuchtigkeit gebildet. Trotz regelmäßigen Stoßlüftens und Heizens breitet sich der Befall aus.'
    }
  },
  {
    id: 'noise',
    minPct: 10,
    maxPct: 30,
    defaultPct: 15,
    deadline: 14,
    urgent: false,
    icon: 'M4 10v4h4l5 4V6L8 10H4ZM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
    de: {
      title: 'Lärmbelästigung',
      court: 'BGH / LG Berlin · Erheblicher Bau- oder Nachbarlärm (Lärmprotokoll über mehrere Tage empfohlen)',
      subject: 'Erhebliche Lärmbelästigung',
      template: 'Es kommt regelmäßig zu erheblichen Lärmbelästigungen (insbesondere tagsüber bzw. während der Ruhezeiten ab 22:00 Uhr), welche die Nutzung der Wohnung stark beeinträchtigen. Ein Lärmprotokoll wird geführt.'
    },
    en: {
      title: 'Severe noise',
      court: 'BGH / LG Berlin · Construction or neighbor noise (keep a multi-day noise log)',
      subject: 'Erhebliche Lärmbelästigung',
      template: 'Es kommt regelmäßig zu erheblichen Lärmbelästigungen (insbesondere tagsüber bzw. während der Ruhezeiten ab 22:00 Uhr), welche die Nutzung der Wohnung stark beeinträchtigen. Ein Lärmprotokoll wird geführt.'
    }
  },
  {
    id: 'hot_water',
    minPct: 10,
    maxPct: 30,
    defaultPct: 15,
    deadline: 3,
    urgent: true,
    icon: 'M12 3s5 5.6 5 9.5a5 5 0 1 1-10 0C7 8.6 12 3 12 3Z',
    de: {
      title: 'Kein Warmwasser',
      court: 'AG Köln / LG München · Vollständiger Ausfall der Warmwasserversorgung',
      subject: 'Ausfall der Warmwasserversorgung',
      template: 'In der Wohnung steht seit dem genannten Datum kein Warmwasser mehr zur Verfügung. Das Wasser bleibt in Bad und Küche dauerhaft kalt.'
    },
    en: {
      title: 'No hot water',
      court: 'AG Köln / LG München · Complete outage of domestic hot water',
      subject: 'Ausfall der Warmwasserversorgung',
      template: 'In der Wohnung steht seit dem genannten Datum kein Warmwasser mehr zur Verfügung. Das Wasser bleibt in Bad und Küche dauerhaft kalt.'
    }
  },
  {
    id: 'leak',
    minPct: 15,
    maxPct: 40,
    defaultPct: 25,
    deadline: 3,
    urgent: true,
    icon: 'M4 17h16M7 13l5-9 5 9H7Z',
    de: {
      title: 'Wasserschaden / Leck',
      court: 'LG Berlin · Durchfeuchtete Decken/Wände oder Einsatz lauter Bautrockner',
      subject: 'Wasserschaden / Feuchtigkeitseintritt',
      template: 'An Decke bzw. Wand tritt sichtbar Wasser / Feuchtigkeit aus. Es besteht das Risiko von Folgeschäden an Bausubstanz und Einrichtung.'
    },
    en: {
      title: 'Water damage / leak',
      court: 'LG Berlin · Wet walls/ceilings or noisy drying equipment',
      subject: 'Wasserschaden / Feuchtigkeitseintritt',
      template: 'An Decke bzw. Wand tritt sichtbar Wasser / Feuchtigkeit aus. Es besteht das Risiko von Folgeschäden an Bausubstanz und Einrichtung.'
    }
  },
  {
    id: 'window',
    minPct: 5,
    maxPct: 20,
    defaultPct: 10,
    deadline: 14,
    urgent: false,
    icon: 'M4 4h16v16H4V4ZM12 4v16M4 12h16',
    de: {
      title: 'Undichte Fenster',
      court: 'AG Potsdam / LG Berlin · Zugluft, defekte Schließmechanik oder Regeneintritt',
      subject: 'Undichte bzw. defekte Fenster',
      template: 'Die Fenster schließen nicht mehr dicht bzw. lassen spürbare Zugluft und Kälte herein, sodass der Raum auskühlt und ein erhöhter Heizbedarf entsteht.'
    },
    en: {
      title: 'Drafty / broken window',
      court: 'AG Potsdam / LG Berlin · Drafts, broken latch, or rain ingress',
      subject: 'Undichte bzw. defekte Fenster',
      template: 'Die Fenster schließen nicht mehr dicht bzw. lassen spürbare Zugluft und Kälte herein, sodass der Raum auskühlt und ein erhöhter Heizbedarf entsteht.'
    }
  },
  {
    id: 'elevator',
    minPct: 3,
    maxPct: 15,
    defaultPct: 8,
    deadline: 14,
    urgent: false,
    icon: 'M7 4h10v16H7V4ZM12 8l-2 2h4l-2-2ZM12 16l-2-2h4l-2 2Z',
    de: {
      title: 'Aufzug / Klingelanlage',
      court: 'AG Berlin-Mitte · 3–5 % Klingel/Gegensprechanlage; 10–15 % Aufzugsausfall ab 4. OG',
      subject: 'Ausfall Aufzug / Gegensprechanlage',
      template: 'Der Personenaufzug bzw. die Klingel- und Gegensprechanlage ist seit dem genannten Zeitpunkt außer Betrieb, wodurch der Zugang zur Wohnung erheblich erschwert wird.'
    },
    en: {
      title: 'Elevator / intercom',
      court: 'AG Berlin-Mitte · 3–5% intercom; 10–15% elevator outage on 4th+ floor',
      subject: 'Ausfall Aufzug / Gegensprechanlage',
      template: 'Der Personenaufzug bzw. die Klingel- und Gegensprechanlage ist seit dem genannten Zeitpunkt außer Betrieb, wodurch der Zugang zur Wohnung erheblich erschwert wird.'
    }
  }
];

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultState() {
  return {
    schemaVersion: 1,
    defectId: 'heating_off',
    warmmiete: 1200,
    days: 30,
    mode: 'vorbehalt',
    customPct: 70,
    tenantName: '',
    tenantStreet: '',
    tenantCity: '',
    landlordName: '',
    landlordStreet: '',
    landlordCity: '',
    unitInfo: '',
    sinceDate: todayISO(),
    deadlineDays: '3',
    defectDesc: DEFECTS[0].de.template,
    descEdited: false
  };
}

function loadState() {
  const base = defaultState();
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return base;
    const defect = DEFECTS.find(d => d.id === parsed.defectId) || DEFECTS[0];
    return {
      schemaVersion: 1,
      defectId: defect.id,
      warmmiete: Number.isFinite(Number(parsed.warmmiete)) && Number(parsed.warmmiete) >= 0 ? Math.min(50000, Number(parsed.warmmiete)) : base.warmmiete,
      days: Number.isInteger(Number(parsed.days)) && Number(parsed.days) >= 1 && Number(parsed.days) <= 31 ? Number(parsed.days) : base.days,
      mode: ['vorbehalt', 'percent', 'notice'].includes(parsed.mode) ? parsed.mode : 'vorbehalt',
      customPct: Number.isFinite(Number(parsed.customPct)) ? Math.max(1, Math.min(100, Math.round(Number(parsed.customPct)))) : defect.defaultPct,
      tenantName: typeof parsed.tenantName === 'string' ? parsed.tenantName.slice(0, 120) : '',
      tenantStreet: typeof parsed.tenantStreet === 'string' ? parsed.tenantStreet.slice(0, 120) : '',
      tenantCity: typeof parsed.tenantCity === 'string' ? parsed.tenantCity.slice(0, 120) : '',
      landlordName: typeof parsed.landlordName === 'string' ? parsed.landlordName.slice(0, 120) : '',
      landlordStreet: typeof parsed.landlordStreet === 'string' ? parsed.landlordStreet.slice(0, 120) : '',
      landlordCity: typeof parsed.landlordCity === 'string' ? parsed.landlordCity.slice(0, 120) : '',
      unitInfo: typeof parsed.unitInfo === 'string' ? parsed.unitInfo.slice(0, 120) : '',
      sinceDate: typeof parsed.sinceDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.sinceDate) ? parsed.sinceDate : base.sinceDate,
      deadlineDays: ['3', '7', '14', '21'].includes(String(parsed.deadlineDays)) ? String(parsed.deadlineDays) : String(defect.deadline),
      defectDesc: typeof parsed.defectDesc === 'string' && parsed.defectDesc.trim() ? parsed.defectDesc.slice(0, 1200) : defect.de.template,
      descEdited: Boolean(parsed.descEdited)
    };
  } catch {
    return base;
  }
}

function saveState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
}

let state = loadState();
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}

el('version').textContent = RELEASE + ' · Beta';
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function currentDefect() {
  return DEFECTS.find(d => d.id === state.defectId) || DEFECTS[0];
}

function formatEuro(amount, lang, decimals = 0) {
  const num = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num) + ' €';
  } catch {
    return num.toFixed(decimals) + ' €';
  }
}

function formatDateDE(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return 'DD.MM.JJJJ';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

function addDaysISO(baseIso, offsetDays) {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(baseIso) ? new Date(baseIso + 'T12:00:00') : new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function extractCity(cityLine) {
  const clean = (cityLine || '').trim();
  if (!clean) return 'Ort';
  return clean.replace(/^\d{5}\s*/, '').trim() || clean;
}

function renderDefectGrid() {
  const lang = currentLang();
  const grid = el('defectGrid');
  grid.replaceChildren();
  for (const defect of DEFECTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'defect-card';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(defect.id === state.defectId));
    btn.dataset.defect = defect.id;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('defect-icon');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', defect.icon);
    svg.appendChild(path);

    const wrap = document.createElement('span');
    wrap.className = 'defect-text';
    const title = document.createElement('span');
    title.className = 'defect-title';
    title.textContent = defect[lang].title;
    const pct = document.createElement('span');
    pct.className = 'defect-pct';
    pct.dir = 'ltr';
    pct.textContent = `${defect.minPct}–${defect.maxPct} %`;
    wrap.append(title, pct);

    btn.append(svg, wrap);
    btn.onclick = () => {
      state.defectId = defect.id;
      state.customPct = defect.defaultPct;
      state.deadlineDays = String(defect.deadline);
      if (!state.descEdited) {
        state.defectDesc = defect.de.template;
      }
      saveState();
      syncInputsFromState();
      renderDefectGrid();
      renderOutputs();
    };
    grid.appendChild(btn);
  }
}

function buildLetterParts() {
  const defect = currentDefect();
  const tName = state.tenantName.trim() || '[Vor- und Nachname]';
  const tStreet = state.tenantStreet.trim() || '[Straße und Hausnummer]';
  const tCity = state.tenantCity.trim() || '[PLZ Ort]';
  const lName = state.landlordName.trim() || '[Vermieter / Hausverwaltung]';
  const lStreet = state.landlordStreet.trim() || '[Straße und Hausnummer]';
  const lCity = state.landlordCity.trim() || '[PLZ Ort]';
  const unit = state.unitInfo.trim() || '[Wohnung / Etage]';

  const today = todayISO();
  const todayStr = formatDateDE(today);
  const sinceStr = formatDateDE(state.sinceDate);
  const deadlineDaysNum = Number(state.deadlineDays) || defect.deadline;
  const deadlineDateStr = formatDateDE(addDaysISO(today, deadlineDaysNum));
  const cityOnly = extractCity(state.tenantCity);

  const returnLine = `${tName} · ${tStreet} · ${tCity}`;
  const recipientBlock = `${lName}\n${lStreet}\n${lCity}`;
  const dateLine = `${cityOnly}, den ${todayStr}`;
  const subject = `Mängelanzeige gemäß § 536c BGB – Mietwohnung ${tStreet}, ${unit} – ${defect.de.subject}`;

  const desc = state.defectDesc.trim() || defect.de.template;
  const urgentSentence = deadlineDaysNum <= 3
    ? `Aufgrund der Dringlichkeit bitte ich um umgehende Beseitigung bis spätestens zum ${deadlineDateStr} (${deadlineDaysNum} Tage).`
    : `Ich bitte Sie, diesen Mangel fachgerecht bis spätestens zum ${deadlineDateStr} (${deadlineDaysNum} Tage ab Zugang dieses Schreibens) zu beseitigen.`;

  let clause = '';
  if (state.mode === 'vorbehalt') {
    clause = `Bis zur vollständigen Beseitigung des Mangels behalte ich mir mein gesetzliches Recht auf Mietminderung gemäß § 536 BGB ausdrücklich vor. Alle weiteren Mietzahlungen erfolgen insoweit unter dem Vorbehalt der Rückforderung gemäß § 814 BGB.`;
  } else if (state.mode === 'percent') {
    const pct = Math.max(1, Math.min(100, Math.round(Number(state.customPct) || defect.defaultPct)));
    const monthlyEuro = formatEuro((state.warmmiete * pct) / 100, 'de', 2);
    clause = `Gemäß § 536 BGB ist die Miete ab Anzeige bzw. Eintritt des Mangels kraft Gesetzes gemindert. In Anlehnung an die einschlägige Rechtsprechung setze ich für die Dauer der Beeinträchtigung eine Minderung von ${pct} % der Bruttomiete (entspricht ca. ${monthlyEuro} monatlich) an bzw. leiste Zahlungen unter Vorbehalt der Verrechnung.`;
  } else {
    clause = `Bitte bestätigen Sie mir den Eingang dieser Mängelanzeige sowie einen Terminvorschlag zur Besichtigung bzw. Mangelbeseitigung kurzfristig schriftlich.`;
  }

  const body = [
    `Sehr geehrte Damen und Herren,`,
    `hiermit zeige ich Ihnen gemäß § 536c BGB folgenden Mangel in der von mir gemieteten Wohnung (${tStreet}, ${unit}, ${tCity}) an:`,
    `Festgestellt seit: ${sinceStr}\n${desc}`,
    urgentSentence,
    clause,
    state.mode === 'notice'
      ? `Sollte der Mangel nicht fristgerecht behoben werden, behalte ich mir weitere gesetzliche Rechte (einschließlich Mietminderung nach § 536 BGB und Selbstvornahme nach § 536a Abs. 2 BGB) ausdrücklich vor.`
      : `Bitte teilen Sie mir zur Abstimmung des Handwerkertermins kurzfristig mögliche Termine schriftlich mit. Sollte die Frist fruchtlos verstreichen, behalte ich mir weitere Rechte nach § 536a BGB vor.`,
    `Mit freundlichen Grüßen\n\n\n${tName}`
  ].join('\n\n');

  const fullText = [
    returnLine,
    '',
    recipientBlock,
    '',
    dateLine,
    '',
    subject,
    '',
    body
  ].join('\n');

  return { returnLine, recipientBlock, dateLine, subject, body, fullText };
}

function renderOutputs() {
  const lang = currentLang();
  const t = messages[lang];
  const defect = currentDefect();
  const rent = Math.max(0, Number(state.warmmiete) || 0);
  const days = Math.max(1, Math.min(31, Number(state.days) || 30));

  const minMonth = (rent * defect.minPct) / 100;
  const maxMonth = (rent * defect.maxPct) / 100;
  const minProrated = (minMonth * days) / 30;
  const maxProrated = (maxMonth * days) / 30;

  el('rangePct').textContent = `${defect.minPct} % – ${defect.maxPct} %`;
  el('rangeMonthly').textContent = `${formatEuro(minMonth, lang)} – ${formatEuro(maxMonth, lang)}`;
  el('rangeProrated').textContent = `${formatEuro(minProrated, lang, 2)} – ${formatEuro(maxProrated, lang, 2)}`;
  el('dailyLabel').textContent = t.resultDailyLabel.replace('{days}', String(days));
  el('courtNote').textContent = defect[lang].court;
  el('recommendedDeadline').textContent = `${defect.deadline} ${t.daysUnit}` + (defect.urgent ? ` (${t.urgentTag})` : '');

  for (const btn of document.querySelectorAll('#modeGroup .seg-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
  }
  const pctWrap = el('customPctWrap');
  pctWrap.hidden = state.mode !== 'percent';
  const pct = Math.max(1, Math.min(100, Math.round(Number(state.customPct) || defect.defaultPct)));
  el('customPctEuro').textContent = formatEuro((rent * pct) / 100, lang, 2) + (lang === 'de' ? ' / Monat' : ' / mo');

  el('modeHint').textContent =
    state.mode === 'vorbehalt' ? t.modeHintVorbehalt :
    state.mode === 'percent' ? t.modeHintPercent : t.modeHintNotice;

  const parts = buildLetterParts();
  el('dinReturn').textContent = parts.returnLine;
  el('dinRecipient').textContent = parts.recipientBlock;
  el('dinDate').textContent = parts.dateLine;
  el('dinSubject').textContent = parts.subject;
  el('dinBody').textContent = parts.body;
}

function syncInputsFromState() {
  el('warmmiete').value = String(state.warmmiete);
  el('days').value = String(state.days);
  el('customPct').value = String(state.customPct);
  el('tenantName').value = state.tenantName;
  el('tenantStreet').value = state.tenantStreet;
  el('tenantCity').value = state.tenantCity;
  el('landlordName').value = state.landlordName;
  el('landlordStreet').value = state.landlordStreet;
  el('landlordCity').value = state.landlordCity;
  el('unitInfo').value = state.unitInfo;
  el('sinceDate').value = state.sinceDate;
  el('deadlineDays').value = state.deadlineDays;
  el('defectDesc').value = state.defectDesc;
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appName;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'de-mietminderung', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderDefectGrid();
  renderOutputs();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

el('warmmiete').addEventListener('input', e => {
  const val = Number(e.target.value);
  state.warmmiete = Number.isFinite(val) && val >= 0 ? Math.min(50000, val) : 0;
  saveState();
  renderOutputs();
});

el('days').addEventListener('input', e => {
  const val = Math.round(Number(e.target.value));
  state.days = Number.isFinite(val) ? Math.max(1, Math.min(31, val)) : 30;
  saveState();
  renderOutputs();
});

el('customPct').addEventListener('input', e => {
  const val = Math.round(Number(e.target.value));
  state.customPct = Number.isFinite(val) ? Math.max(1, Math.min(100, val)) : 1;
  saveState();
  renderOutputs();
});

for (const btn of document.querySelectorAll('#modeGroup .seg-btn')) {
  btn.onclick = () => {
    state.mode = btn.dataset.mode;
    saveState();
    renderOutputs();
  };
}

for (const id of ['tenantName', 'tenantStreet', 'tenantCity', 'landlordName', 'landlordStreet', 'landlordCity', 'unitInfo', 'sinceDate', 'deadlineDays']) {
  const node = el(id);
  const evt = node.tagName === 'SELECT' || node.type === 'date' ? 'change' : 'input';
  node.addEventListener(evt, e => {
    state[id] = e.target.value;
    saveState();
    renderOutputs();
  });
}

el('defectDesc').addEventListener('input', e => {
  state.defectDesc = e.target.value;
  state.descEdited = true;
  saveState();
  renderOutputs();
});

el('useTemplateDesc').onclick = () => {
  const defect = currentDefect();
  state.defectDesc = defect.de.template;
  state.descEdited = false;
  el('defectDesc').value = state.defectDesc;
  saveState();
  renderOutputs();
  showToast(messages[currentLang()].templateRestoredToast);
};

el('fillExample').onclick = () => {
  const defect = currentDefect();
  state = {
    ...state,
    warmmiete: 1250,
    days: 30,
    tenantName: 'Max Mustermann',
    tenantStreet: 'Musterstraße 12',
    tenantCity: '10115 Berlin',
    landlordName: 'Hausverwaltung Beispiel GmbH',
    landlordStreet: 'Verwaltungsweg 8',
    landlordCity: '10117 Berlin',
    unitInfo: '3. OG links / Whg. 12',
    sinceDate: todayISO(),
    deadlineDays: String(defect.deadline),
    defectDesc: defect.de.template,
    descEdited: false
  };
  saveState();
  syncInputsFromState();
  renderOutputs();
  showToast(messages[currentLang()].exampleLoadedToast);
};

function resetAllInputs() {
  undoSnapshot = { ...state };
  state = defaultState();
  saveState();
  syncInputsFromState();
  renderDefectGrid();
  renderOutputs();
  const t = messages[currentLang()];
  showToast(t.resetDoneToast, 4500, () => {
    if (!undoSnapshot) return;
    state = undoSnapshot;
    undoSnapshot = null;
    saveState();
    syncInputsFromState();
    renderDefectGrid();
    renderOutputs();
    showToast(messages[currentLang()].restoredToast);
  });
}

el('resetForm').onclick = resetAllInputs;
el('errorReset').onclick = () => {
  el('errorBanner').hidden = true;
  resetAllInputs();
};

el('copyLetter').onclick = async () => {
  const t = messages[currentLang()];
  const text = buildLetterParts().fullText;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copiedToast);
      return;
    } catch {}
  }
  try {
    const range = document.createRange();
    range.selectNodeContents(el('letterSheet'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    const ok = document.execCommand('copy');
    sel.removeAllRanges();
    showToast(ok ? t.copiedToast : t.copyFailedToast);
  } catch {
    showToast(t.copyFailedToast);
  }
};

el('downloadTxt').onclick = () => {
  const text = buildLetterParts().fullText;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.download = `Maengelanzeige-${todayISO()}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

el('printLetter').onclick = () => {
  window.print();
};

el('shareBtn').onclick = async () => {
  const lang = currentLang();
  const t = messages[lang];
  const defect = currentDefect();
  const shareUrl = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/de-mietminderung/'
    : location.origin + location.pathname;
  // Privacy: share ONLY defect category reference range + public URL, never personal address/rent.
  const summary = lang === 'de'
    ? `Mängelanzeige & Mietminderung (DE): ${defect.de.title} — Richtwert ${defect.minPct}–${defect.maxPct} % (BGB §§ 536, 536c)`
    : `Germany Rent Defect Notice (DE): ${defect.en.title} — typical range ${defect.minPct}–${defect.maxPct}% (BGB §§ 536, 536c)`;
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.appName, text: summary, url: shareUrl });
      showToast(t.sharedToast);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(`${summary}\n${shareUrl}`);
      showToast(t.sharedToast);
      return;
    } catch {}
  }
  showToast(t.copyFailedToast);
};

syncInputsFromState();
translate();
