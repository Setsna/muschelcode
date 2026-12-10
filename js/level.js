// Muschelcode – Level-Daten prüfen und laden. Format: docs/LEVEL.md
import { RICHTUNGEN, ALLE_BEFEHLE, feld } from './interpreter.js?v=3';

/** Prüft ein Level auf Formfehler. Rückgabe: Liste von Problemen (leer = in Ordnung). */
export function validiereLevel(level) {
  const p = [];
  const imFeld = (o) => Number.isInteger(o?.x) && Number.isInteger(o?.y)
    && o.x >= 0 && o.y >= 0 && o.x < level.breite && o.y < level.hoehe;

  if (!/^\d+-\d+$/.test(level.id ?? '')) p.push('id muss wie "1-3" aussehen');
  if (![1, 2, 3].includes(level.welt)) p.push('welt muss 1, 2 oder 3 sein');
  if (level.id && level.welt && !level.id.startsWith(`${level.welt}-`)) p.push('id passt nicht zur Welt');
  for (const k of ['breite', 'hoehe']) {
    if (!Number.isInteger(level[k]) || level[k] < 2 || level[k] > 8) p.push(`${k} muss 2–8 sein`);
  }
  const felsen = new Set((level.felsen ?? []).map((f) => feld(f.x, f.y)));
  (level.felsen ?? []).forEach((f, i) => { if (!imFeld(f)) p.push(`felsen[${i}] liegt außerhalb`); });

  if (!imFeld(level.start)) p.push('start liegt außerhalb');
  else if (felsen.has(feld(level.start.x, level.start.y))) p.push('start liegt auf einem Felsen');
  if (!RICHTUNGEN.includes(level.start?.blick)) p.push(`start.blick muss eins von ${RICHTUNGEN.join('/')} sein`);

  if (!Array.isArray(level.muscheln) || level.muscheln.length === 0) p.push('mindestens eine Muschel nötig');
  const gesehen = new Set();
  (level.muscheln ?? []).forEach((m, i) => {
    if (!imFeld(m)) p.push(`muscheln[${i}] liegt außerhalb`);
    else if (felsen.has(feld(m.x, m.y))) p.push(`muscheln[${i}] liegt auf einem Felsen`);
    if (gesehen.has(feld(m.x, m.y))) p.push(`muscheln[${i}] doppelt`);
    gesehen.add(feld(m.x, m.y));
  });

  if (!Array.isArray(level.befehle) || level.befehle.length === 0) p.push('befehle fehlen');
  for (const b of level.befehle ?? []) if (!ALLE_BEFEHLE.includes(b)) p.push(`unbekannter Befehl "${b}"`);
  for (const b of ['vor', 'aufheben']) if (!(level.befehle ?? []).includes(b)) p.push(`Befehl "${b}" fehlt`);

  if (!Number.isInteger(level.maxKarten) || level.maxKarten < 1) p.push('maxKarten fehlt');
  if (level.muster !== undefined && !Array.isArray(level.muster?.haupt)) p.push('muster muss { haupt: [...] } sein');
  if (level.vorgabe !== undefined && !Array.isArray(level.vorgabe?.haupt)) p.push('vorgabe muss { haupt: [...] } sein');
  if (typeof level.tipp?.de !== 'string' || typeof level.tipp?.en !== 'string') p.push('tipp.de/tipp.en fehlen');
  return p;
}

/** Prüft die ganze Liste: jedes Level einzeln + eindeutige ids. */
export function validiereAlle(levels) {
  const probleme = [];
  const ids = new Set();
  for (const l of levels) {
    for (const x of validiereLevel(l)) probleme.push(`${l.id ?? '?'}: ${x}`);
    if (ids.has(l.id)) probleme.push(`${l.id}: id doppelt`);
    ids.add(l.id);
  }
  return probleme;
}

/** Im Browser: Level laden (relativer Pfad, wie GitHub Pages). */
export async function ladeLevel(url = 'data/level.json?v=3') {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Level laden: HTTP ${res.status}`);
  const daten = await res.json();
  const probleme = validiereAlle(daten.level);
  if (probleme.length) throw new Error(`Level fehlerhaft:\n${probleme.join('\n')}`);
  return daten.level;
}
