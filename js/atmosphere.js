/**
 * Living canvas atmosphere rendering subtle ambient weather particles
 * synchronized with the active emotional state.
 */

export class AtmosphereCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.mode = 'sunny';
    this.color = '#FFD700';
    this.particles = [];
    this.rafId = null;
    this.width = 0;
    this.height = 0;
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.canvas && this.ctx) {
      this.handleResize = this.resize.bind(this);
      window.addEventListener('resize', this.handleResize, { passive: true });
      this.resize();
      if (!this.reducedMotion) {
        this.loop();
      }
    }
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.seedParticles();
  }

  setAtmosphere(mode, color) {
    const changed = this.mode !== mode;
    this.mode = mode || 'sunny';
    this.color = color || '#FFD700';
    if (changed) {
      this.seedParticles();
    }
    if (this.reducedMotion && this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  seedParticles() {
    const count =
      this.mode === 'rainy' || this.mode === 'stormy'
        ? Math.min(72, Math.floor(this.width / 18))
        : this.mode === 'clear'
          ? Math.min(54, Math.floor(this.width / 24))
          : Math.min(34, Math.floor(this.width / 36));

    this.particles = Array.from({ length: Math.max(18, count) }, () => this.createParticle(true));
  }

  createParticle(randomY = false) {
    const x = Math.random() * this.width;
    const y = randomY ? Math.random() * this.height : -20;

    if (this.mode === 'rainy' || this.mode === 'stormy') {
      return {
        x,
        y,
        len: 12 + Math.random() * 14,
        speed: this.mode === 'stormy' ? 7 + Math.random() * 5 : 4.5 + Math.random() * 3.5,
        drift: this.mode === 'stormy' ? -2.2 : -0.9,
        alpha: 0.14 + Math.random() * 0.22,
      };
    }

    if (this.mode === 'cloudy' || this.mode === 'partly-cloudy') {
      return {
        x,
        y: Math.random() * this.height * 0.72,
        r: 45 + Math.random() * 90,
        speed: 0.18 + Math.random() * 0.28,
        alpha: 0.045 + Math.random() * 0.055,
      };
    }

    if (this.mode === 'clear') {
      return {
        x,
        y: Math.random() * this.height * 0.8,
        r: 1.2 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.015 + Math.random() * 0.02,
      };
    }

    // Sunny warm motes
    return {
      x,
      y,
      r: 2 + Math.random() * 4.5,
      speedY: -0.18 - Math.random() * 0.25,
      speedX: (Math.random() - 0.5) * 0.22,
      alpha: 0.12 + Math.random() * 0.2,
    };
  }

  loop() {
    this.draw();
    this.rafId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (this.mode === 'rainy' || this.mode === 'stormy') {
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      for (const p of this.particles) {
        ctx.strokeStyle = isDark ? `rgba(210, 225, 255, ${p.alpha})` : `rgba(55, 85, 145, ${p.alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.drift * 2.4, p.y + p.len);
        ctx.stroke();

        p.x += p.drift;
        p.y += p.speed;
        if (p.y > this.height + 20 || p.x < -30) {
          Object.assign(p, this.createParticle(false));
          p.x = Math.random() * (this.width + 120);
        }
      }
      return;
    }

    if (this.mode === 'cloudy' || this.mode === 'partly-cloudy') {
      for (const p of this.particles) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        const col = isDark ? `rgba(220, 235, 255, ${p.alpha * 0.85})` : `rgba(255, 255, 255, ${p.alpha * 2.1})`;
        grad.addColorStop(0, col);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.speed;
        if (p.x - p.r > this.width) {
          p.x = -p.r;
          p.y = Math.random() * this.height * 0.72;
        }
      }
      return;
    }

    if (this.mode === 'clear') {
      for (const p of this.particles) {
        p.phase += p.twinkleSpeed;
        const alpha = 0.2 + Math.abs(Math.sin(p.phase)) * 0.55;
        ctx.fillStyle = isDark ? `rgba(255, 240, 255, ${alpha})` : `rgba(155, 86, 155, ${alpha * 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    // Sunny drifting motes
    for (const p of this.particles) {
      ctx.fillStyle = this.hexToRgba(this.color, isDark ? p.alpha * 0.9 : p.alpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      p.x += p.speedX;
      p.y += p.speedY;
      if (p.y < -15) {
        p.y = this.height + 15;
        p.x = Math.random() * this.width;
      }
      if (p.x < -15) p.x = this.width + 15;
      if (p.x > this.width + 15) p.x = -15;
    }
  }

  hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) || 255;
    const g = parseInt(clean.slice(2, 4), 16) || 215;
    const b = parseInt(clean.slice(4, 6), 16) || 0;
    return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
  }
}
