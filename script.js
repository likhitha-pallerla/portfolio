/* ============================================================
   Portfolio interactions: cursor, particles, typing,
   counters, reveal-on-scroll, navigation
   ============================================================ */

(() => {
  'use strict';

  /* -------- Custom cursor -------- */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (cursor && follower && window.matchMedia('(min-width: 901px)').matches) {
    let mx = 0, my = 0, fx = 0, fy = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });
    const animate = () => {
      fx += (mx - fx) * 0.15;
      fy += (my - fy) * 0.15;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(animate);
    };
    animate();

    document.querySelectorAll('a, button, .skill-card, .info-card, .award-card, .timeline-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
      });
    });
  }

  /* -------- Navigation: scroll & burger -------- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const navLinks = document.querySelector('.nav-links');

  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  /* -------- Typed roles -------- */
  const roles = [
    'Software Engineer 2 @ Microsoft',
    'Java Full-Stack Developer',
    'AI Full-Stack Developer',
    'Microservices Specialist',
    'Distributed Systems Engineer',
    'Builder of Reliable Things'
  ];
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    let roleIdx = 0, charIdx = 0, deleting = false;
    const tick = () => {
      const word = roles[roleIdx];
      typedEl.textContent = word.slice(0, charIdx);
      let delay = deleting ? 35 : 75;
      if (!deleting && charIdx === word.length) {
        delay = 1800; deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 350;
      } else {
        charIdx += deleting ? -1 : 1;
      }
      setTimeout(tick, delay);
    };
    tick();
  }

  /* -------- Reveal on scroll -------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* -------- Animated stat counters -------- */
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const isFloat = !Number.isInteger(target);
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = (isFloat ? target.toFixed(1) : target) + suffix;
      };
      requestAnimationFrame(step);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => countObserver.observe(el));

  /* -------- Skill card spotlight -------- */
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const glow = card.querySelector('.skill-card-glow');
      if (glow) {
        glow.style.left = (x - 100) + 'px';
        glow.style.top = (y - 100) + 'px';
      }
    });
  });

  /* -------- Particle background -------- */
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    const PARTICLE_COUNT = window.innerWidth < 768 ? 40 : 80;

    const resize = () => {
      w = canvas.width = window.innerWidth * window.devicePixelRatio;
      h = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['rgba(124,92,255,', 'rgba(0,212,255,', 'rgba(255,92,219,'];
    const init = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.6 + 0.4,
          c: colors[Math.floor(Math.random() * colors.length)],
          a: Math.random() * 0.5 + 0.2
        });
      }
    };
    init();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // particles
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.fillStyle = p.c + p.a + ')';
        ctx.arc(p.x, p.y, p.r * window.devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      });
      // connections
      const maxDist = 140 * window.devicePixelRatio;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx*dx + dy*dy);
          if (d < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124, 92, 255, ${(1 - d/maxDist) * 0.18})`;
            ctx.lineWidth = 0.6 * window.devicePixelRatio;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* -------- Parallax orbs -------- */
  const orbs = document.querySelectorAll('.gradient-orb');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 12;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
})();
