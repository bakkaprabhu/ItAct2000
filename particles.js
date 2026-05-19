/* =========================================================
   CYBERLEX — PARTICLE SYSTEM
   ========================================================= */

(function() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], dataStreams = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  /* ── Floating Particles ── */
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.5 + 0.5;
      this.life = Math.random();
      this.maxLife = Math.random() * 0.02 + 0.003;
      const types = ['cyan','red','green','amber'];
      const colors = { cyan:'rgba(0,245,255,', red:'rgba(255,45,85,', green:'rgba(0,255,136,', amber:'rgba(255,184,0,' };
      const t = types[Math.floor(Math.random() * types.length)];
      this.colorBase = colors[t];
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.life += this.maxLife;
      if (this.life > 1 || this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      const alpha = Math.sin(this.life * Math.PI) * 0.7;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.colorBase + alpha + ')';
      ctx.fill();
    }
  }

  /* ── Data Stream Columns ── */
  class DataStream {
    constructor() { this.reset(); }
    reset() {
      this.x   = Math.floor(Math.random() * (W / 16)) * 16;
      this.y   = -Math.random() * H;
      this.speed = Math.random() * 1.5 + 0.5;
      this.chars = [];
      this.len  = Math.floor(Math.random() * 20) + 8;
      this.alpha = Math.random() * 0.3 + 0.05;
      for (let i = 0; i < this.len; i++) {
        this.chars.push(this.randomChar());
      }
      this.tick = 0;
    }
    randomChar() {
      const pool = '01アイウエオカキクケコ∑∂∇λΩ∆ABCDEF0123456789#$%';
      return pool[Math.floor(Math.random() * pool.length)];
    }
    update() {
      this.y += this.speed;
      this.tick++;
      if (this.tick % 8 === 0) {
        const idx = Math.floor(Math.random() * this.chars.length);
        this.chars[idx] = this.randomChar();
      }
      if (this.y > H + this.len * 14) this.reset();
    }
    draw() {
      ctx.font = '11px "Share Tech Mono", monospace';
      for (let i = 0; i < this.chars.length; i++) {
        const yPos = this.y - i * 14;
        if (yPos < -14 || yPos > H) continue;
        const isHead = (i === 0);
        const fade = (1 - i / this.chars.length) * this.alpha;
        if (isHead) {
          ctx.fillStyle = `rgba(200,255,255,${Math.min(fade * 3, 0.9)})`;
        } else {
          ctx.fillStyle = `rgba(0,245,255,${fade})`;
        }
        ctx.fillText(this.chars[i], this.x, yPos);
      }
    }
  }

  /* ── Connection Lines ── */
  function drawConnections() {
    const nearby = particles.slice(0, 80);
    for (let i = 0; i < nearby.length; i++) {
      for (let j = i + 1; j < nearby.length; j++) {
        const dx = nearby[i].x - nearby[j].x;
        const dy = nearby[i].y - nearby[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          const alpha = (1 - dist / 100) * 0.06;
          ctx.beginPath();
          ctx.moveTo(nearby[i].x, nearby[i].y);
          ctx.lineTo(nearby[j].x, nearby[j].y);
          ctx.strokeStyle = `rgba(0,245,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  /* ── Mouse Reactive ── */
  let mouse = { x: W/2, y: H/2 };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function drawMouseGlow() {
    const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
    grad.addColorStop(0, 'rgba(0,245,255,0.04)');
    grad.addColorStop(1, 'rgba(0,245,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  /* ── Init ── */
  for (let i = 0; i < 120; i++) particles.push(new Particle());
  for (let i = 0; i < 18; i++) {
    const s = new DataStream();
    s.y = Math.random() * H; // distribute initially
    dataStreams.push(s);
  }

  /* ── Animate ── */
  function animate() {
    ctx.clearRect(0, 0, W, H);

    // Dark base
    ctx.fillStyle = 'rgba(2,11,20,0.15)';
    ctx.fillRect(0, 0, W, H);

    // Data streams (background)
    dataStreams.forEach(s => { s.update(); s.draw(); });

    // Connections
    drawConnections();

    // Particles
    particles.forEach(p => { p.update(); p.draw(); });

    // Mouse glow
    drawMouseGlow();

    requestAnimationFrame(animate);
  }
  animate();
})();
