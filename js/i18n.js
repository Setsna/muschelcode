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

    // Startbildschirm-Links + Infoseite (Etappe 6)
    'start.info': 'Für Eltern & Lehrkräfte',
    'link.lernlagune': 'Zur Lernlagune',
    'info.title': 'Für Eltern & Lehrkräfte',
    'info.whatTitle': 'Was ist das?',
    'info.what': 'Muschelcode ist ein kostenloses Programmier-Rätselspiel für Kinder der Klassen 2 bis 4. Die Kinder legen Befehlskarten (vor, links drehen, rechts drehen, Muschel aufheben) und schicken damit einen Tauchroboter durchs Riff. Es gibt 26 Level in drei Welten: Befehle der Reihe nach, Wiederholen und eigener Baustein. Alle Level sind von Anfang an offen. Die App läuft im Browser und braucht keine Anmeldung.',
    'info.learnTitle': 'Was lernen die Kinder?',
    'info.learn': 'Eine Aufgabe in kleine Schritte zerlegen, Wiederholungen erkennen und kürzer schreiben, Fehler finden und verbessern (zwei Level starten absichtlich mit einem fehlerhaften Programm). Dazu räumliches Denken: Der Roboter dreht sich aus seiner eigenen Sicht. Schaut er nach unten, ist sein „links“ im Bild rechts. Bezug zum Lehrplan Mathematik Thüringen (Grundschule), Bereich Raumvorstellung: sich im Raum und auf Plänen orientieren, Wege beschreiben und nachvollziehen; in Klasse 4 Bewegungen in der Vorstellung vorhersagen.',
    'info.tipsTitle': 'Tipps für den Unterricht',
    'info.tips': 'Welt 1 gemeinsam beginnen und Level 1-5 besprechen: Wo ist links, wenn der Roboter nach unten schaut? Die Flossen helfen: links rot, rechts blau, wie die Karten. Vor dem Start den Weg mit dem Finger zeigen lassen. Der Schritt-Knopf hilft beim Fehlersuchen. Welt 3 ist knifflig und eher etwas für schnelle Kinder oder Klasse 4. Es wird nichts gespeichert: Die Kinder merken sich die Levelnummer (zum Beispiel 2-4) für das nächste Mal.',
    'info.privacyTitle': 'Datenschutz in Kürze',
    'info.privacy': 'Die App merkt sich nichts: keine Namen, keinen Spielstand, keine Cookies. Wer die Seite neu lädt, fängt von vorne an. Es werden keine anderen Dienste geladen; die Seite liegt bei GitHub Pages.',
    'info.sourcesTitle': 'Woher kommt was?',
    'info.src.images': 'Roboter, Muschel, Felsen und Hintergrund: mit KI erzeugt (ChatGPT von OpenAI) und nachbearbeitet',
    'info.src.font': 'Schrift: Andika von SIL International (SIL Open Font License)',
    'info.src.own': 'Spielidee, Level, Prüfprogramme und alles Übrige: für dieses Projekt selbst gestaltet und programmiert. Jedes Level wurde von einem Prüfprogramm gelöst.',
    'info.link.privacy': 'Datenschutzerklärung',
    'info.link.imprint': 'Impressum',
    'info.link.licenses': 'Alle Lizenzen',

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

    'spielfeld.beschreibung': 'Spielfeld, {b} mal {h} Felder. Der Roboter steht in Spalte {x}, Zeile {y} und schaut nach {blick}. Muscheln: {muscheln}. Felsen: {felsen}.',
    'feld.pos': 'Spalte {x}, Zeile {y}',
    'feld.keine': 'keine mehr',
    'blick.oben': 'oben',
    'blick.rechts': 'rechts',
    'blick.unten': 'unten',
    'blick.links': 'links',
    'spiel.palette': 'Befehle',
    'spiel.programm': 'Dein Programm',
    'spiel.zaehler': '({n} von {max} Karten)',
    'spiel.anleitung': 'Tippe auf die Befehle. So baust du ein Programm für den Roboter.',
    'spiel.bereit': 'Tippe auf Start, dann fährt der Roboter los. Eine Karte im Programm antippen = Karte weg.',
    'spiel.voll': 'Mehr Karten passen nicht in dieses Programm.',
    'spiel.keineKarten': 'Lege zuerst Karten in dein Programm.',
    'spiel.laeuft': 'Der Roboter fährt …',
    'spiel.gestoppt': 'Gestoppt. Der Roboter steht wieder am Start.',
    'spiel.schrittInfo': 'Schritt {nr}: {befehl}',
    'karte.entfernen': 'Karte {nr}: {befehl}. Antippen zum Entfernen',
    'tipp.label': 'Tipp:',
    'tipp.mehr': 'Mehr Hilfe? Tippe nochmal auf „Tipp“.',
    'tipp.anfang': 'So fängt es an:',
    'tipp.baustein': 'So sieht dein Baustein aus:',
    'start.schritt1': 'Befehle antippen',
    'start.schritt2': 'Start drücken',
    'start.schritt3': 'Fehler finden, verbessern',
    'fehler.mitHinweis': '{fehler} Verbessere dein Programm und tippe wieder auf Start.',
    'erfolg.titel': 'Geschafft!',
    'erfolg.kuerzer': 'Alle Muscheln eingesammelt. Geht es auch mit weniger Karten? Probier es aus!',
    'erfolg.kuerzest': 'Alle Muscheln eingesammelt, mit so wenig Karten wie möglich. Super!',
    'erfolg.gut': 'Alle Muscheln eingesammelt. Super programmiert!',

    // Wiederholung (Etappe 3)
    'wdh.anzahl': '{n}×',
    'wdh.runde': '{r} von {von}',
    'wdh.aria': 'Wie oft? Jetzt {n}-mal. Antippen ändert die Zahl.',
    'kasten.entfernen': 'Kasten mit allen Karten darin entfernen',
    'platz.aktiv': 'Hier kommen neue Karten hin',
    'platz.waehlen': 'Neue Karten hierhin legen',
    'spiel.anleitungWdh': 'Mit „wiederhole“ legst du einen Kasten ins Programm. Was im Kasten liegt, macht der Roboter mehrmals.',
    'spiel.kastenNeu': 'Neue Karten landen jetzt im Kasten. Tippe auf das + im Programm, um draußen weiterzumachen.',
    'spiel.zielProgramm': 'Neue Karten landen jetzt im Programm.',
    'spiel.zielWdh': 'Neue Karten landen jetzt im Kasten.',
    'spiel.zielBaustein': 'Neue Karten landen jetzt in deinem Baustein.',
    'spiel.fehlersuche': 'Fehlersuche! Dieses Programm hat einen Fehler. Starte es, schau genau hin und repariere es.',
    'erfolg.repariert': 'Repariert! Du hast den Fehler gefunden. Super!',
    'level.fehlersuche': 'Fehlersuche',
    'spiel.bausteinTitel': 'Mein Baustein',
    'spiel.anleitungBaustein': 'Bau in der Leiste „Mein Baustein“ deinen eigenen Befehl. Die Karte „Baustein“ im Programm führt ihn aus.',
    'spiel.bausteinLeer': 'Dein Baustein ist noch leer. Tippe auf das + bei „Mein Baustein“ und lege dort Karten hinein.',
    'spiel.schrittInfoBaustein': 'Schritt {nr}: {befehl} (im Baustein)',
    'spiel.schrittInfoBausteinRunde': 'Schritt {nr}: {befehl} (im Baustein, Runde {r} von {von})',
    'spiel.anzahl': 'Die Wiederholung läuft jetzt {n}-mal.',
    'spiel.schrittInfoRunde': 'Schritt {nr}: {befehl} (Runde {r} von {von})',

    'befehl.vor': 'vor',
    'befehl.links': 'links drehen',
    'befehl.rechts': 'rechts drehen',
    'befehl.aufheben': 'Muschel auf\u00ADheben',
    'befehl.wdh': 'wieder\u00ADhole', // \u00AD = weiche Trennstelle für die schmale Karte
    'befehl.baustein': 'Bau\u00ADstein',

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

    // Start screen links + info page (stage 6)
    'start.info': 'For parents & teachers',
    'link.lernlagune': 'To the Lernlagune',
    'info.title': 'For parents & teachers',
    'info.whatTitle': 'What is this?',
    'info.what': 'Seashell Code is a free coding puzzle game for children in Years 2 to 4. The children lay command cards (forward, turn left, turn right, pick up shell) and send a diving robot through the reef. There are 26 levels in three worlds: commands in order, repeating and your own building block. All levels are open from the start. The app runs in the browser and needs no login.',
    'info.learnTitle': 'What do the children learn?',
    'info.learn': 'Breaking a task into small steps, spotting repetitions and writing them more briefly, finding and fixing mistakes (two levels deliberately start with a faulty programme). Plus spatial thinking: the robot turns from its own point of view. If it is facing down, its “left” is on the right of the screen. Link to the Thuringia maths curriculum (primary), spatial sense: finding your way in space and on plans, describing and following routes; in Year 4, predicting movements in your head.',
    'info.tipsTitle': 'Tips for the classroom',
    'info.tips': 'Start World 1 together and talk about level 1-5: where is left when the robot is facing down? The flippers help: left red, right blue, like the cards. Let children trace the path with a finger before pressing Start. The Step button helps with finding mistakes. World 3 is tricky and best for fast learners or Year 4. Nothing is saved: children remember their level number (for example 2-4) for next time.',
    'info.privacyTitle': 'Privacy in brief',
    'info.privacy': 'The app does not remember anything: no names, no progress, no cookies. Reloading the page starts everything again. No other services are loaded; the page is hosted on GitHub Pages.',
    'info.sourcesTitle': 'Where does everything come from?',
    'info.src.images': 'Robot, shell, rocks and background: generated with AI (ChatGPT by OpenAI) and edited',
    'info.src.font': 'Font: Andika by SIL International (SIL Open Font License)',
    'info.src.own': 'Game idea, levels, checking programs and everything else: designed and written for this project. Every level has been solved by a checking program.',
    'info.link.privacy': 'Privacy policy (German, with English summary)',
    'info.link.imprint': 'Legal notice (German, with English summary)',
    'info.link.licenses': 'All licences',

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

    'spielfeld.beschreibung': 'Game board, {b} by {h} squares. The robot is in column {x}, row {y} and faces {blick}. Shells: {muscheln}. Rocks: {felsen}.',
    'feld.pos': 'column {x}, row {y}',
    'feld.keine': 'none left',
    'blick.oben': 'up',
    'blick.rechts': 'right',
    'blick.unten': 'down',
    'blick.links': 'left',
    'spiel.palette': 'Commands',
    'spiel.programm': 'Your programme',
    'spiel.zaehler': '({n} of {max} cards)',
    'spiel.anleitung': 'Tap the commands. This is how you build a programme for the robot.',
    'spiel.bereit': 'Tap Start and the robot sets off. Tap a card in the programme to remove it.',
    'spiel.voll': 'No more cards fit into this programme.',
    'spiel.keineKarten': 'Put some cards into your programme first.',
    'spiel.laeuft': 'The robot is moving …',
    'spiel.gestoppt': 'Stopped. The robot is back at the start.',
    'spiel.schrittInfo': 'Step {nr}: {befehl}',
    'karte.entfernen': 'Card {nr}: {befehl}. Tap to remove',
    'tipp.label': 'Hint:',
    'tipp.mehr': 'Need more help? Tap “Hint” again.',
    'tipp.anfang': 'This is how it starts:',
    'tipp.baustein': 'This is what your building block looks like:',
    'start.schritt1': 'Tap the commands',
    'start.schritt2': 'Press Start',
    'start.schritt3': 'Find mistakes, fix them',
    'fehler.mitHinweis': '{fehler} Improve your programme and tap Start again.',
    'erfolg.titel': 'Well done!',
    'erfolg.kuerzer': 'All the shells are collected. Can you do it with fewer cards? Give it a try!',
    'erfolg.kuerzest': 'All the shells are collected, with as few cards as possible. Brilliant!',
    'erfolg.gut': 'All the shells are collected. Great programming!',

    // Repetition (stage 3)
    'wdh.anzahl': '{n}×',
    'wdh.runde': '{r} of {von}',
    'wdh.aria': 'How many times? Now {n} times. Tap to change the number.',
    'kasten.entfernen': 'Remove the box with all the cards in it',
    'platz.aktiv': 'New cards go here',
    'platz.waehlen': 'Put new cards here',
    'spiel.anleitungWdh': 'Use “repeat” to put a box into the programme. The robot does whatever is in the box several times.',
    'spiel.kastenNeu': 'New cards now go into the box. Tap the + in the programme to carry on outside it.',
    'spiel.zielProgramm': 'New cards now go into the programme.',
    'spiel.zielWdh': 'New cards now go into the box.',
    'spiel.zielBaustein': 'New cards now go into your building block.',
    'spiel.fehlersuche': 'Bug hunt! This programme has a mistake. Start it, watch closely and fix it.',
    'erfolg.repariert': 'Fixed! You found the mistake. Brilliant!',
    'level.fehlersuche': 'bug hunt',
    'spiel.bausteinTitel': 'My building block',
    'spiel.anleitungBaustein': 'Build your own command in the “My building block” row. The “building block” card in the programme runs it.',
    'spiel.bausteinLeer': 'Your building block is still empty. Tap the + next to “My building block” and put cards in it.',
    'spiel.schrittInfoBaustein': 'Step {nr}: {befehl} (in the building block)',
    'spiel.schrittInfoBausteinRunde': 'Step {nr}: {befehl} (in the building block, round {r} of {von})',
    'spiel.anzahl': 'The repetition now runs {n} times.',
    'spiel.schrittInfoRunde': 'Step {nr}: {befehl} (round {r} of {von})',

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
