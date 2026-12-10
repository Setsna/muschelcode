// Muschelcode – schlichte UI-Symbole (Befehlskarten) und PLATZHALTER für Roboter, Muschel, Felsen.
// Die richtigen Bilder kommen in Etappe 5 (Canva bzw. Skill chatgpt-bilder).

const svg = (inhalt) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${inhalt}</svg>`;
const strich = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';

export const BEFEHL_SYMBOL = {
  vor: svg(`<path d="M12 20V5M6 10.5 12 4.5l6 6" ${strich}/>`),
  links: svg(`<path d="M16.5 20v-8a5 5 0 0 0-5-5H5.5M9.5 3 5.5 7l4 4" ${strich}/>`),
  rechts: svg(`<path d="M7.5 20v-8a5 5 0 0 1 5-5h6M14.5 3l4 4-4 4" ${strich}/>`),
  wdh: svg(`<path d="M16.5 3.5 20 7l-3.5 3.5M20 7H9.5A5.5 5.5 0 0 0 4 12.5M7.5 20.5 4 17l3.5-3.5M4 17h10.5a5.5 5.5 0 0 0 5.5-5.5" ${strich}/>`),
  baustein: svg(`<path d="M4 9h4a2.5 2.5 0 1 1 5 0h4v4a2.5 2.5 0 1 1 0 5v2H4z" ${strich}/>`),
  aufheben: svg(`<path d="M12 14V3.5M8 7.5l4-4 4 4M4.5 13.5a7.5 7.5 0 0 0 15 0" ${strich}/>`),
};

// Platzhalter-Roboter, schaut nach oben. Linke Flosse koralle, rechte Flosse türkis –
// dieselben Farben wie die Karten „links drehen“ / „rechts drehen“ (Hilfe beim relativen Drehen).
export const ROBOTER_SVG = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="M14 58 30 44v30z" fill="var(--links)" stroke="#0b3155" stroke-width="3" stroke-linejoin="round"/>
  <path d="M86 58 70 44v30z" fill="var(--rechts)" stroke="#0b3155" stroke-width="3" stroke-linejoin="round"/>
  <rect x="27" y="26" width="46" height="58" rx="20" fill="#f6c945" stroke="#0b3155" stroke-width="4"/>
  <circle cx="50" cy="44" r="12" fill="#bfe6f2" stroke="#0b3155" stroke-width="4"/>
  <circle cx="50" cy="41" r="4" fill="#0b3155"/>
  <path d="M50 6 41 20h18z" fill="#0b3155"/>
</svg>`;

export const MUSCHEL = '🐚'; // Platzhalter
export const FELS = '🪨'; // Platzhalter
