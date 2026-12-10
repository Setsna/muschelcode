// Muschelcode – Start der App: Sprache, Level-Übersicht, Navigation, Gestensperre.
// Nichts wird gespeichert (kein localStorage, keine Cookies). Neuladen = Neustart.
import { initLang, applyStatic, toggleLang, onLangChange, t } from './i18n.js?v=3';
import { ladeLevel } from './level.js?v=3';
import { Spiel } from './spiel.js?v=3';

initLang();
applyStatic();

const screens = {
  start: document.getElementById('screen-start'),
  spiel: document.getElementById('screen-spiel'),
  info: document.getElementById('screen-info'),
};
const homeBtn = document.querySelector('.topbar [data-action="home"]');
const titelEl = document.querySelector('[data-role="titel"]');
const weltenEl = document.querySelector('[data-role="welten"]');
const ladefehlerEl = document.querySelector('[data-role="ladefehler"]');
const erfolgEl = document.querySelector('[data-role="erfolg"]');

let levels = [];
let aktuell = null;
const geloest = new Set(); // nur im Arbeitsspeicher: weg beim Neuladen (A-04)

const spiel = new Spiel(screens.spiel, erfolgEl, {
  onGeloest: (id) => geloest.add(id),
  onWeiter: (id) => (id ? oeffneLevel(id) : zeigeStart()),
});

function zeigeScreen(name) {
  for (const [k, el] of Object.entries(screens)) el.hidden = k !== name;
  homeBtn.hidden = name === 'start';
  document.body.dataset.screen = name;
  schreibeTitel();
}

function schreibeTitel() {
  titelEl.textContent = document.body.dataset.screen === 'spiel' && aktuell
    ? t('level.titel', { id: aktuell.id })
    : t('app.name');
  // unsichtbare Hauptüberschrift im Spiel (Überschriften-Navigation mit Screenreader)
  if (aktuell) screens.spiel.querySelector('[data-role="spiel-titel"]').textContent = t('level.titel', { id: aktuell.id });
}

function zeigeStart() {
  spiel.verlasse();
  aktuell = null;
  zeichneUebersicht();
  zeigeScreen('start');
}

function oeffneLevel(id) {
  const i = levels.findIndex((l) => l.id === id);
  if (i < 0) return zeigeStart();
  aktuell = levels[i];
  zeigeScreen('spiel'); // erst sichtbar machen, damit das Spielfeld seine Größe messen kann
  spiel.oeffne(aktuell, levels[i + 1]?.id ?? null);
}

/** Level-Übersicht nach Welten. Alle Level sind offen. */
function zeichneUebersicht() {
  weltenEl.replaceChildren();
  for (const welt of [1, 2, 3]) {
    const inWelt = levels.filter((l) => l.welt === welt);
    if (inWelt.length === 0) continue;
    const box = document.createElement('section');
    box.className = 'welt';
    const h = document.createElement('h2');
    h.textContent = `${t(`welt.${welt}`)} · `;
    const konzept = document.createElement('span');
    konzept.className = 'welt-konzept';
    konzept.textContent = t(`welt.${welt}.konzept`);
    h.append(konzept);
    const grid = document.createElement('div');
    grid.className = 'level-grid';
    for (const l of inWelt) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'level-btn';
      b.classList.toggle('geloest', geloest.has(l.id));
      b.textContent = l.id;
      let aria = t(geloest.has(l.id) ? 'level.aria.geloest' : 'level.aria', { id: l.id });
      if (l.vorgabe) {
        // Fehlersuche-Level: kleine Lupe am Knopf
        b.classList.add('fehlersuche');
        b.insertAdjacentHTML('beforeend', '<svg class="lupe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="m15 15 5.5 5.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>');
        aria += `, ${t('level.fehlersuche')}`;
      }
      b.setAttribute('aria-label', aria);
      b.addEventListener('click', () => oeffneLevel(l.id));
      grid.append(b);
    }
    box.append(h, grid);
    weltenEl.append(box);
  }
}

document.querySelector('.topbar [data-action="lang"]').addEventListener('click', toggleLang);
homeBtn.addEventListener('click', zeigeStart);
document.querySelector('[data-action="info"]').addEventListener('click', () => {
  screens.info.querySelector('.info-scroll').scrollTop = 0;
  zeigeScreen('info');
});
onLangChange(() => { zeichneUebersicht(); schreibeTitel(); });

ladeLevel()
  .then((l) => {
    levels = l;
    zeichneUebersicht();
    // Direktlink für Lehrkräfte: ?level=1-2 (wird nicht gespeichert)
    const direkt = new URLSearchParams(location.search).get('level');
    if (direkt && levels.some((x) => x.id === direkt)) oeffneLevel(direkt);
  })
  .catch((err) => {
    console.error(err);
    ladefehlerEl.textContent = t('start.ladefehler');
    ladefehlerEl.hidden = false;
  });

// --- Gestensperre (Safari/iPadOS), übernommen aus dem Seepferdchen-Schach ---
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
}
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
document.addEventListener('selectstart', (e) => { if (!e.target.closest?.('.info')) e.preventDefault(); });
document.addEventListener('dragstart', (e) => e.preventDefault());
// Die Seite scrollt nie: Wischen wird überall abgefangen – außer mit einem Finger in Listen (.scroll-y)
document.addEventListener('touchmove', (e) => {
  if (e.touches.length === 1 && e.target.closest('.scroll-y')) return;
  e.preventDefault();
}, { passive: false });
