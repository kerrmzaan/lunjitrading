/* ==========================================================================
   LUNJI TRADING - Main JavaScript
   Animations, Interactions & Cyber Effects
   ========================================================================== */

(function () {
    'use strict';

    /* ---------- LOADER ---------- */
    window.addEventListener('load', function () {
        const loader = document.querySelector('.loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => loader.remove(), 700);
            }, 800);
        }
    });

    /* ---------- PARTICLES ---------- */
    function initParticles() {
        const container = document.querySelector('.particles');
        if (!container) return;
        const count = window.innerWidth < 768 ? 20 : 50;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const left = Math.random() * 100;
            const duration = 8 + Math.random() * 12;
            const delay = Math.random() * 10;
            const size = 2 + Math.random() * 3;
            const colors = ['var(--neon-cyan)', 'var(--neon-magenta)', 'var(--neon-green)'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            p.style.cssText = `
                left: ${left}%;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                box-shadow: 0 0 8px ${color};
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
            `;
            container.appendChild(p);
        }
    }

    /* ---------- MATRIX RAIN ---------- */
    function initMatrix() {
        const canvas = document.querySelector('.matrix-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>{}[]|/\\';
        const fontSize = 14;
        let columns = Math.floor(canvas.width / fontSize);
        let drops = new Array(columns).fill(1);

        window.addEventListener('resize', () => {
            columns = Math.floor(canvas.width / fontSize);
            drops = new Array(columns).fill(1);
        });

        function draw() {
            ctx.fillStyle = 'rgba(5, 8, 22, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00f0ff';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars.charAt(Math.floor(Math.random() * chars.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        setInterval(draw, 60);
    }

    /* ---------- TERMINAL TYPING EFFECT ---------- */
    function initTerminal() {
        const body = document.querySelector('.terminal-body');
        if (!body) return;
        const lines = JSON.parse(body.getAttribute('data-lines') || '[]');
        if (!lines.length) return;
        body.innerHTML = '';
        let delay = 200;

        lines.forEach((line, idx) => {
            setTimeout(() => {
                const div = document.createElement('div');
                div.className = 'term-line';
                div.innerHTML = line;
                body.appendChild(div);
                if (idx === lines.length - 1) {
                    const cursor = document.createElement('span');
                    cursor.className = 'term-cursor';
                    div.appendChild(document.createTextNode(' '));
                    div.appendChild(cursor);
                }
            }, delay);
            delay += 600 + Math.random() * 400;
        });
    }

    /* ---------- SCROLL REVEAL ---------- */
    function initReveal() {
        const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        if (!('IntersectionObserver' in window) || !els.length) {
            els.forEach(el => el.classList.add('visible'));
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, idx) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), idx * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        els.forEach(el => observer.observe(el));
    }

    /* ---------- COUNTER ANIMATION ---------- */
    function initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        if (!counters.length) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.getAttribute('data-count'));
                    const suffix = el.getAttribute('data-suffix') || '';
                    const duration = 1600;
                    const start = performance.now();
                    const animate = (now) => {
                        const t = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - t, 3);
                        const val = target * eased;
                        const display = Number.isInteger(target) ? Math.floor(val) : val.toFixed(1);
                        el.textContent = display + suffix;
                        if (t < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => observer.observe(c));
    }

    /* ---------- NAV TOGGLE (MOBILE) ---------- */
    function initNavToggle() {
        const toggle = document.querySelector('.nav-toggle');
        const menu = document.querySelector('.mobile-menu');
        if (!toggle || !menu) return;
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            toggle.setAttribute('aria-expanded', menu.classList.contains('active'));
        });
        menu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => menu.classList.remove('active'));
        });
    }

    /* ---------- HEADER SCROLL STATE ---------- */
    function initHeaderScroll() {
        const header = document.querySelector('.site-header');
        if (!header) return;
        let last = 0;
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y > 40) {
                header.style.background = 'rgba(5, 8, 22, 0.95)';
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
            } else {
                header.style.background = 'rgba(5, 8, 22, 0.7)';
                header.style.boxShadow = 'none';
            }
            last = y;
        }, { passive: true });
    }

    /* ---------- SMOOTH SCROLL ---------- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function (e) {
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });
    }

    /* ---------- CONTACT FORM ---------- */
    function initContactForm() {
        const form = document.querySelector('#contact-form');
        if (!form) return;
        const status = form.querySelector('.form-status');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const data = new FormData(form);
            const name = (data.get('name') || '').toString().trim();
            const email = (data.get('email') || '').toString().trim();
            const message = (data.get('message') || '').toString().trim();

            if (!name || !email || !message) {
                status.className = 'form-status error';
                status.textContent = '>> ERR: All required fields must be completed.';
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                status.className = 'form-status error';
                status.textContent = '>> ERR: Invalid email format.';
                return;
            }

            // Simulated success (production should POST to backend or use mailto)
            status.className = 'form-status success';
            status.textContent = '>> OK: Message transmitted successfully. Expect reply within 24h.';
            form.reset();

            // Compose mailto as fallback
            const subject = encodeURIComponent('[Website] Inquiry from ' + name);
            const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
            window.location.href = `mailto:contact@lunjitrading.com?subject=${subject}&body=${body}`;
        });
    }

    /* ---------- GLITCH RANDOM TRIGGER ---------- */
    function initGlitch() {
        const el = document.querySelector('.glitch');
        if (!el) return;
        setInterval(() => {
            el.style.animation = 'none';
            setTimeout(() => el.style.animation = '', 50);
        }, 5000);
    }

    /* ---------- ACTIVE NAV HIGHLIGHT ---------- */
    function initActiveNav() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-link, .mobile-menu a').forEach(a => {
            const href = a.getAttribute('href');
            if (href === path || (path === '' && href === 'index.html')) {
                a.classList.add('active');
            }
        });
    }

    /* ---------- BACK TO TOP ---------- */
    function initBackToTop() {
        const btn = document.querySelector('.back-to-top');
        if (!btn) return;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) btn.classList.add('visible');
            else btn.classList.remove('visible');
        }, { passive: true });
        btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    /* ---------- INIT ---------- */
    document.addEventListener('DOMContentLoaded', function () {
        initParticles();
        initMatrix();
        initTerminal();
        initReveal();
        initCounters();
        initNavToggle();
        initHeaderScroll();
        initSmoothScroll();
        initContactForm();
        initGlitch();
        initActiveNav();
        initBackToTop();
    });
})();