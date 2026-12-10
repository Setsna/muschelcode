// Muschelcode – schlichte UI-Symbole (Befehlskarten) und PLATZHALTER für Roboter, Muschel, Felsen.
// Die richtigen Bilder kommen in Etappe 5 (Canva bzw. Skill chatgpt-bilder).

const svg = (inhalt) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${inhalt}</svg>`;
const strich = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';

export const BEFEHL_SYMBOL = {
  vor: svg(`<path d="M12 20V5M6 10.5 12 4.5l6 6" ${strich}/>`),
  links: svg(`<path d="M16.5 20v-8a5 5 0 0 0-5-5H5.5M9.5 3 5.5 7l4 4" ${strich}/>`),
  rechts: svg(`<path d="M7.5 20v-8a5 5 0 0 1 5-5h6M14.5 3l4 4-4 4" ${strich}/>`),
  wdh: svg(`<path d="M16.5 3.5 20 7l-3.5 3.5M20 7H9.5A5.5 5.5 0 0 0 4 12.5M7.5 20.5 4 17l3.5-3.5M4 17h10.5a5.5 5.5 0 0 0 5.5-5.5" ${strich}/>`),
  baustein: svg(`<path d="M5 6h4a2.2 2.2 0 1 1 4.4 0H18v4.4a2.2 2.2 0 1 1 0 4.4V19h-4.6a2.2 2.2 0 1 0-4.4 0H5v-4.2a2.2 2.2 0 1 0 0-4.4z" ${strich}/>`), // Puzzleteil
  aufheben: svg(`<path d="M12 14V3.5M8 7.5l4-4 4 4M4.5 13.5a7.5 7.5 0 0 0 15 0" ${strich}/>`),
};

// Bilder (ChatGPT, siehe LICENSES.md), aufbereitet mit tools/bilder_aufbereiten.py.
// Der Roboter schaut im Bild nach oben; linke Flosse korallrot, rechte blau – wie die Karten
// „links drehen“ / „rechts drehen“ (Hilfe beim relativen Drehen).
export const BILD = {
  roboter: 'img/roboter.webp',
  jubel: 'img/roboter-jubel.webp',
  muschel: 'img/muschel.webp',
  felsen: ['img/fels-1.webp', 'img/fels-2.webp'],
};

/** <img> ohne Ziehen/Markieren (iPad). alt leer: Bilder sind Schmuck, das Spielfeld hat ein aria-label. */
export function bild(src, klasse = '') {
  const i = document.createElement('img');
  i.src = src;
  i.alt = '';
  i.draggable = false;
  i.decoding = 'async';
  if (klasse) i.className = klasse;
  return i;
}
