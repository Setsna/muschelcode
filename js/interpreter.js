// Muschelcode – Interpreter: führt ein Programm auf einem Level aus.
// Reine Logik ohne DOM: läuft im Browser, in den Tests (node --test) und im Prüfskript (tools/).
//
// Spielfeld: x nach rechts, y nach unten, (0,0) = oben links.
// Programm:  { haupt: Befehl[], baustein?: Befehl[] }
// Befehl:    'vor' | 'links' | 'rechts' | 'aufheben' | 'baustein' | { wdh: 2..9, befehle: Befehl[] }
//   links/rechts drehen RELATIV, also aus Sicht des Roboters (Entscheidung 10.12.2026).
//
// Regeln:
// - Geschafft, sobald die letzte Muschel aufgehoben ist; restliche Karten werden nicht mehr ausgeführt.
// - Fehler (Felsen, Rand, keine Muschel): Ausführung stoppt, der Roboter bleibt vor dem Hindernis stehen.
// - Programm zu Ende und noch Muscheln übrig: Fehler 'nichtFertig'.

export const RICHTUNGEN = ['oben', 'rechts', 'unten', 'links']; // im Uhrzeigersinn
const SCHRITT = { oben: [0, -1], rechts: [1, 0], unten: [0, 1], links: [-1, 0] };
export const AKTIONEN = ['vor', 'links', 'rechts', 'aufheben'];
export const ALLE_BEFEHLE = [...AKTIONEN, 'wdh', 'baustein'];
export const WDH_MIN = 2;
export const WDH_MAX = 9;
export const MAX_SCHRITTE = 500;

export const feld = (x, y) => `${x},${y}`;
export const istWdh = (b) => b !== null && typeof b === 'object' && 'wdh' in b;

const felsenCache = new WeakMap();
function felsenVon(level) {
  let s = felsenCache.get(level);
  if (!s) {
    s = new Set((level.felsen ?? []).map((f) => feld(f.x, f.y)));
    felsenCache.set(level, s);
  }
  return s;
}

/** Startzustand eines Levels. muscheln = Menge der noch liegenden Muscheln ("x,y"). */
export function startZustand(level) {
  return {
    x: level.start.x,
    y: level.start.y,
    blick: level.start.blick,
    muscheln: new Set(level.muscheln.map((m) => feld(m.x, m.y))),
  };
}

export function drehe(blick, seite) {
  const i = RICHTUNGEN.indexOf(blick);
  return RICHTUNGEN[(i + (seite === 'rechts' ? 1 : 3)) % 4];
}

/**
 * Ein einzelner Befehl (vor/links/rechts/aufheben). Ändert den Zustand nicht, sondern liefert einen neuen.
 * Rückgabe: { zustand } oder { fehler: 'rand' | 'fels' | 'keineMuschel' | 'unbekannt' }
 */
export function schritt(level, zustand, befehl) {
  switch (befehl) {
    case 'vor': {
      const [dx, dy] = SCHRITT[zustand.blick];
      const x = zustand.x + dx;
      const y = zustand.y + dy;
      if (x < 0 || y < 0 || x >= level.breite || y >= level.hoehe) return { fehler: 'rand' };
      if (felsenVon(level).has(feld(x, y))) return { fehler: 'fels' };
      return { zustand: { ...zustand, x, y } };
    }
    case 'links':
    case 'rechts':
      return { zustand: { ...zustand, blick: drehe(zustand.blick, befehl) } };
    case 'aufheben': {
      const hier = feld(zustand.x, zustand.y);
      if (!zustand.muscheln.has(hier)) return { fehler: 'keineMuschel' };
      const muscheln = new Set(zustand.muscheln);
      muscheln.delete(hier);
      return { zustand: { ...zustand, muscheln } };
    }
    default:
      return { fehler: 'unbekannt' };
  }
}

const momentaufnahme = (z) => ({ x: z.x, y: z.y, blick: z.blick, muscheln: [...z.muscheln].sort() });

