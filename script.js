/**
 * urs_truly_3464 — Premium Handmade Giftz Website
 * Script v2: 3D Effects, Sparkles, Petal Rain, Parallax, Cursor Trail & More
 */

'use strict';

// =============================================
// UTILITY
// =============================================
const qs = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const rnd = (min, max) => Math.random() * (max - min) + min;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// =============================================
// 1. SCROLL PROGRESS BAR
// =============================================
(function initScrollProgress() {
    const bar = qs('#scroll-progress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = clamp(pct, 0, 100) + '%';
    }, { passive: true });
})();

// =============================================
// 2. NAVBAR — Scroll Shrink + Hamburger
// =============================================
(function initNavbar() {
    const navbar = qs('#navbar');
    const hamburger = qs('#hamburger');
    const navLinks = qs('#navLinks');

    function onScroll() {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        toggleBackToTop();
        updateScrollProgress();
    }

    function updateScrollProgress() {
        const bar = qs('#scroll-progress');
        if (!bar) return;
        const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        bar.style.width = clamp(pct, 0, 100) + '%';
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Hamburger toggle
    if (!hamburger || !navLinks) return;

    const spans = qsa('span', hamburger);

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }

    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
    });

    qsa('a', navLinks).forEach(a => a.addEventListener('click', closeMenu));

    document.addEventListener('click', e => {
        if (!navbar.contains(e.target)) closeMenu();
    });
})();

// =============================================
// 3. SCROLL REVEAL — 3D Entrance
// =============================================
(function initScrollReveal() {
    const els = qsa('.reveal');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => obs.observe(el));
})();

// =============================================
// 4. BACK TO TOP
// =============================================
const backToTopBtn = qs('#backToTop');
function toggleBackToTop() {
    backToTopBtn?.classList.toggle('visible', window.scrollY > 300);
}
backToTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// =============================================
// 5. ANIMATED COUNTER
// =============================================
(function initCounters() {
    const stat = qs('.stats-row');
    if (!stat) return;

    let counted = false;
    new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || counted) return;
        counted = true;
        qsa('.stat-num').forEach(el => {
            const target = +el.dataset.target;
            const dur = 1800;
            const step = target / (dur / 16);
            let cur = 0;
            const tick = () => {
                cur += step;
                if (cur < target) { el.textContent = Math.floor(cur); requestAnimationFrame(tick); }
                else { el.textContent = target; }
            };
            requestAnimationFrame(tick);
        });
    }, { threshold: 0.5 }).observe(stat);
})();

// =============================================
// 6. SMOOTH ANCHOR SCROLL
// =============================================
qsa('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id === '#') return;
        const target = qs(id);
        if (!target) return;
        e.preventDefault();
        const off = (qs('#navbar')?.offsetHeight || 70);
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
    });
});

