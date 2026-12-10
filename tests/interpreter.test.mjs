// Tests für js/interpreter.js, js/level.js und die Texte (TESTPLAN.md, „Automatisch“).
// Aufruf (im Ordner repo):  node --test   (findet tests/*.test.mjs selbst; „node --test tests/“ geht unter Node 24 nicht)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  ausfuehren, schritt, startZustand, drehe, kartenZahl, benutzteBefehle, RICHTUNGEN,
} from '../js/interpreter.js';
import { validiereLevel, validiereAlle } from '../js/level.js';
import { _TEXTS } from '../js/i18n.js';

// 5×5-Feld, Roboter unten Mitte schaut nach oben, Muschel 2 Felder davor, Felsen links daneben.
const L = {
  id: '1-9', welt: 1, breite: 5, hoehe: 5,
  start: { x: 2, y: 4, blick: 'oben' },
  muscheln: [{ x: 2, y: 2 }],
  felsen: [{ x: 1, y: 4 }],
  befehle: ['vor', 'links', 'rechts', 'aufheben', 'wdh', 'baustein'],
  maxKarten: 10,
  tipp: { de: 'x', en: 'x' },
};
const lauf = (haupt, baustein) => ausfuehren(L, { haupt, baustein });

test('vor bewegt in Blickrichtung (alle vier Richtungen)', () => {
  const z = { ...startZustand(L), x: 2, y: 2 };
  const ziel = { oben: [2, 1], rechts: [3, 2], unten: [2, 3], links: [1, 2] };
  for (const blick of RICHTUNGEN) {
    const r = schritt(L, { ...z, blick }, 'vor');
    assert.deepEqual([r.zustand.x, r.zustand.y], ziel[blick], blick);
  }
});

test('Drehen ist relativ: rechts = im Uhrzeigersinn, 4× rechts = wie vorher', () => {
  assert.equal(drehe('oben', 'rechts'), 'rechts');
  assert.equal(drehe('oben', 'links'), 'links');
  assert.equal(drehe('unten', 'links'), 'rechts'); // schaut nach unten: „links drehen“ zeigt nach rechts im Bild
  assert.equal(drehe('links', 'rechts'), 'oben');
  let b = 'unten';
  for (let i = 0; i < 4; i++) b = drehe(b, 'rechts');
  assert.equal(b, 'unten');
});

test('Geradeaus zur Muschel: geschafft', () => {
  const r = lauf(['vor', 'vor', 'aufheben']);
  assert.equal(r.geschafft, true);
  assert.equal(r.fehler, null);
  assert.equal(r.schritte.length, 3);
  assert.deepEqual(r.ende.muscheln, []);
});

test('Geschafft beendet sofort, restliche Karten laufen nicht', () => {
  const r = lauf(['vor', 'vor', 'aufheben', 'vor', 'vor', 'vor', 'vor']);
  assert.equal(r.geschafft, true);
  assert.equal(r.schritte.length, 3);
});

test('Rand: Fehler, Roboter bleibt stehen', () => {
  const r = lauf(['rechts', 'rechts', 'vor']); // schaut nach unten, steht in der untersten Reihe
  assert.equal(r.geschafft, false);
  assert.equal(r.fehler, 'rand');
  assert.deepEqual([r.ende.x, r.ende.y], [2, 4]);
  assert.equal(r.schritte.at(-1).fehler, 'rand');
  assert.deepEqual(r.schritte.at(-1).pfad, ['haupt', 2]);
});

test('Felsen: Fehler, Roboter bleibt davor stehen', () => {
  const r = lauf(['links', 'vor']);
  assert.equal(r.fehler, 'fels');
  assert.deepEqual([r.ende.x, r.ende.y], [2, 4]);
});

test('Aufheben ohne Muschel: Fehler', () => {
  assert.equal(lauf(['vor', 'aufheben']).fehler, 'keineMuschel');
});

