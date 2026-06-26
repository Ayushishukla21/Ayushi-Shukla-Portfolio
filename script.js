/* ── PARTICLES ── */
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x  = Math.random() * W;
      this.y  = init ? Math.random() * H : (Math.random() > 0.5 ? -5 : H + 5);
      this.vx = (Math.random() - 0.5) * 0.32;
      this.vy = (Math.random() - 0.5) * 0.32;
      this.r  = Math.random() * 1.4 + 0.4;
      this.life = 0;
      this.maxLife = Math.random() * 0.5 + 0.5;
      this.col = Math.random() > 0.5 ? '124,109,250' : '6,182,212';
    }
    update() {
      this.x += this.vx; this.y += this.vy; this.life += 0.0028;
      if (this.life > this.maxLife || this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10)
        this.reset(false);
    }
    draw() {
      const a = Math.sin((this.life / this.maxLife) * Math.PI) * 0.45;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.col},${a})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 130; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 105) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,109,250,${(1 - d / 105) * 0.07})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ── CURSOR GLOW ── */
(function () {
  if (window.innerWidth <= 768) return;
  const el = document.getElementById('cursor-glow');
  if (!el) return;
  document.addEventListener('mousemove', e => {
    el.style.left = e.clientX + 'px';
    el.style.top  = e.clientY + 'px';
  });
})();

/* ── COUNTER ANIMATION ── */
function animCount(el, target, decimals) {
  const dur = 1700;
  let startTime = null;
  function step(ts) {
    if (!startTime) startTime = ts;
    const prog = Math.min((ts - startTime) / dur, 1);
    const ease = 1 - Math.pow(1 - prog, 3);
    const val  = ease * target;
    el.textContent = decimals ? val.toFixed(decimals) : Math.round(val);
    if (prog < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const heroCard = document.getElementById('hero-card');
if (heroCard) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => animCount(document.getElementById('c-cgpa'),  9.6, 1), 200);
        setTimeout(() => animCount(document.getElementById('c-proj'),  4,   0), 400);
        setTimeout(() => animCount(document.getElementById('c-intern'),2,   0), 600);
        io.disconnect();
      }
    });
  }, { threshold: 0.3 });
  io.observe(heroCard);
}

/* ── SCROLL REVEAL ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + 'ms';
  revealObs.observe(el);
});

/* ── ACTIVE NAV ── */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => secObs.observe(s));

/* ── NAV BG ON SCROLL ── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(5,7,15,0.95)'
    : 'rgba(5,7,15,0.75)';
}, { passive: true });