// =============================================
// 7. PRODUCT CARD — Deep 3D Magnetic Tilt
// =============================================
(function initProductTilt() {
    qsa('.product-card').forEach(card => {
        const STRENGTH = 18;  // max degrees

        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 → 0.5
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform =
                `perspective(700px) rotateX(${(-y * STRENGTH).toFixed(2)}deg) rotateY(${(x * STRENGTH).toFixed(2)}deg) translateY(-8px) scale(1.03)`;
            card.style.boxShadow =
                `${-x * 20}px ${-y * 20}px 50px rgba(180,100,130,0.25), 0 20px 40px rgba(180,100,130,0.18)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s cubic-bezier(0.25,0.8,0.25,1), box-shadow 0.5s ease';
            card.style.transform = '';
            card.style.boxShadow = '';
            setTimeout(() => { card.style.transition = ''; }, 500);
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
})();

// =============================================
// 8. WHY-CARD — Radial Glow Follow Cursor
// =============================================
(function initWhyCardGlow() {
    qsa('.why-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const mx = ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%';
            const my = ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%';
            card.style.setProperty('--mx', mx);
            card.style.setProperty('--my', my);
        });
    });
})();

// =============================================
// 9. HERO — 3D MOUSE PARALLAX
// =============================================
(function initHeroParallax() {
    const hero = qs('.hero');
    const content = qs('.hero-content');
    const blobs = qsa('.blob');
    const floats = qsa('.float-item');
    if (!hero || !content) return;

    let tX = 0, tY = 0, cX = 0, cY = 0;
    let raf;

    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;  // -0.5 → 0.5
        const ny = (e.clientY - r.top) / r.height - 0.5;
        tX = nx * 12;   // tilt degrees
        tY = -ny * 12;
    });

    hero.addEventListener('mouseleave', () => { tX = 0; tY = 0; });

    function animateParallax() {
        // Smooth interpolation
        cX += (tX - cX) * 0.06;
        cY += (tY - cY) * 0.06;

        content.style.transform = `perspective(900px) rotateX(${cY.toFixed(3)}deg) rotateY(${cX.toFixed(3)}deg)`;

        blobs.forEach((b, i) => {
            const d = (i + 1) * 0.4;
            b.style.transform = `translate(${(cX * d).toFixed(2)}px, ${(cY * d).toFixed(2)}px)`;
        });

        floats.forEach((f, i) => {
            const d = (i % 3 + 1) * 0.7;
            f.style.transform += ` translate(${(cX * d * 0.5).toFixed(2)}px, ${(cY * d * 0.5).toFixed(2)}px)`;
        });

        raf = requestAnimationFrame(animateParallax);
    }
    animateParallax();
})();

// =============================================
// 10. CURSOR SPARKLE TRAIL
// =============================================
(function initCursorTrail() {
    const colors = ['#f9d5e5', '#e8d5f0', '#fde4cc', '#d4829a', '#c9a8d4', '#f9c7d8'];
    let last = 0;

    document.addEventListener('mousemove', e => {
        const now = Date.now();
        if (now - last < 35) return;   // throttle: max ~28 per sec
        last = now;

        // Tiny dot trail
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        const color = colors[Math.floor(Math.random() * colors.length)];
        dot.style.cssText =
            `left:${e.clientX}px;top:${e.clientY}px;background:${color};` +
            `width:${rnd(5, 10).toFixed(0)}px;height:${rnd(5, 10).toFixed(0)}px;`;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 600);

        // Occasional sparkle burst
        if (Math.random() < 0.25) emitSparkle(e.clientX, e.clientY);
    });
})();

// =============================================
// 11. SPARKLE BURST on CLICK
// =============================================
function emitSparkle(x, y, count = 6) {
    const shapes = ['✦', '✧', '⋆', '꩜', '✿', '◆'];
    for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'sparkle';
        const size = rnd(10, 22).toFixed(0);
        const angle = rnd(0, 360);
        const dist = rnd(30, 80);
        const dx = Math.cos(angle * Math.PI / 180) * dist;
        const dy = Math.sin(angle * Math.PI / 180) * dist;
        const color = ['#f9d5e5', '#e8d5f0', '#fde4cc', '#d4829a', '#c9a8d4'][i % 5];

        el.style.cssText =
            `left:${x}px;top:${y}px;width:${size}px;height:${size}px;` +
            `background:${color};font-size:${size}px;` +
            `--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;`;
        el.style.animation = `sparkleFade 0.8s ease-out forwards`;
        el.style.transform = `translate(-50%,-50%)`;

        // Animate position via JS for trajectory
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        document.body.appendChild(el);

        let start = null;
        function fly(ts) {
            if (!start) start = ts;
            const p = (ts - start) / 800;
            if (p >= 1) { el.remove(); return; }
            el.style.left = (x + dx * p) + 'px';
            el.style.top = (y + dy * p - 40 * Math.sin(p * Math.PI)) + 'px';
            el.style.opacity = (1 - p * p).toString();
            requestAnimationFrame(fly);
        }
        requestAnimationFrame(fly);
    }
}

document.addEventListener('click', e => emitSparkle(e.clientX, e.clientY, 10));

// =============================================
// 12. PETAL RAIN — Continuous ambient effect
// =============================================
(function initPetalRain() {
    const petals = ['🌸', '🌷', '✿', '🌺', '🪷', '💮', '✽'];
    let active = true;

    function dropPetal() {
        if (!active) return;
        const el = document.createElement('span');
        el.className = 'petal';
        el.textContent = petals[Math.floor(Math.random() * petals.length)];
        const left = rnd(0, 100);
        const dur = rnd(5, 10);
        const size = rnd(0.7, 1.4);
        el.style.cssText =
            `left:${left}vw;font-size:${size}rem;animation-duration:${dur.toFixed(1)}s;`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 500);
    }

    // Drop every 1.4s, but only keep ~6 petals alive at once
    setInterval(dropPetal, 1400);

    // Pause petals when tab is hidden (performance)
    document.addEventListener('visibilitychange', () => {
        active = !document.hidden;
    });
})();

// =============================================
// 13. SCROLL SPY — Active nav link highlight
// =============================================
(function initScrollSpy() {
    const sections = qsa('section[id]');
    const links = qsa('.nav-links a[href^="#"]');

    new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(l => {
                    const active = l.getAttribute('href') === `#${id}`;
                    l.style.color = active ? 'var(--rose)' : '';
                    l.style.fontWeight = active ? '700' : '';
                });
            }
        });
    }, { threshold: 0.45 }).observe;   // observe each section
    sections.forEach(s => new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            links.forEach(l => {
                const active = l.getAttribute('href') === `#${id}`;
                l.style.color = active ? 'var(--rose)' : '';
                l.style.fontWeight = active ? '700' : '';
            });
        });
    }, { threshold: 0.45 }).observe(s));
})();

