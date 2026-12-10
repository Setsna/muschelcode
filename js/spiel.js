// Muschelcode – ein Level spielen: Karten legen, Start, Schritt, Fehler, Erfolg.
// Stand Etappe 2: nur Einzelkarten (Welt 1). Wiederholung/Baustein kommen in Etappe 3.
// Nichts wird gespeichert.
import { t, getLang, onLangChange } from './i18n.js?v=1';
import { ausfuehren, AKTIONEN } from './interpreter.js?v=1';
import { kuerzesteFolge } from './loeser.js?v=1';
import { Spielfeld } from './spielfeld.js?v=1';
import { BEFEHL_SYMBOL } from './symbole.js?v=1';

const LANGSAM = matchMedia('(prefers-reduced-motion: reduce)');
const takt = () => (LANGSAM.matches ? 250 : 550);
const ZURUECK_NACH_FEHLER = 1600; // ms, bis der Roboter nach einem Fehler wieder auf Start steht

export class Spiel {
  constructor(screen, erfolgEl, { onGeloest, onWeiter }) {
    this.screen = screen;
    this.erfolgEl = erfolgEl;
    this.onGeloest = onGeloest;
    this.onWeiter = onWeiter;
    this.$ = (rolle) => screen.querySelector(`[data-role="${rolle}"]`);
    this.spielfeld = new Spielfeld(this.$('spielfeld'), this.$('spielfeld-bereich'));
    this.programm = [];
    this.modus = 'bereit'; // bereit | laeuft | schritt | ende
    this.timer = [];
    this.statusInfo = null;

    screen.querySelector('[data-action="start"]').addEventListener('click', () => this.start());
    screen.querySelector('[data-action="schritt"]').addEventListener('click', () => this.schritt());
    screen.querySelector('[data-action="leeren"]').addEventListener('click', () => this.leeren());
    screen.querySelector('[data-action="tipp"]').addEventListener('click', () => this.tipp());
    erfolgEl.querySelector('[data-action="nochmal"]').addEventListener('click', () => {
      erfolgEl.hidden = true;
      this.zuruecksetzen();
      this.setzeStatus('spiel.bereit');
    });
    erfolgEl.querySelector('[data-action="weiter"]').addEventListener('click', () => {
      erfolgEl.hidden = true;
      this.onWeiter(this.naechsteId);
    });
    onLangChange(() => this.beschrifte());
  }

  /** Level öffnen. naechsteId = id des folgenden Levels oder null. */
  oeffne(level, naechsteId) {
    this.verlasse();
    this.level = level;
    this.naechsteId = naechsteId;
    this.kuerzeste = kuerzesteFolge(level);
    this.programm = [];
    this.spielfeld.zeige(level);
    this.$('spielfeld').setAttribute('aria-label', t('spielfeld.aria'));
    this.zeichnePalette();
    this.zeichneProgramm();
    this.modus = 'bereit';
    this.setzeLaeuft(false);
    this.setzeStatus('spiel.anleitung');
  }

  verlasse() {
    this.stoppeTimer();
    this.erfolgEl.hidden = true;
  }

  // ---------- Karten ----------
  zeichnePalette() {
    const p = this.$('palette');
    p.replaceChildren();
    for (const b of AKTIONEN.filter((x) => this.level.befehle.includes(x))) {
      const k = document.createElement('button');
      k.type = 'button';
      k.className = 'karte';
      k.dataset.befehl = b;
      k.innerHTML = `${BEFEHL_SYMBOL[b]}<span class="karte-text"></span>`;
      k.addEventListener('click', () => this.hinzu(b));
      p.append(k);
    }
    this.beschriftePalette();
  }

  beschriftePalette() {
    const voll = this.programm.length >= this.level.maxKarten;
    for (const k of this.$('palette').children) {
      k.querySelector('.karte-text').textContent = t(`befehl.${k.dataset.befehl}`);
      k.disabled = voll;
    }
  }

  zeichneProgramm() {
    const liste = this.$('programm');
    liste.replaceChildren();
    if (this.programm.length === 0) {
      const leer = document.createElement('li');
      leer.className = 'programm-leer';
      leer.textContent = t('spiel.programmLeer');
      liste.append(leer);
    }
    this.programm.forEach((b, i) => {
      const li = document.createElement('li');
      const k = document.createElement('button');
      k.type = 'button';
      k.className = 'karte';
      k.dataset.befehl = b;
      k.dataset.index = i;
      k.innerHTML = BEFEHL_SYMBOL[b];
      k.setAttribute('aria-label', t('karte.entfernen', { nr: i + 1, befehl: t(`befehl.${b}`) }));
      k.addEventListener('click', () => this.weg(i));
      li.append(k);
      liste.append(li);
    });
    const z = this.$('zaehler');
    z.textContent = t('spiel.zaehler', { n: this.programm.length, max: this.level.maxKarten });
    z.classList.toggle('voll', this.programm.length >= this.level.maxKarten);
    this.beschriftePalette();
    liste.scrollTop = liste.scrollHeight;
  }

