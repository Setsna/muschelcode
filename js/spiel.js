// Muschelcode – ein Level spielen: Karten legen, Start, Schritt, Fehler, Erfolg.
// Nichts wird gespeichert.
//
// Wiederholung (Entscheidung 10.12.2026, „Variante A: Kasten“): Die Karte „wiederhole“ legt einen Kasten
// n× [ … ] ins Programm. Neue Karten landen dort, wo das gelbe + leuchtet (Programm oder Kasten).
// Kein Kasten im Kasten. Im Interpreter-Format: { wdh: n, befehle: [...] }.
//
// Baustein (Welt 3, 10.12.2026): eigene Leiste „Mein Baustein“ mit einfachen Karten. Die Karte „Baustein“
// im Programm (auch in einem Kasten) führt ihn aus. Im Baustein keine Baustein-Karte und kein Kasten.
import { t, getLang, onLangChange } from './i18n.js?v=5';
import { ausfuehren, kartenZahl, AKTIONEN, istWdh, WDH_MIN, WDH_MAX } from './interpreter.js?v=5';
import { kuerzesteFolge } from './loeser.js?v=5';
import { Spielfeld } from './spielfeld.js?v=5';
import { BEFEHL_SYMBOL, BILD, bild } from './symbole.js?v=5';

const LANGSAM = matchMedia('(prefers-reduced-motion: reduce)');
const takt = () => (LANGSAM.matches ? 250 : 550);
const ZURUECK_NACH_FEHLER = 1600; // ms, bis der Roboter nach einem Fehler wieder auf Start steht
const START_WDH = 3;
const naechsteZahl = (n) => (n >= WDH_MAX ? WDH_MIN : n + 1);

function knopf(klasse, html, aria, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = klasse;
  b.innerHTML = html;
  if (aria) b.setAttribute('aria-label', aria);
  b.addEventListener('click', (e) => { e.stopPropagation(); onClick(); });
  return b;
}

