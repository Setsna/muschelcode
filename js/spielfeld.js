// Muschelcode – Spielfeld zeichnen und den Roboter bewegen (nur Darstellung, keine Spielregeln).
import { BILD, bild } from './symbole.js?v=5';
import { feld } from './interpreter.js?v=5';
import { t, onLangChange } from './i18n.js?v=5';

const WINKEL = { oben: 0, rechts: 90, unten: 180, links: 270 };

export class Spielfeld {
  constructor(el, bereich) {
    this.el = el;
    this.bereich = bereich;
    this.zelle = 80;
    this.level = null;
    new ResizeObserver(() => this.passe()).observe(bereich);
    onLangChange(() => this.beschreibe());
  }

  zeige(level) {
    this.level = level;
    this.el.replaceChildren();
    this.el.style.setProperty('--breite', level.breite);
    this.el.style.setProperty('--hoehe', level.hoehe);
    const felsen = new Set((level.felsen ?? []).map((f) => feld(f.x, f.y)));
    this.muschelEls = new Map();
    for (let y = 0; y < level.hoehe; y++) {
      for (let x = 0; x < level.breite; x++) {
        const z = document.createElement('div');
        z.className = 'zelle';
        const k = feld(x, y);
        if (felsen.has(k)) {
          z.classList.add('fels');
          z.append(bild(BILD.felsen[(x * 3 + y) % 2], 'fels-bild')); // zwei Felsformen im Wechsel
        }
        if (x === level.start.x && y === level.start.y) z.classList.add('start');
        this.el.append(z);
      }
    }
    for (const m of level.muscheln) {
      const zelle = this.el.children[m.y * level.breite + m.x];
      const s = bild(BILD.muschel, 'muschel');
      zelle.append(s);
      this.muschelEls.set(feld(m.x, m.y), s);
    }
    this.roboter = document.createElement('div');
    this.roboter.className = 'roboter';
    const huelle = document.createElement('div');
    huelle.className = 'roboter-huelle';
    huelle.append(bild(BILD.roboter));
    this.roboter.append(huelle);
    this.huelle = this.roboter.firstElementChild;
    this.el.append(this.roboter);
    this.setzeZurueck();
    this.passe();
  }

  /** Zellgröße an den freien Platz anpassen (Quer- und Hochformat). */
  passe() {
    if (!this.level) return;
    const r = this.bereich.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    const rand = 8;
    const z = Math.floor(Math.min((r.width - rand) / this.level.breite, (r.height - rand) / this.level.hoehe));
    this.zelle = Math.max(36, Math.min(150, z));
    this.el.style.setProperty('--zelle', `${this.zelle}px`);
    this.setzeRoboter(true);
  }

  /** Roboter auf Start, alle Muscheln wieder da. */
  setzeZurueck() {
    const s = this.level.start;
    this.x = s.x;
    this.y = s.y;
    this.winkel = WINKEL[s.blick];
    this.blick = s.blick;
    this.liegen = new Set(this.muschelEls.keys());
    for (const el of this.muschelEls.values()) el.classList.remove('weg');
    this.setzeRoboter(true);
  }

  /** Zustand aus dem Interpreter anzeigen (Momentaufnahme nach einem Schritt). */
  zeigeZustand(z) {
    this.x = z.x;
    this.y = z.y;
    // Immer den kurzen Weg drehen (sonst dreht er von 270° auf 0° einmal rückwärts herum).
    const ziel = WINKEL[z.blick];
    const jetzt = ((this.winkel % 360) + 360) % 360;
    this.winkel += ((ziel - jetzt + 540) % 360) - 180;
    const liegen = new Set(z.muscheln);
    this.blick = z.blick;
    this.liegen = liegen;
    for (const [k, el] of this.muschelEls) el.classList.toggle('weg', !liegen.has(k));
    this.setzeRoboter(false);
  }

  /** Kleiner Ruck: gegen Felsen/Rand gestoßen oder keine Muschel da. */
  stoss() {
    this.huelle.classList.remove('stoss');
    void this.huelle.offsetWidth; // Animation neu starten
    this.huelle.classList.add('stoss');
  }

  /** Spielfeld als Text für Screenreader (WCAG 1.1.1): Größe, Roboter, Muscheln, Felsen. */
  beschreibe() {
    if (!this.level) return;
    const pos = (k) => { const [x, y] = k.split(',').map(Number); return t('feld.pos', { x: x + 1, y: y + 1 }); };
    const muscheln = [...(this.liegen ?? [])].map(pos).join('; ') || t('feld.keine');
    this.el.setAttribute('aria-label', t('spielfeld.beschreibung', {
      b: this.level.breite, h: this.level.hoehe, x: this.x + 1, y: this.y + 1,
      blick: t(`blick.${this.blick}`), muscheln, felsen: (this.level.felsen ?? []).length,
    }));
  }

  setzeRoboter(sofort) {
    if (!this.roboter) return;
    this.beschreibe();
    this.roboter.classList.toggle('sofort', sofort);
    this.roboter.style.transform = `translate(${this.x * this.zelle}px, ${this.y * this.zelle}px) rotate(${this.winkel}deg)`;
    if (sofort) {
      void this.roboter.offsetWidth;
      this.roboter.classList.remove('sofort');
    }
  }
}