// =============================================
// 14. MARQUEE — Pause on hover
// =============================================
(function initMarquee() {
    const track = qs('.marquee-track');
    if (!track) return;
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
})();

// =============================================
// 15. CONTACT FORM — WhatsApp Submit
// =============================================
(function initContactForm() {
    const form = qs('#contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = qs('#name', form)?.value.trim() || '';
        const phone = qs('#phone', form)?.value.trim() || '';
        const product = qs('#product', form)?.value || '';
        const message = qs('#message', form)?.value.trim() || '';

        let msg = `Hi! I'm ${name || 'a customer'} 🌸\n`;
        if (phone) msg += `My WhatsApp: ${phone}\n`;
        if (product) msg += `Interested in: ${product}\n`;
        if (message) msg += `Message: ${message}\n`;
        msg += `\n— via urs_truly_3464 website 🎀`;

        window.open(`https://wa.me/919514853619?text=${encodeURIComponent(msg)}`, '_blank');
        showSuccess(form);
        form.reset();

        // Button sparkle
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
            const r = btn.getBoundingClientRect();
            emitSparkle(r.left + r.width / 2, r.top + r.height / 2, 14);
        }
    });

    function showSuccess(form) {
        form.querySelectorAll('.success-msg').forEach(m => m.remove());
        const el = document.createElement('div');
        el.className = 'success-msg';
        el.style.cssText = 'display:block;';
        el.innerHTML = '🌸 Redirecting to WhatsApp... We\'ll get back to you! 💕';
        form.appendChild(el);
        setTimeout(() => {
            el.style.transition = 'opacity 0.5s';
            el.style.opacity = '0';
            setTimeout(() => el.remove(), 500);
        }, 4000);
    }
})();

// =============================================
// 16. ABOUT & WHY ICON — 3D Bounce on hover
// =============================================
(function initIconHover() {
    qsa('.about-card, .why-card').forEach(card => {
        const icon = card.querySelector('.about-icon, .why-icon');
        if (!icon) return;

        card.addEventListener('mouseenter', () => {
            icon.style.animation = 'none';
            // Force reflow
            void icon.offsetWidth;
            icon.style.animation = '';
        });
    });
})();

// =============================================
// 17. STATS SECTION — 3D POP on first hover
// =============================================
(function initStatsPop() {
    const row = qs('.stats-row');
    if (!row) return;

    row.addEventListener('mouseenter', () => {
        qsa('.stat-item', row).forEach((item, i) => {
            item.style.animation = 'none';
            void item.offsetWidth;
            item.style.animationDelay = `${i * 0.07}s`;
            item.style.animation = 'statPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
        });
    });

    row.addEventListener('mouseleave', () => {
        qsa('.stat-item', row).forEach(item => {
            item.style.animation = '';
        });
    });
})();

