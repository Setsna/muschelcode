// Muschelcode – Löser: kürzeste Befehlsfolge OHNE Wiederholung/Baustein (Breitensuche über die Zustände).
// Genutzt vom Prüfskript (tools/levelpruefer.mjs) und im Spiel für „Geht's auch mit weniger Karten?“.
import { schritt, startZustand, AKTIONEN } from './interpreter.js?v=2';

const schluessel = (z) => `${z.x},${z.y},${z.blick},${[...z.muscheln].sort().join(';')}`;

/** Kürzeste Folge aus Einzelbefehlen, die alle Muscheln einsammelt, oder null (nicht lösbar). */
export function kuerzesteFolge(level) {
  const erlaubt = AKTIONEN.filter((b) => level.befehle.includes(b));
  const start = startZustand(level);
  if (start.muscheln.size === 0) return [];
  const besucht = new Map([[schluessel(start), null]]);
  let rand = [start];
  while (rand.length) {
    const naechste = [];
    for (const z of rand) {
      const k = schluessel(z);
      for (const b of erlaubt) {
        const r = schritt(level, z, b);
        if (r.fehler) continue;
        const k2 = schluessel(r.zustand);
        if (besucht.has(k2)) continue;
        besucht.set(k2, { von: k, befehl: b });
        if (r.zustand.muscheln.size === 0) {
          const folge = [];
          for (let p = k2; besucht.get(p); p = besucht.get(p).von) folge.unshift(besucht.get(p).befehl);
          return folge;
        }
        naechste.push(r.zustand);
      }
    }
    rand = naechste;
  }
  return null;
}