  hinzu(b) {
    if (this.modus === 'laeuft' || this.programm.length >= this.level.maxKarten) return;
    this.zuruecksetzen();
    this.programm.push(b);
    this.zeichneProgramm();
    this.setzeStatus(this.programm.length >= this.level.maxKarten ? 'spiel.voll' : 'spiel.bereit');
  }

  weg(i) {
    if (this.modus === 'laeuft') return;
    this.zuruecksetzen();
    this.programm.splice(i, 1);
    this.zeichneProgramm();
    this.setzeStatus(this.programm.length ? 'spiel.bereit' : 'spiel.anleitung');
  }

  leeren() {
    if (this.modus === 'laeuft' || this.programm.length === 0) return;
    this.zuruecksetzen();
    this.programm = [];
    this.zeichneProgramm();
    this.setzeStatus('spiel.anleitung');
  }

  // ---------- Ausführen ----------
  start() {
    if (this.modus === 'laeuft') {
      this.zuruecksetzen();
      this.setzeStatus('spiel.gestoppt');
      return;
    }
    if (this.programm.length === 0) {
      this.setzeStatus('spiel.keineKarten', {}, 'fehler');
      return;
    }
    this.zuruecksetzen();
    this.lauf = ausfuehren(this.level, { haupt: this.programm });
    this.modus = 'laeuft';
    this.setzeLaeuft(true);
    this.setzeStatus('spiel.laeuft');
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
    if (this.programm.length === 0) {
      this.setzeStatus('spiel.keineKarten', {}, 'fehler');
      return;
    }
    if (this.modus !== 'schritt') {
      this.zuruecksetzen();
      this.lauf = ausfuehren(this.level, { haupt: this.programm });
      this.modus = 'schritt';
      this.naechster = 0;
    }
    if (this.naechster >= this.lauf.schritte.length) return; // letzter Schritt war schon dran
    const nr = this.naechster++;
    const s = this.zeigeSchritt(nr);
    this.setzeStatus('spiel.schrittInfo', { nr: nr + 1, befehl: `befehl.${s.befehl}` });
    if (s.fehler || this.naechster >= this.lauf.schritte.length) this.spaeter(() => this.beende(), takt());
  }

  zeigeSchritt(i) {
    const s = this.lauf.schritte[i];
    this.markiereKarte(s.pfad[1], s.fehler ? 'fehler' : 'aktiv');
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
    const kuerzer = this.kuerzeste && this.programm.length > this.kuerzeste.length;
    this.setzeStatus('ergebnis.geschafft', {}, 'gut');
    this.erfolgKey = kuerzer ? 'erfolg.kuerzer' : 'erfolg.kuerzest';
    this.beschrifteErfolg();
    this.erfolgEl.hidden = false;
    this.erfolgEl.querySelector('[data-action="weiter"]').focus();
  }

  beschrifteErfolg() {
    this.erfolgEl.querySelector('[data-role="erfolg-text"]').textContent = t(this.erfolgKey);
    this.erfolgEl.querySelector('[data-role="weiter-text"]').textContent = t(this.naechsteId ? 'btn.next' : 'btn.toOverview');
  }

  tipp() {
    if (this.modus === 'laeuft') return;
    this.statusInfo = { tipp: true };
    this.zeigeStatus();
  }

  /** Zurück auf Start: Roboter, Muscheln, Markierungen. Das Programm bleibt. */
  zuruecksetzen() {
    this.stoppeTimer();
    this.spielfeld.setzeZurueck();
    this.markiereKarte(-1);
    this.modus = 'bereit';
    this.lauf = null;
    this.setzeLaeuft(false);
  }

  markiereKarte(index, art) {
    this.markiert = { index, art };
    for (const k of this.$('programm').querySelectorAll('.karte')) {
      const treffer = Number(k.dataset.index) === index;
      k.classList.toggle('aktiv', treffer && art === 'aktiv');
      k.classList.toggle('fehler', treffer && art === 'fehler');
      if (treffer) k.scrollIntoView({ block: 'nearest' });
    }
  }

  setzeLaeuft(an) {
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
    if (s.tipp) {
      el.textContent = `${t('tipp.label')} ${this.level.tipp[getLang()]}`;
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
    this.$('spielfeld').setAttribute('aria-label', t('spielfeld.aria'));
    const m = this.markiert;
    this.zeichneProgramm();
    if (m) this.markiereKarte(m.index, m.art);
    this.zeigeStatus();
    this.setzeLaeuft(this.modus === 'laeuft');
    if (!this.erfolgEl.hidden) this.beschrifteErfolg();
  }
}