test('Über die Muschel fahren ohne aufzuheben: nicht fertig', () => {
  const r = lauf(['vor', 'vor', 'vor']);
  assert.equal(r.fehler, 'nichtFertig');
  assert.deepEqual(r.ende.muscheln, ['2,2']);
});

test('Leeres Programm: nicht fertig, keine Schritte', () => {
  const r = lauf([]);
  assert.equal(r.fehler, 'nichtFertig');
  assert.equal(r.schritte.length, 0);
});

test('Mehrere Muscheln: erst alle eingesammelt = geschafft', () => {
  const L2 = { ...L, muscheln: [{ x: 2, y: 3 }, { x: 2, y: 1 }] };
  const halb = ausfuehren(L2, { haupt: ['vor', 'aufheben'] });
  assert.equal(halb.fehler, 'nichtFertig');
  const ganz = ausfuehren(L2, { haupt: ['vor', 'aufheben', 'vor', 'vor', 'aufheben'] });
  assert.equal(ganz.geschafft, true);
});

test('Wiederholung: 2× vor, Pfade zeigen auf die Karte in der Wiederholung', () => {
  const r = lauf([{ wdh: 2, befehle: ['vor'] }, 'aufheben']);
  assert.equal(r.geschafft, true);
  assert.deepEqual(r.schritte.map((s) => s.pfad), [['haupt', 0, 0], ['haupt', 0, 0], ['haupt', 1]]);
});

test('Verschachtelte Wiederholung', () => {
  // 2 × (2 × rechts) = 4 × rechts → schaut wieder nach oben
  const r = lauf([{ wdh: 2, befehle: [{ wdh: 2, befehle: ['rechts'] }] }, 'vor', 'vor', 'aufheben']);
  assert.equal(r.geschafft, true);
  assert.equal(r.schritte.length, 7);
});

test('Baustein: läuft bei jedem Aufruf, Schritte merken den Aufruf', () => {
  const r = lauf(['baustein', 'baustein', 'aufheben'], ['vor']);
  assert.equal(r.geschafft, true);
  assert.deepEqual(r.schritte[0].pfad, ['baustein', 0]);
  assert.deepEqual(r.schritte[0].aufruf, ['haupt', 0]);
  assert.deepEqual(r.schritte[1].aufruf, ['haupt', 1]);
  assert.equal(r.schritte[2].aufruf, undefined);
});

test('Baustein im Baustein: Fehler statt Endlosschleife', () => {
  const r = lauf(['baustein'], ['vor', 'baustein']);
  assert.equal(r.fehler, 'bausteinImBaustein');
});

test('Zu lange Programme werden abgebrochen', () => {
  const kreisel = { wdh: 9, befehle: [{ wdh: 9, befehle: [{ wdh: 9, befehle: ['links'] }] }] }; // 729 Drehungen
  const r = lauf([kreisel]);
  assert.equal(r.fehler, 'zuLang');
  assert.equal(r.schritte.length, 500);
});

test('Kartenzahl: Wiederholung zählt 1 + Inhalt, Baustein-Inhalt zählt mit', () => {
  assert.equal(kartenZahl({ haupt: ['vor', 'vor'] }), 2);
  assert.equal(kartenZahl({ haupt: [{ wdh: 3, befehle: ['vor', 'links'] }, 'aufheben'] }), 4);
  assert.equal(kartenZahl({ haupt: ['baustein', 'baustein'], baustein: ['vor', 'rechts'] }), 4);
});

test('Benutzte Befehle', () => {
  const s = benutzteBefehle({ haupt: [{ wdh: 2, befehle: ['vor'] }, 'baustein'], baustein: ['aufheben'] });
  assert.deepEqual([...s].sort(), ['aufheben', 'baustein', 'vor', 'wdh']);
});