/**
 * Führt ein ganzes Programm aus und liefert jeden Schritt für die Animation.
 *
 * Rückgabe: {
 *   geschafft: boolean,
 *   fehler: null | 'rand' | 'fels' | 'keineMuschel' | 'nichtFertig' | 'zuLang' | 'bausteinImBaustein' | 'unbekannt',
 *   schritte: [{ pfad, aufruf?, befehl, zustand, fehler? }],
 *   ende: Zustand (als Momentaufnahme)
 * }
 * pfad   = wo die Karte liegt, z. B. ['haupt', 2] oder ['haupt', 2, 0] (Karte 0 in der Wiederholung an Platz 2)
 *          oder ['baustein', 1]. aufruf = pfad der Baustein-Karte im Hauptprogramm, die gerade läuft.
 * runde  = { nr, von } der innersten Wiederholung, in der die Karte liegt (z. B. Runde 2 von 3), sonst fehlt es.
 * zustand = Zustand NACH dem Schritt (bei Fehler: unverändert, Roboter steht noch davor).
 */
export function ausfuehren(level, programm, { maxSchritte = MAX_SCHRITTE } = {}) {
  const haupt = programm.haupt ?? [];
  const baustein = programm.baustein ?? [];
  let z = startZustand(level);
  const schritte = [];
  let fehler = null;
  let fertig = z.muscheln.size === 0;

  // Gibt true zurück, wenn die Ausführung enden soll (geschafft oder Fehler).
  function lauf(liste, basis, aufruf, runde) {
    for (let i = 0; i < liste.length; i++) {
      const b = liste[i];
      const pfad = [...basis, i];
      if (istWdh(b)) {
        for (let r = 0; r < b.wdh; r++) {
          if (lauf(b.befehle ?? [], pfad, aufruf, { nr: r + 1, von: b.wdh })) return true;
        }
        continue;
      }
      if (b === 'baustein') {
        if (aufruf) {
          fehler = 'bausteinImBaustein';
          schritte.push({ pfad, aufruf, befehl: b, zustand: momentaufnahme(z), fehler });
          return true;
        }
        if (lauf(baustein, ['baustein'], pfad, runde)) return true; // Runde der Wiederholung, in der die Baustein-Karte liegt
        continue;
      }
      if (schritte.length >= maxSchritte) {
        fehler = 'zuLang';
        return true;
      }
      const r = schritt(level, z, b);
      const eintrag = { pfad, befehl: b };
      if (aufruf) eintrag.aufruf = aufruf;
      if (runde) eintrag.runde = runde;
      if (r.fehler) {
        fehler = r.fehler;
        schritte.push({ ...eintrag, zustand: momentaufnahme(z), fehler });
        return true;
      }
      z = r.zustand;
      schritte.push({ ...eintrag, zustand: momentaufnahme(z) });
      if (z.muscheln.size === 0) {
        fertig = true;
        return true;
      }
    }
    return false;
  }

  if (!fertig) lauf(haupt, ['haupt'], null, null);
  if (!fehler && !fertig) fehler = 'nichtFertig';
  return { geschafft: !fehler && fertig, fehler, schritte, ende: momentaufnahme(z) };
}

/** Anzahl Karten: jede Karte zählt 1, eine Wiederholung 1 + ihr Inhalt; Baustein-Inhalt zählt mit. */
export function kartenZahl(programm) {
  const zaehle = (liste) => (liste ?? []).reduce((n, b) => n + 1 + (istWdh(b) ? zaehle(b.befehle) : 0), 0);
  return zaehle(programm.haupt) + zaehle(programm.baustein);
}

/** Welche Befehlsarten kommen im Programm vor? (für die Prüfung gegen level.befehle) */
export function benutzteBefehle(programm) {
  const s = new Set();
  const geh = (liste) => {
    for (const b of liste ?? []) {
      if (istWdh(b)) { s.add('wdh'); geh(b.befehle); } else s.add(b);
    }
  };
  geh(programm.haupt);
  geh(programm.baustein);
  return s;
}