export class Spiel {
  constructor(screen, erfolgEl, { onGeloest, onWeiter }) {
    this.screen = screen;
    this.erfolgEl = erfolgEl;
    this.onGeloest = onGeloest;
    this.onWeiter = onWeiter;
    this.$ = (rolle) => screen.querySelector(`[data-role="${rolle}"]`);
    this.spielfeld = new Spielfeld(this.$('spielfeld'), this.$('spielfeld-bereich'));
    this.modus = 'bereit'; // bereit | laeuft | schritt | ende
    this.timer = [];
    this.statusInfo = null;
    this.markiert = null;

    screen.querySelector('[data-action="start"]').addEventListener('click', () => this.start());
    screen.querySelector('[data-action="schritt"]').addEventListener('click', () => this.schritt());
    screen.querySelector('[data-action="leeren"]').addEventListener('click', () => this.leeren());
    screen.querySelector('[data-action="tipp"]').addEventListener('click', () => this.tipp());
    erfolgEl.querySelector('[data-action="nochmal"]').addEventListener('click', () => this.nochmal());
    erfolgEl.querySelector('[data-action="weiter"]').addEventListener('click', () => {
      this.schliesseErfolg();
      this.onWeiter(this.naechsteId);
    });
    // Escape im Erfolgsfenster = „Nochmal“ (Tastatur, Schalterbedienung)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !erfolgEl.hidden) this.nochmal();
    });
    onLangChange(() => this.beschrifte());
  }

  get mitWdh() { return this.level.befehle.includes('wdh'); }
  get mitBaustein() { return this.level.befehle.includes('baustein'); }
  get mitKonzept() { return this.mitWdh || this.mitBaustein; }

  /** Level öffnen. naechsteId = id des folgenden Levels oder null. */
  oeffne(level, naechsteId) {
    this.verlasse();
    this.level = level;
    this.naechsteId = naechsteId;
    this.kuerzeste = kuerzesteFolge(level);
    // Fehlersuche-Level: startet mit dem vorgegebenen (fehlerhaften) Programm
    this.haupt = (level.vorgabe?.haupt ?? []).map((b) => (istWdh(b) ? { wdh: b.wdh, befehle: [...b.befehle] } : b));
    this.baustein = [...(level.vorgabe?.baustein ?? [])];
    this.tippStufe = 0;
    this.ziel = this.haupt; // wohin neue Karten kommen: this.haupt, ein Kasten (box.befehle) oder this.baustein
    this.markiert = null;
    this.spielfeld.zeige(level);
    this.$('baustein-block').hidden = !this.mitBaustein;
    this.zeichnePalette();
    this.zeichneProgramm();
    this.modus = 'bereit';
    this.setzeLaeuft(false);
    this.setzeStatus(level.vorgabe ? 'spiel.fehlersuche' : this.startHinweis());
  }

  verlasse() {
    this.stoppeTimer();
    this.schliesseErfolg();
  }

  /** Erfolgsfenster ist modal: Dahinter ist nichts bedienbar (inert), bis es zu ist. */
  oeffneErfolg() {
    for (const el of document.querySelectorAll('body > header, body > main')) el.inert = true;
    this.erfolgEl.hidden = false;
    this.erfolgEl.querySelector('[data-action="weiter"]').focus();
  }

  schliesseErfolg() {
    this.erfolgEl.hidden = true;
    for (const el of document.querySelectorAll('body > header, body > main')) el.inert = false;
  }

  nochmal() {
    this.schliesseErfolg();
    this.zuruecksetzen();
    this.setzeStatus('spiel.bereit');
    this.screen.querySelector('[data-action="start"]').focus();
  }

  // ---------- Programm-Modell ----------
  /** Programm im Format des Interpreters. */
  programm() {
    return {
      haupt: this.haupt.map((b) => (istWdh(b) ? { wdh: b.wdh, befehle: [...b.befehle] } : b)),
      baustein: [...this.baustein],
    };
  }

  karten() {
    return kartenZahl({ haupt: this.haupt, baustein: this.baustein });
  }

  istLeer() { return this.karten() === 0; }
  istVoll() { return this.karten() >= this.level.maxKarten; }

  // ---------- Karten ----------
  zeichnePalette() {
    const p = this.$('palette');
    p.replaceChildren();
    const arten = AKTIONEN.filter((x) => this.level.befehle.includes(x));
    if (this.mitWdh) arten.push('wdh');
    if (this.mitBaustein) arten.push('baustein');
    for (const b of arten) {
      const k = knopf('karte', `${BEFEHL_SYMBOL[b]}<span class="karte-text"></span>`, null, () => this.hinzu(b));
      k.dataset.befehl = b;
      p.append(k);
    }
    this.beschriftePalette();
  }

  beschriftePalette() {
    const voll = this.istVoll();
    for (const k of this.$('palette').children) {
      const b = k.dataset.befehl;
      k.querySelector('.karte-text').textContent = t(`befehl.${b}`);
      // Kein Kasten im Kasten oder im Baustein; der Baustein ruft sich nicht selbst auf
      k.disabled = voll || (b === 'wdh' && this.ziel !== this.haupt) || (b === 'baustein' && this.ziel === this.baustein);
    }
  }

  /** Eine Karte im Programm. pfad = Schlüssel für die Markierung beim Ablauf. */
  karteEl(b, pfad, nr, onWeg) {
    const k = knopf('karte', BEFEHL_SYMBOL[b], t('karte.entfernen', { nr, befehl: t(`befehl.${b}`).replace(/­/g, '') }), onWeg); // weiche Trennstriche nicht vorlesen
    k.dataset.befehl = b;
    k.dataset.pfad = pfad;
    const li = document.createElement('li');
    li.append(k);
    return li;
  }

  /** Das „+“: zeigt, wohin neue Karten kommen. Antippen wählt diese Stelle. */
  platzEl(liste) {
    const aktiv = this.ziel === liste;
    const k = knopf(`platz${aktiv ? ' aktiv' : ''}`, '<span aria-hidden="true">+</span>',
      t(aktiv ? 'platz.aktiv' : 'platz.waehlen'), () => this.waehleZiel(liste));
    if (aktiv) k.setAttribute('aria-current', 'true');
    const li = document.createElement('li');
    li.className = 'platz-li';
    li.append(k);
    return li;
  }

  kastenEl(box, i) {
    const li = document.createElement('li');
    li.className = 'kasten';
    li.classList.toggle('ziel', this.ziel === box.befehle);
    li.dataset.kasten = i;
    li.addEventListener('click', () => this.waehleZiel(box.befehle));
    const kopf = document.createElement('div');
    kopf.className = 'kasten-kopf';
    const zahl = knopf('zahl', `${BEFEHL_SYMBOL.wdh}<span data-runde-fuer="${i}">${t('wdh.anzahl', { n: box.wdh })}</span>`,
      t('wdh.aria', { n: box.wdh }), () => this.zaehle(box));
    const weg = knopf('kasten-weg', '<span aria-hidden="true">✕</span>', t('kasten.entfernen'), () => this.entferne(this.haupt, i));
    kopf.append(zahl, weg);
    const ol = document.createElement('ol');
    ol.className = 'kasten-inhalt';
    box.befehle.forEach((b, j) => ol.append(this.karteEl(b, `${i}.${j}`, j + 1, () => this.entferne(box.befehle, j))));
    ol.append(this.platzEl(box.befehle));
    li.append(kopf, ol);
    return li;
  }

  zeichneProgramm() {
    const liste = this.$('programm');
    liste.replaceChildren();
    liste.classList.toggle('ziel', this.mitKonzept && this.ziel === this.haupt);
    this.haupt.forEach((b, i) => {
      if (istWdh(b)) liste.append(this.kastenEl(b, i));
      else liste.append(this.karteEl(b, String(i), i + 1, () => this.entferne(this.haupt, i)));
    });
    liste.append(this.platzEl(this.haupt));

    if (this.mitBaustein) {
      const bl = this.$('baustein');
      bl.replaceChildren();
      bl.classList.toggle('ziel', this.ziel === this.baustein);
      this.baustein.forEach((b, k) => bl.append(this.karteEl(b, `B.${k}`, k + 1, () => this.entferne(this.baustein, k))));
      bl.append(this.platzEl(this.baustein));
      this.$('baustein-block').classList.toggle('ziel', this.ziel === this.baustein);
    }

    const z = this.$('zaehler');
    z.textContent = t('spiel.zaehler', { n: this.karten(), max: this.level.maxKarten });
    z.classList.toggle('voll', this.istVoll());
    this.beschriftePalette();
    if (this.markiert) this.markiere(this.markiert);
  }

  bearbeite(fn, status) {
    if (this.modus === 'laeuft') return;
    this.zuruecksetzen();
    fn();
    this.zeichneProgramm();
    if (status) this.setzeStatus(status);
  }

  hinzu(b) {
    if (this.istVoll()) return;
    if (b === 'wdh') {
      if (this.ziel !== this.haupt) return;
      const box = { wdh: START_WDH, befehle: [] };
      this.bearbeite(() => { this.haupt.push(box); this.ziel = box.befehle; }, 'spiel.kastenNeu');
      return;
    }
    if (b === 'baustein' && this.ziel === this.baustein) return;
    let status = this.istVollNach(1) ? 'spiel.voll' : 'spiel.bereit';
    if (b === 'baustein' && this.baustein.length === 0) status = 'spiel.bausteinLeer';
    this.bearbeite(() => this.ziel.push(b), status);
  }

  istVollNach(neu) { return this.karten() + neu >= this.level.maxKarten; }

  entferne(liste, i) {
    this.bearbeite(() => {
      const weg = liste[i];
      liste.splice(i, 1);
      if (istWdh(weg) && this.ziel === weg.befehle) this.ziel = this.haupt;
    }, this.istLeer() ? null : 'spiel.bereit');
    if (this.istLeer()) this.setzeStatus(this.startHinweis());
  }

  waehleZiel(liste) {
    if (this.modus === 'laeuft' || this.ziel === liste) return;
    const status = liste === this.haupt ? 'spiel.zielProgramm' : liste === this.baustein ? 'spiel.zielBaustein' : 'spiel.zielWdh';
    this.bearbeite(() => { this.ziel = liste; }, status);
  }

  zaehle(box) {
    if (this.modus === 'laeuft') return;
    this.bearbeite(() => { box.wdh = naechsteZahl(box.wdh); }, null);
    this.setzeStatus('spiel.anzahl', { n: box.wdh });
  }

  leeren() {
    if (this.istLeer()) return;
    this.bearbeite(() => {
      this.haupt.length = 0;
      this.baustein.length = 0;
      this.ziel = this.haupt;
    }, this.startHinweis());
  }

  startHinweis() {
    if (this.mitBaustein) return 'spiel.anleitungBaustein';
    return this.mitWdh ? 'spiel.anleitungWdh' : 'spiel.anleitung';
  }

  // ---------- Ausführen ----------
  start() {
    if (this.modus === 'laeuft') {
      this.zuruecksetzen();
      this.setzeStatus('spiel.gestoppt');
      return;
    }
    if (this.istLeer()) {
      this.setzeStatus('spiel.keineKarten', {}, 'fehler');
      return;
    }
    this.zuruecksetzen();
    this.lauf = ausfuehren(this.level, this.programm());
    this.modus = 'laeuft';
    this.setzeStatus('spiel.laeuft');
    this.setzeLaeuft(true);
    let i = 0;
    const tick = () => {
      const s = this.zeigeSchritt(i++);
      if (s.fehler || i >= this.lauf.schritte.length) this.spaeter(() => this.beende(), takt());
      else this.spaeter(tick, takt());
    };
    if (this.lauf.schritte.length === 0) this.beende();
    else this.spaeter(tick, 120);
  }

  schritt() {
    if (this.modus === 'laeuft') return;
    if (this.istLeer()) {
      this.setzeStatus('spiel.keineKarten', {}, 'fehler');
      return;
    }
    if (this.modus !== 'schritt') {
      this.zuruecksetzen();
      this.lauf = ausfuehren(this.level, this.programm());
      this.modus = 'schritt';
      this.naechster = 0;
      if (this.lauf.schritte.length === 0) { this.beende(); return; }
    }
    if (this.naechster >= this.lauf.schritte.length) return; // letzter Schritt war schon dran
    const nr = this.naechster++;
    const s = this.zeigeSchritt(nr);
    const p = { nr: nr + 1, befehl: `befehl.${s.befehl}` };
    const imBaustein = s.pfad[0] === 'baustein';
    if (s.runde) this.setzeStatus(imBaustein ? 'spiel.schrittInfoBausteinRunde' : 'spiel.schrittInfoRunde', { ...p, r: s.runde.nr, von: s.runde.von });
    else this.setzeStatus(imBaustein ? 'spiel.schrittInfoBaustein' : 'spiel.schrittInfo', p);
    if (s.fehler || this.naechster >= this.lauf.schritte.length) this.spaeter(() => this.beende(), takt());
  }

  zeigeSchritt(i) {
    const s = this.lauf.schritte[i];
    this.markiere({ pfad: s.pfad, aufruf: s.aufruf ?? null, art: s.fehler ? 'fehler' : 'aktiv', runde: s.runde ?? null });
    if (s.fehler) this.spielfeld.stoss();
    else this.spielfeld.zeigeZustand(s.zustand);
    return s;
  }

  beende() {
    this.modus = 'ende';
    this.setzeLaeuft(false);
    if (this.lauf.geschafft) {
      this.onGeloest(this.level.id);
      this.zeigeErfolg();
      return;
    }
    this.setzeStatus('fehler.mitHinweis', { fehler: `fehler.${this.lauf.fehler}` }, 'fehler');
    this.spaeter(() => this.spielfeld.setzeZurueck(), ZURUECK_NACH_FEHLER);
  }

  zeigeErfolg() {
    const n = this.karten();
    let key;
    if (this.mitKonzept) {
      // Kürzeste Lösung MIT Wiederholung/Baustein kennen wir erst ab Etappe 4 – darum nur „weniger?“, wenn die Musterlösung kürzer ist.
      const muster = this.level.muster ? kartenZahl(this.level.muster) : Infinity;
      key = n > muster ? 'erfolg.kuerzer' : 'erfolg.gut';
      if (this.level.vorgabe) key = 'erfolg.repariert';
    } else {
      key = this.kuerzeste && n > this.kuerzeste.length ? 'erfolg.kuerzer' : 'erfolg.kuerzest';
    }
    this.setzeStatus('ergebnis.geschafft', {}, 'gut');
    this.erfolgKey = key;
    const reihe = this.erfolgEl.querySelector('[data-role="erfolg-muscheln"]');
    reihe.replaceChildren(...this.level.muscheln.map(() => bild(BILD.muschel)));
    this.beschrifteErfolg();
    this.oeffneErfolg();
  }

  beschrifteErfolg() {
    this.erfolgEl.querySelector('[data-role="erfolg-text"]').textContent = t(this.erfolgKey);
    this.erfolgEl.querySelector('[data-role="weiter-text"]').textContent = t(this.naechsteId ? 'btn.next' : 'btn.toOverview');
  }

  /** Tipp in zwei Stufen (P-11): 1 = Satz aus der Level-Datei, 2 = Anfang der Lösung bzw. der Baustein. Nie die ganze Lösung. */
  tipp() {
    if (this.modus === 'laeuft') return;
    this.tippStufe = Math.min((this.tippStufe ?? 0) + 1, this.level.muster ? 2 : 1);
    this.statusInfo = { tipp: this.tippStufe };
    this.zeigeStatus();
  }

  /** Was Tipp Stufe 2 zeigt: in Welt 3 den Baustein, sonst die erste Hälfte des Hauptprogramms. */
  tippTeil() {
    const m = this.level.muster;
    if (m.baustein?.length) return { key: 'tipp.baustein', karten: m.baustein };
    const h = m.haupt;
    if (h.length >= 2) return { key: 'tipp.anfang', karten: h.slice(0, Math.ceil(h.length / 2)) };
    // Nur ein Kasten: halber Inhalt, Zahl verborgen
    const k = h[0];
    if (istWdh(k)) return { key: 'tipp.anfang', karten: [{ wdh: '?', befehle: k.befehle.slice(0, Math.ceil(k.befehle.length / 2)) }] };
    return { key: 'tipp.anfang', karten: [] };
  }

  miniKarten(liste) {
    const reihe = document.createElement('span');
    reihe.className = 'mini-reihe';
    const namen = [];
    for (const b of liste) {
      if (istWdh(b)) {
        const k = document.createElement('span');
        k.className = 'mini-kasten';
        k.append(`${b.wdh}× `, this.miniKarten(b.befehle));
        reihe.append(k);
        namen.push(`${b.wdh}× (${b.befehle.map((x) => t(`befehl.${x}`)).join(', ')})`);
      } else {
        const k = document.createElement('span');
        k.className = 'mini-karte';
        k.dataset.befehl = b;
        k.innerHTML = BEFEHL_SYMBOL[b];
        reihe.append(k);
        namen.push(t(`befehl.${b}`));
      }
    }
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = namen.join(', ').replace(/\u00AD/g, '');
    reihe.append(sr);
    return reihe;
  }

  /** Zurück auf Start: Roboter, Muscheln, Markierungen. Das Programm bleibt. */
  zuruecksetzen() {
    this.stoppeTimer();
    this.spielfeld.setzeZurueck();
    this.markiere(null);
    this.modus = 'bereit';
    this.lauf = null;
    this.setzeLaeuft(false);
  }

  /**
   * Laufende (oder fehlerhafte) Karte markieren. pfad vom Interpreter:
   *   ['haupt', i]      Karte i im Programm
   *   ['haupt', i, j]   Karte j im Kasten i
   *   ['baustein', k]   Karte k in „Mein Baustein“; aufruf = pfad der Baustein-Karte, die gerade läuft
   */
  markiere(m) {
    this.markiert = m;
    const alle = this.screen.querySelectorAll('.spiel-panel .karte, .kasten');
    for (const el of alle) el.classList.remove('aktiv', 'fehler', 'laeuft');
    for (const el of this.screen.querySelectorAll('[data-runde-fuer]')) {
      const box = this.haupt[Number(el.dataset.rundeFuer)];
      if (box) el.textContent = t('wdh.anzahl', { n: box.wdh });
    }
    if (!m) return;
    const schluessel = (p) => (p[0] === 'baustein' ? `B.${p[1]}` : p[2] === undefined ? String(p[1]) : `${p[1]}.${p[2]}`);
    const setze = (p, art) => {
      const el = this.screen.querySelector(`.spiel-panel .karte[data-pfad="${schluessel(p)}"]`);
      if (!el) return;
      el.classList.add(art);
      el.scrollIntoView({ block: 'nearest' });
    };
    setze(m.pfad, m.art);
    if (m.aufruf) setze(m.aufruf, 'aktiv'); // die Baustein-Karte im Programm leuchtet mit
    const ort = m.aufruf ?? m.pfad; // liegt die laufende Karte (oder ihr Aufruf) in einem Kasten?
    const [, i, j] = ort[0] === 'haupt' ? ort : [];
    if (j !== undefined) {
      this.screen.querySelector(`.kasten[data-kasten="${i}"]`)?.classList.add('laeuft');
      if (m.runde) {
        for (const el of this.screen.querySelectorAll(`[data-runde-fuer="${i}"]`)) {
          el.textContent = t('wdh.runde', { r: m.runde.nr, von: m.runde.von });
        }
      }
    }
  }

  setzeLaeuft(an) {
    this.$('status').setAttribute('aria-live', an ? 'off' : 'polite');
    this.screen.classList.toggle('laeuft', an);
    const b = this.screen.querySelector('[data-action="start"]');
    b.classList.toggle('laeuft', an);
    this.screen.querySelector('[data-role="start-text"]').textContent = t(an ? 'btn.stop' : 'btn.start');
    this.screen.querySelector('[data-action="schritt"]').disabled = an;
  }

  spaeter(fn, ms) { this.timer.push(setTimeout(fn, ms)); }
  stoppeTimer() { this.timer.forEach(clearTimeout); this.timer = []; }

  // ---------- Statuszeile (wird bei Sprachwechsel neu geschrieben) ----------
  /** params-Werte, die mit „befehl.“ oder „fehler.“ anfangen, werden ebenfalls übersetzt. */
  setzeStatus(key, params = {}, art = '') {
    this.statusInfo = { key, params, art };
    this.zeigeStatus();
  }

  zeigeStatus() {
    const el = this.$('status');
    const s = this.statusInfo;
    if (!s) return;
    if (s.tipp === 2) {
      const teil = this.tippTeil();
      el.replaceChildren(`${t('tipp.label')} ${t(teil.key)} `, this.miniKarten(teil.karten));
      el.className = 'status';
      return;
    }
    if (s.tipp) {
      el.textContent = `${t('tipp.label')} ${this.level.tipp[getLang()]}${this.level.muster ? ` ${t('tipp.mehr')}` : ''}`;
      el.className = 'status';
      return;
    }
    const p = {};
    for (const [k, v] of Object.entries(s.params)) p[k] = /^(befehl|fehler)\./.test(v) ? t(v) : v;
    el.textContent = t(s.key, p);
    el.className = `status ${s.art}`.trim();
  }

  beschrifte() {
    if (!this.level) return;
    this.zeichneProgramm();
    this.zeigeStatus();
    this.setzeLaeuft(this.modus === 'laeuft');
    if (!this.erfolgEl.hidden) this.beschrifteErfolg();
  }
}
