// Alle Texte der App, Deutsch und Englisch (britisch).
// Vorlage: docs/TEXTE-DE-EN.md – Änderungen zuerst dort, dann hier.
// Sprache wird NICHT gespeichert. Start: Deutsch, optional ?lang=en.

const TEXTS = {
  de: {
    'app.name': 'Muschelcode',
    'app.tagline': 'Programmiere den Tauchroboter!',
    'btn.lang': 'English',
    'btn.lang.aria': 'Switch to English',
    'start.ladefehler': 'Die Level konnten nicht geladen werden. Bitte die Seite neu laden.',

    'welt.1': 'Welt 1: Flachwasser',
    'welt.2': 'Welt 2: Seegraswiese',
    'welt.3': 'Welt 3: Tiefsee',
    'welt.1.konzept': 'Befehle der Reihe nach',
    'welt.2.konzept': 'Wiederholen',
    'welt.3.konzept': 'Eigener Baustein',
    'level.aria': 'Level {id}',
    'level.aria.geloest': 'Level {id}, geschafft',
    'level.titel': 'Level {id}',

    'btn.overview': 'Übersicht',
    'btn.toOverview': 'Zur Übersicht',
    'btn.start': 'Start',
    'btn.stop': 'Stopp',
    'btn.step': 'Schritt',
    'btn.clear': 'Leeren',
    'btn.hint': 'Tipp',
    'btn.next': 'Nächstes Level',
    'btn.again': 'Nochmal',

    'spielfeld.aria': 'Spielfeld mit Tauchroboter, Muscheln und Felsen',
    'spiel.palette': 'Befehle',
    'spiel.programm': 'Dein Programm',
    'spiel.zaehler': '({n} von {max} Karten)',
    'spiel.programmLeer': 'Noch leer.',
    'spiel.anleitung': 'Tippe auf die Befehle. So baust du ein Programm für den Roboter.',
    'spiel.bereit': 'Tippe auf Start, dann fährt der Roboter los. Eine Karte im Programm antippen = Karte weg.',
    'spiel.voll': 'Mehr Karten passen nicht in dieses Programm.',
    'spiel.keineKarten': 'Lege zuerst Karten in dein Programm.',
    'spiel.laeuft': 'Der Roboter fährt …',
    'spiel.gestoppt': 'Gestoppt. Der Roboter steht wieder am Start.',
    'spiel.schrittInfo': 'Schritt {nr}: {befehl}',
    'karte.entfernen': 'Karte {nr}: {befehl}. Antippen zum Entfernen',
    'tipp.label': 'Tipp:',
    'fehler.mitHinweis': '{fehler} Verbessere dein Programm und tippe wieder auf Start.',
    'erfolg.titel': 'Geschafft!',
    'erfolg.kuerzer': 'Alle Muscheln eingesammelt. Geht es auch mit weniger Karten? Probier es aus!',
    'erfolg.kuerzest': 'Alle Muscheln eingesammelt, mit so wenig Karten wie möglich. Super!',

    'befehl.vor': 'vor',
    'befehl.links': 'links drehen',
    'befehl.rechts': 'rechts drehen',
    'befehl.aufheben': 'Muschel aufheben',
    'befehl.wdh': 'wiederhole',
    'befehl.baustein': 'Baustein',

    'ergebnis.geschafft': 'Geschafft! Alle Muscheln sind eingesammelt.',
    'fehler.fels': 'Autsch, da ist ein Felsen im Weg!',
    'fehler.rand': 'Hoppla, da hört das Riff auf!',
    'fehler.keineMuschel': 'Hier liegt keine Muschel.',
    'fehler.nichtFertig': 'Das Programm ist zu Ende, aber es fehlen noch Muscheln.',
    'fehler.zuLang': 'Der Roboter ist müde: Das Programm läuft zu lange.',
    'fehler.bausteinImBaustein': 'Ein Baustein darf sich nicht selbst benutzen.',
  },
  en: {
    'app.name': 'Seashell Code', // nicht „Shell Code“: „shellcode“ ist ein Begriff für Schadcode
    'app.tagline': 'Programme the diving robot!',
    'btn.lang': 'Deutsch',
    'btn.lang.aria': 'Auf Deutsch umschalten',
    'start.ladefehler': 'The levels could not be loaded. Please reload the page.',

    'welt.1': 'World 1: Shallow Water',
    'welt.2': 'World 2: Seagrass Meadow',
    'welt.3': 'World 3: Deep Sea',
    'welt.1.konzept': 'Commands in order',
    'welt.2.konzept': 'Repeating',
    'welt.3.konzept': 'Your own building block',
    'level.aria': 'Level {id}',
    'level.aria.geloest': 'Level {id}, solved',
    'level.titel': 'Level {id}',

    'btn.overview': 'Overview',
    'btn.toOverview': 'To the overview',
    'btn.start': 'Start',
    'btn.stop': 'Stop',
    'btn.step': 'Step',
    'btn.clear': 'Clear',
    'btn.hint': 'Hint',
    'btn.next': 'Next level',
    'btn.again': 'Try again',

    'spielfeld.aria': 'Game board with diving robot, shells and rocks',
    'spiel.palette': 'Commands',
    'spiel.programm': 'Your programme',
    'spiel.zaehler': '({n} of {max} cards)',
    'spiel.programmLeer': 'Still empty.',
    'spiel.anleitung': 'Tap the commands. This is how you build a programme for the robot.',
    'spiel.bereit': 'Tap Start and the robot sets off. Tap a card in the programme to remove it.',
    'spiel.voll': 'No more cards fit into this programme.',
    'spiel.keineKarten': 'Put some cards into your programme first.',
    'spiel.laeuft': 'The robot is moving …',
    'spiel.gestoppt': 'Stopped. The robot is back at the start.',
    'spiel.schrittInfo': 'Step {nr}: {befehl}',
    'karte.entfernen': 'Card {nr}: {befehl}. Tap to remove',
    'tipp.label': 'Hint:',
    'fehler.mitHinweis': '{fehler} Improve your programme and tap Start again.',
    'erfolg.titel': 'Well done!',
    'erfolg.kuerzer': 'All the shells are collected. Can you do it with fewer cards? Give it a try!',
    'erfolg.kuerzest': 'All the shells are collected, with as few cards as possible. Brilliant!',

    'befehl.vor': 'forward',
    'befehl.links': 'turn left',
    'befehl.rechts': 'turn right',
    'befehl.aufheben': 'pick up shell',
    'befehl.wdh': 'repeat',
    'befehl.baustein': 'building block',

    'ergebnis.geschafft': 'Well done! All the shells are collected.',
    'fehler.fels': 'Ouch, there is a rock in the way!',
    'fehler.rand': 'Oops, the reef ends here!',
    'fehler.keineMuschel': 'There is no shell here.',
    'fehler.nichtFertig': 'The programme has finished, but some shells are still missing.',
    'fehler.zuLang': 'The robot is tired: the programme is running too long.',
    'fehler.bausteinImBaustein': 'A building block cannot use itself.',
  },
};

let lang = 'de';
const listeners = new Set();

export function initLang() {
  const p = new URLSearchParams(location.search).get('lang');
  if (p === 'en' || p === 'de') lang = p;
  document.documentElement.lang = lang;
}

export function getLang() { return lang; }

export function setLang(next) {
  if (next !== 'de' && next !== 'en') return;
  lang = next;
  document.documentElement.lang = lang;
  applyStatic();
  listeners.forEach((fn) => fn(lang));
}

export function toggleLang() { setLang(lang === 'de' ? 'en' : 'de'); }

export function onLangChange(fn) { listeners.add(fn); }

/** Text holen; {platzhalter} werden ersetzt. Fehlender Schlüssel → Schlüssel sichtbar (fällt im Test auf). */
export function t(key, params = {}) {
  let s = TEXTS[lang][key];
  if (s === undefined) {
    console.warn('[i18n] fehlt:', lang, key);
    s = key;
  }
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in params ? params[k] : `{${k}}`));
}

/** Alle Elemente mit data-i18n / data-i18n-aria neu beschriften */
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.title = t('app.name');
}

// Für Tests: alle Schlüssel beider Sprachen
export const _TEXTS = TEXTS;
