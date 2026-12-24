import {prefersCalm} from "@/lib/motion";

const GRAVITY = 0.75;
const PULL = 0.012; // how strongly a letter drifts to its place in the pile
const DRAG = 0.93;
const REACH = 90; // px around the pointer that pushes letters

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function shuffledIndexes(length) {
  const list = Array.from({length}, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Drops the headline's letters onto the text below it, and puts them back. */
export class LetterPile {
  constructor(hero, floor) {
    this.hero = hero;
    this.floor = floor;
    this.bits = [];
    this.frame = 0;
  }

  get letters() {
    return Array.from(this.hero.querySelectorAll("[data-letter]"));
  }

  breakApart() {
    this.stop();
    const letters = this.letters;
    letters.forEach((el) => {
      el.style.animation = "none";
      el.style.transition = "none";
      el.style.transform = "none";
    });

    const box = this.hero.getBoundingClientRect();
    const area = this.floor.getBoundingClientRect(); // letters land above this, within its width
    const ground = area.top - box.top - 26;
    const areaLeft = area.left - box.left;
    const size = parseFloat(getComputedStyle(letters[0]).fontSize);
    const columns = Math.max(4, Math.floor(area.width / (size * 0.72)));
    const slots = shuffledIndexes(letters.length);

    this.bits = letters.map((el, i) => {
      const rect = el.getBoundingClientRect();
      const left = rect.left - box.left;
      const top = rect.top - box.top;
      const column = slots[i] % columns;
      const row = Math.floor(slots[i] / columns);
      const centre = areaLeft + ((column + 0.5) * area.width) / columns;
      const minX = areaLeft - left;
      const maxX = areaLeft + area.width - left - rect.width;
      return {
        el, left, top, width: rect.width, height: rect.height,
        x: 0, y: 0, angle: 0,
        vx: (Math.random() - 0.5) * 9,
        vy: -3 - Math.random() * 9,
        spin: (Math.random() - 0.5) * 9,
        minX, maxX,
        restX: clamp(centre - rect.width / 2 - left, minX, maxX),
        restY: ground - top - rect.height - row * size * 0.8,
        restAngle: (Math.random() - 0.5) * 90,
      };
    });

    if (prefersCalm()) {
      this.bits.forEach((bit) => {
        bit.x = bit.restX;
        bit.y = bit.restY;
        bit.angle = bit.restAngle;
        this.paint(bit);
      });
      return;
    }
    this.run();
  }

  repair() {
    this.stop();
    this.bits = [];
    const calm = prefersCalm();
    this.letters.forEach((el, i) => {
      el.style.transition = calm ? "none" : `transform .6s cubic-bezier(.2,1.3,.4,1) ${i * 12}ms`;
      el.style.transform = "none";
    });
  }

  push(clientX, clientY) {
    if (!this.bits.length || prefersCalm()) return;
    const box = this.hero.getBoundingClientRect();
    let touched = false;
    this.bits.forEach((bit) => {
      const dx = bit.left + bit.x + bit.width / 2 - (clientX - box.left);
      const dy = bit.top + bit.y + bit.height / 2 - (clientY - box.top);
      if (Math.hypot(dx, dy) > REACH) return;
      const side = dx > 0 ? 1 : -1;
      bit.vx += side * 3;
      bit.vy = -7 - Math.random() * 5;
      bit.spin += side * 3;
      bit.restX = clamp(bit.x + side * 70, bit.minX, bit.maxX);
      bit.restAngle = (Math.random() - 0.5) * 120;
      touched = true;
    });
    if (touched && !this.frame) this.run();
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  paint({el, x, y, angle}) {
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;
  }

  run() {
    let last = performance.now();
    const step = (now) => {
      const dt = clamp((now - last) / 16.7, 0, 2.5);
      last = now;
      let moving = false;
      this.bits.forEach((bit) => {
        this.move(bit, dt);
        this.paint(bit);
        if (Math.abs(bit.vx) + Math.abs(bit.vy) + Math.abs(bit.spin) > 0.15 || bit.y < bit.restY - 1) moving = true;
      });
      this.frame = moving ? requestAnimationFrame(step) : 0;
    };
    this.frame = requestAnimationFrame(step);
  }

  move(bit, dt) {
    bit.vy += GRAVITY * dt;
    bit.vx = (bit.vx + (bit.restX - bit.x) * PULL * dt) * DRAG;
    bit.spin = (bit.spin + (bit.restAngle - bit.angle) * PULL * dt) * DRAG;
    bit.x += bit.vx * dt;
    bit.y += bit.vy * dt;
    bit.angle += bit.spin * dt;
    if (bit.y > bit.restY) {
      bit.y = bit.restY;
      bit.vy = Math.abs(bit.vy) > 2 ? -bit.vy * 0.42 : 0;
    }
    if (bit.x < bit.minX || bit.x > bit.maxX) {
      bit.x = clamp(bit.x, bit.minX, bit.maxX);
      bit.vx *= -0.6;
    }
  }
}