// =============================================
// 18. BUTTON — 3D Ripple Effect
// =============================================
(function initButtonRipple() {
    qsa('.btn').forEach(btn => {
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';

        btn.addEventListener('click', function (e) {
            const r = this.getBoundingClientRect();
            const size = Math.max(r.width, r.height) * 2;
            const x = e.clientX - r.left - size / 2;
            const y = e.clientY - r.top - size / 2;

            const ripple = document.createElement('span');
            ripple.style.cssText =
                `position:absolute;width:${size}px;height:${size}px;` +
                `left:${x}px;top:${y}px;` +
                `border-radius:50%;` +
                `background:rgba(255,255,255,0.35);` +
                `transform:scale(0);pointer-events:none;` +
                `animation:rippleOut 0.6s cubic-bezier(0.4,0,0.2,1) forwards;`;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });

    // Inject ripple keyframe once
    if (!qs('#ripple-style')) {
        const s = document.createElement('style');
        s.id = 'ripple-style';
        s.textContent = `@keyframes rippleOut{to{transform:scale(1);opacity:0}}`;
        document.head.appendChild(s);
    }
})();

// =============================================
// 19. SECTION TITLE — Staggered letter reveal
// =============================================
(function initSectionTitleAnimation() {
    // Only wrap if there's no em tag (to avoid breaking shimmer)
    qsa('.section-title').forEach(el => {
        if (el.querySelector('em')) return; // skip shimmer titles
        const text = el.innerHTML;
        // Don't wrap on mobile (perf)
        if (window.innerWidth < 768) return;

        el.innerHTML = text.split('').map((ch, i) => {
            const delay = (i * 0.03).toFixed(2);
            if (ch === '\n' || ch === '<') return ch;
            if (ch === ' ') return ' ';
            return `<span style="display:inline-block;transition:transform 0.4s ${delay}s,opacity 0.4s ${delay}s;opacity:0;transform:translateY(12px) rotateX(30deg)">${ch}</span>`;
        }).join('');

        new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            qsa('span', el).forEach(s => {
                s.style.opacity = '1';
                s.style.transform = 'translateY(0) rotateX(0deg)';
            });
        }, { threshold: 0.4 }).observe(el);
    });
})();

// =============================================
// 20. IMAGE — Progressive Load Blur-In
// =============================================
(function initImageLoad() {
    qsa('.product-img').forEach(img => {
        img.style.filter = 'blur(8px)';
        img.style.transition = 'filter 0.6s ease';

        if (img.complete && img.naturalHeight !== 0) {
            img.style.filter = 'blur(0)';
        } else {
            img.addEventListener('load', () => { img.style.filter = 'blur(0)'; });
        }
    });
})();

// =============================================
// 21. PAGE LOAD — Cinematic fade-in
// =============================================
(function initPageLoad() {
    document.body.style.opacity = '0';
    document.body.style.transform = 'scale(0.98)';
    document.body.style.transition = 'opacity 0.7s ease, transform 0.7s ease';

    window.addEventListener('load', () => {
        requestAnimationFrame(() => {
            document.body.style.opacity = '1';
            document.body.style.transform = 'scale(1)';

            // Trigger initial petal burst
            setTimeout(() => {
                for (let i = 0; i < 8; i++) {
                    setTimeout(() => {
                        const x = rnd(10, 90);
                        emitSparkle(window.innerWidth * x / 100, 0, 4);
                    }, i * 120);
                }
            }, 700);
        });
    });
})();

console.log('%c🎀 urs_truly_3464 %c Handmade with Love 🤍',
    'background:#d4829a;color:#fff;font-weight:700;padding:4px 12px;border-radius:20px 0 0 20px;font-family:serif;font-size:14px',
    'background:#f9d5e5;color:#b85c7a;font-weight:600;padding:4px 12px;border-radius:0 20px 20px 0;font-family:serif;font-size:14px');