test('Level-Prüfung findet Formfehler', () => {
  assert.deepEqual(validiereLevel(L), []);
  const kaputt = { ...L, start: { x: 1, y: 4, blick: 'nord' }, muscheln: [{ x: 9, y: 9 }] };
  const p = validiereLevel(kaputt);
  assert.ok(p.some((x) => x.includes('Felsen')), p.join('; '));
  assert.ok(p.some((x) => x.includes('blick')), p.join('; '));
  assert.ok(p.some((x) => x.includes('außerhalb')), p.join('; '));
});

test('data/level.json: alle Level formal in Ordnung, ids eindeutig', () => {
  const daten = JSON.parse(readFileSync(new URL('../data/level.json', import.meta.url), 'utf8'));
  assert.ok(daten.level.length > 0);
  assert.deepEqual(validiereAlle(daten.level), []);
});

test('Texte: jeder Schlüssel in DE und EN, nichts leer', () => {
  const de = Object.keys(_TEXTS.de).sort();
  const en = Object.keys(_TEXTS.en).sort();
  assert.deepEqual(de, en);
  for (const lang of ['de', 'en']) {
    for (const [k, v] of Object.entries(_TEXTS[lang])) assert.ok(v.trim(), `${lang}: ${k} leer`);
  }
});

test('Texte: jeder in index.html und js/ benutzte Schlüssel existiert', async () => {
  const { readdirSync } = await import('node:fs');
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const benutzt = new Set([...html.matchAll(/data-i18n(?:-aria)?="([\w.]+)"/g)].map((m) => m[1]));
  for (const f of readdirSync(new URL('../js/', import.meta.url))) {
    const js = readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8');
    for (const m of js.matchAll(/\bt\('([\w.]+)'/g)) benutzt.add(m[1]);
    for (const m of js.matchAll(/setzeStatus\('([\w.]+)'/g)) benutzt.add(m[1]);
    // alle übrigen Text-Schlüssel als String im Code (z. B. in Bedingungen)
    for (const m of js.matchAll(/'((?:spiel|erfolg|ergebnis|btn|wdh|platz|kasten|tipp|level|befehl)\.[\w.]+)'/g)) benutzt.add(m[1]);
  }
  for (const k of benutzt) assert.ok(k in _TEXTS.de, `Schlüssel fehlt: ${k}`);
  // Fehlertexte, die der Interpreter liefern kann
  for (const f of ['rand', 'fels', 'keineMuschel', 'nichtFertig', 'zuLang', 'bausteinImBaustein']) {
    assert.ok(`fehler.${f}` in _TEXTS.de, `fehler.${f}`);
  }
});

test('Löser findet die kürzeste Folge', async () => {
  const { kuerzesteFolge } = await import('../js/loeser.js');
  assert.deepEqual(kuerzesteFolge(L), ['vor', 'vor', 'aufheben']);
  const zu = { ...L, felsen: [{ x: 1, y: 2 }, { x: 3, y: 2 }, { x: 2, y: 1 }, { x: 2, y: 3 }] };
  assert.equal(kuerzesteFolge(zu), null); // Muschel ringsum eingemauert
});

test('Runden-Info: Schritte in einer Wiederholung wissen, welche Runde läuft', () => {
  const r = lauf([{ wdh: 2, befehle: ['vor'] }, 'aufheben']);
  assert.deepEqual(r.schritte.map((s) => s.runde ?? null), [{ nr: 1, von: 2 }, { nr: 2, von: 2 }, null]);
});

test('Baustein in einer Wiederholung: Schritte kennen Aufruf und Runde', () => {
  const r = lauf([{ wdh: 2, befehle: ['baustein'] }, 'aufheben'], ['vor']);
  assert.equal(r.geschafft, true);
  assert.deepEqual(r.schritte[1].pfad, ['baustein', 0]);
  assert.deepEqual(r.schritte[1].aufruf, ['haupt', 0, 0]);
  assert.deepEqual(r.schritte[1].runde, { nr: 2, von: 2 });
});
