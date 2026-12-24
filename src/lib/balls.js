import {prefersCalm} from "@/lib/motion";

const GRAVITY = 0.6;
const BOUNCE = 0.45;
const FULL_TURN = Math.PI * 2;
const TURN_SPEED = 0.0025; // how far the orbit turns in each frame

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Moves the round [data-ball] elements inside a box. They either circle its centre ("orbit"),
 * or fall, bump into each other and can be thrown with the pointer ("fall").
 */
export class Balls {
  constructor(box, mode) {
    this.box = box;
    this.mode = mode;
    this.turn = 0;
    this.frame = 0;
    this.held = null;
    this.visible = false;
    this.balls = Array.from(box.querySelectorAll("[data-ball]"), (el) => ({el, x: 0, y: 0, vx: 0, vy: 0, angle: 0}));
    this.measure();
    this.balls.forEach((ball) => {
      ball.x = ball.homeX;
      ball.y = ball.homeY;
    });

    this.cleanup = new AbortController();
    const {signal} = this.cleanup;
    box.addEventListener("pointerdown", (e) => this.grab(e), {signal});
    window.addEventListener("pointermove", (e) => this.drag(e), {signal});
    window.addEventListener("pointerup", () => this.release(), {signal});
    window.addEventListener("pointercancel", () => this.release(), {signal});

    this.resizing = new ResizeObserver(() => {
      this.measure();
      this.wake();
    });
    this.resizing.observe(box);
    this.watching = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.wake();
      else this.sleep();
    });
    this.watching.observe(box);
  }

  destroy() {
    this.sleep();
    this.cleanup.abort();
    this.resizing.disconnect();
    this.watching.disconnect();
  }

  measure() {
    this.width = this.box.clientWidth;
    this.height = this.box.clientHeight;
    this.balls.forEach((ball) => {
      ball.r = ball.el.offsetWidth / 2;
      ball.homeX = ball.el.offsetLeft + ball.r;
      ball.homeY = ball.el.offsetTop + ball.r;
    });
  }

  /** Lines the balls up above the box, so that they rain in. */
  lift() {
    let x = 0;
    let y = 0;
    this.balls.forEach((ball) => {
      if (x + ball.r * 2 > this.width) {
        x = 0;
        y -= 170;
      }
      ball.x = x + ball.r;
      ball.y = y - ball.r;
      ball.vx = (Math.random() - 0.5) * 8;
      x += ball.r * 2 + 6;
    });
  }

  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    this.held = null;
    if (mode === "fall") {
      this.balls.forEach((ball) => {
        ball.vx = (Math.random() - 0.5) * 16;
        ball.vy = -4 - Math.random() * 8;
      });
    }
    this.wake();
  }

  wake() {
    if (prefersCalm()) {
      this.sleep();
      for (let i = 0; i < 500; i++) this.advance(1);
      this.paint();
      return;
    }
    if (this.frame || !this.visible) return;
    let last = performance.now();
    let still = 0;
    const step = (now) => {
      const dt = clamp((now - last) / 16.7, 0, 2);
      last = now;
      this.advance(dt);
      this.paint();
      const busy = this.mode === "orbit" || this.held || this.balls.some((b) => Math.hypot(b.vx, b.vy) > 0.4);
      still = busy ? 0 : still + 1;
      this.frame = still < 90 ? requestAnimationFrame(step) : 0;
    };
    this.frame = requestAnimationFrame(step);
  }

  sleep() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  advance(dt) {
    if (this.mode === "orbit") {
      this.circle(dt);
      return;
    }
    this.balls.forEach((ball) => this.move(ball, dt));
    for (let i = 0; i < 6; i++) {
      this.separate();
      this.balls.forEach((ball) => this.contain(ball));
    }
  }

  circle(dt) {
    if (!prefersCalm()) this.turn += TURN_SPEED * dt;
    const cos = Math.cos(this.turn);
    const sin = Math.sin(this.turn);
    const pull = 1 - 0.88 ** dt;
    this.balls.forEach((ball) => {
      const dx = ball.homeX - this.width / 2;
      const dy = ball.homeY - this.height / 2;
      ball.x += (this.width / 2 + dx * cos - dy * sin - ball.x) * pull;
      ball.y += (this.height / 2 + dx * sin + dy * cos - ball.y) * pull;
      ball.angle -= ball.angle * pull;
    });
  }

  move(ball, dt) {
    if (ball === this.held) {
      ball.vx = (this.pointer.x - ball.x) * 0.35;
      ball.vy = (this.pointer.y - ball.y) * 0.35;
    } else {
      ball.vy += GRAVITY * dt;
      ball.vx *= 0.99 ** dt;
    }
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    // Roll with the movement, then settle the right way up like a weighted ball.
    ball.angle += (ball.vx / ball.r) * dt;
    ball.angle += (Math.round(ball.angle / FULL_TURN) * FULL_TURN - ball.angle) * 0.03 * dt;
  }

  separate() {
    for (let i = 0; i < this.balls.length; i++) {
      for (let j = i + 1; j < this.balls.length; j++) {
        const a = this.balls[i];
        const b = this.balls[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 0.01;
        const overlap = a.r + b.r - distance;
        if (overlap <= 0) continue;
        const nx = dx / distance;
        const ny = dy / distance;
        const share = b.r ** 2 / (a.r ** 2 + b.r ** 2); // the lighter ball moves more
        a.x -= nx * overlap * share;
        a.y -= ny * overlap * share;
        b.x += nx * overlap * (1 - share);
        b.y += ny * overlap * (1 - share);
        const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (closing <= 0) continue;
        const push = closing * (closing > 2 ? 1 + BOUNCE : 1);
        a.vx -= nx * push * share;
        a.vy -= ny * push * share;
        b.vx += nx * push * (1 - share);
        b.vy += ny * push * (1 - share);
      }
    }
  }

  contain(ball) {
    if (ball.x < ball.r || ball.x > this.width - ball.r) {
      ball.x = clamp(ball.x, ball.r, this.width - ball.r);
      ball.vx *= -BOUNCE;
    }
    if (ball.y > this.height - ball.r) {
      ball.y = this.height - ball.r;
      ball.vy = ball.vy > 2 ? -ball.vy * BOUNCE : 0;
      ball.vx *= 0.99;
    }
  }

  paint() {
    this.balls.forEach(({el, x, y, homeX, homeY, angle}) => {
      el.style.transform = `translate(${(x - homeX).toFixed(1)}px, ${(y - homeY).toFixed(1)}px) rotate(${angle.toFixed(3)}rad)`;
    });
  }

  locate(e) {
    const box = this.box.getBoundingClientRect();
    this.pointer = {x: e.clientX - box.left, y: e.clientY - box.top};
  }

  grab(e) {
    if (this.mode !== "fall" || prefersCalm()) return;
    this.locate(e);
    const {x, y} = this.pointer;
    this.held = this.balls.find((ball) => Math.hypot(ball.x - x, ball.y - y) < ball.r) ?? null;
    if (!this.held) return;
    this.wake();
  }

  drag(e) {
    if (this.held) this.locate(e);
  }

  release() {
    if (!this.held) return;
    const speed = Math.hypot(this.held.vx, this.held.vy);
    if (speed < 2) this.held.vy = -12; // a tap makes it hop
    if (speed > 32) {
      this.held.vx *= 32 / speed;
      this.held.vy *= 32 / speed;
    }
    this.held = null;
  }
}
