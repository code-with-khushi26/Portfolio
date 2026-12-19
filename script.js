document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Theme Switcher (Dark / Light Mode)
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('portfolio-theme');

    // Default to dark theme
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            themeToggleBtn.classList.remove('theme-spin');
            void themeToggleBtn.offsetWidth;
            themeToggleBtn.classList.add('theme-spin');
            setTimeout(() => themeToggleBtn.classList.remove('theme-spin'), 380);
            setTheme(newTheme);
        });
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
            themeToggleBtn.innerHTML = theme === 'dark'
                ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
                : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
        }
    }

    // ----------------------------------------------------
    // 2. Mobile Navigation Toggle & Auto-Close
    // ----------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');

    function closeMobileNav() {
        if (mobileMenuBtn && mainNav) {
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mainNav.classList.remove('nav-open');
        }
    }

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
            mainNav.classList.toggle('nav-open');
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });

        document.addEventListener('click', (e) => {
            if (mainNav.classList.contains('nav-open') &&
                !mainNav.contains(e.target) &&
                !mobileMenuBtn.contains(e.target)) {
                closeMobileNav();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mainNav.classList.contains('nav-open')) {
                closeMobileNav();
            }
        });
    }

    // Highlight Active Link in Navigation
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.site-header nav a');
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ----------------------------------------------------
    // 3. Resume Modal Logic
    // ----------------------------------------------------
    const resumeButtons = document.querySelectorAll('.btn-resume:not(a), .trigger-resume');
    const resumeModal = document.getElementById('resume-modal');
    const modalCloseBtn = document.getElementById('modal-close');

    function closeResumeModal() {
        if (resumeModal) {
            resumeModal.classList.remove('modal-active');
            document.body.style.overflow = '';
        }
    }
    window.closeResumeModal = closeResumeModal;

    if (resumeModal) {
        resumeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                closeMobileNav();
                resumeModal.classList.add('modal-active');
                document.body.style.overflow = 'hidden';
            });
        });

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeResumeModal);
        }

        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                closeResumeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && resumeModal.classList.contains('modal-active')) {
                closeResumeModal();
            }
        });
    }

    // ----------------------------------------------------
    // 4. Skills Interactive Filtering (skills.html)
    // ----------------------------------------------------
    const filterTabs = document.querySelectorAll('.filter-tab');
    const skillGroups = document.querySelectorAll('.skill-group');

    if (filterTabs.length > 0) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                filterTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const filterValue = tab.getAttribute('data-filter');

                skillGroups.forEach(group => {
                    const category = group.getAttribute('data-category');
                    group.classList.remove('filter-enter');
                    if (filterValue === 'all' || category === filterValue) {
                        group.style.display = 'block';
                        group.style.opacity = '1';
                        group.style.transform = '';
                        group.classList.add('reveal-visible');
                        void group.offsetWidth;
                        group.classList.add('filter-enter');
                    } else {
                        group.style.display = 'none';
                    }
                });
            });
        });
    }

    // ----------------------------------------------------
    // 5. Contact Form Validation & Feedback (if present)
    // ----------------------------------------------------
    const contactForm = document.getElementById('portfolio-contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                showFormFeedback('Please fill out all required fields.', 'error');
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const origText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = origText;
                showFormFeedback('Thank you! Your message has been sent successfully.', 'success');
            }, 1000);
        });
    }

    function showFormFeedback(msg, type) {
        if (!formFeedback) return;
        formFeedback.textContent = msg;
        formFeedback.className = `form-feedback feedback-${type}`;
        formFeedback.style.display = 'block';
        setTimeout(() => {
            if (type === 'success') {
                formFeedback.style.display = 'none';
            }
        }, 6000);
    }

    // ----------------------------------------------------
    // 6. Copy to Clipboard Helper (with HTTP fallback)
    // ----------------------------------------------------
    window.copyToClipboard = function (text, element) {
        const showCopied = () => {
            const originalText = element.getAttribute('data-tooltip') || element.innerText;
            element.setAttribute('data-tooltip', originalText);
            element.innerText = 'Copied!';
            element.classList.add('copied');
            setTimeout(() => {
                element.innerText = originalText;
                element.classList.remove('copied');
            }, 2000);
        };

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(showCopied).catch(() => fallbackCopy(text, showCopied));
        } else {
            fallbackCopy(text, showCopied);
        }
    };

    function fallbackCopy(text, onSuccess) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try {
            if (document.execCommand('copy')) {
                onSuccess();
            }
        } catch (err) {
            console.error('Copy failed: ', err);
        }
        document.body.removeChild(textarea);
    }

    // ----------------------------------------------------
    // 7. Scroll Progress Bar & Sticky Header Elevation
    // ----------------------------------------------------
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const siteHeader = document.querySelector('.site-header');

    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);

    let scrollTicking = false;
    function updateScrollUI() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
        progressBar.style.transform = `scaleX(${progress})`;

        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', scrollTop > 18);
        }
        scrollTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });
    updateScrollUI();

    // ----------------------------------------------------
    // 8. Staggered Scroll Reveal Animations
    // ----------------------------------------------------
    const revealSelectors = [
        '.hero-col-left',
        '.hero-col-center',
        '.hero-col-right',
        '.hero-stats-strip',
        '.hero-photo-container',
        '.hero-info-col',
        '.hero-quote-col',
        '.about-text-column',
        '.about-photo-column',
        '.page-header',
        '.filter-tabs',
        '.section-heading',
        '.building-section-title',
        '.experience-section-title',
        '.spotlight-card',
        '.building-card',
        '.education-card',
        '.skill-group',
        '.work-card',
        '.project-card',
        '.contact-info-card',
        '.link-chip'
    ];

    const revealElements = Array.from(document.querySelectorAll(revealSelectors.join(',')));

    if (revealElements.length > 0) {
        // Assign subtle stagger delays within each parent container
        const parentCounts = new WeakMap();
        revealElements.forEach(el => {
            el.classList.add('reveal');
            const parent = el.parentElement;
            if (parent) {
                const count = parentCounts.get(parent) || 0;
                const delay = Math.min(count * 75, 420);
                el.style.setProperty('--reveal-delay', `${delay}ms`);
                parentCounts.set(parent, count + 1);
            }
        });

        const clearRevealDelay = (el) => {
            const delayStr = el.style.getPropertyValue('--reveal-delay');
            const delayMs = parseInt(delayStr, 10) || 0;
            setTimeout(() => {
                el.style.removeProperty('--reveal-delay');
                el.style.willChange = 'auto';
            }, delayMs + 700);
        };

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealElements.forEach(el => el.classList.add('reveal-visible'));
        } else {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal-visible');
                        clearRevealDelay(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.08,
                rootMargin: '0px 0px -28px 0px'
            });

            revealElements.forEach(el => observer.observe(el));

            // Immediately reveal anything already near/above viewport on load
            requestAnimationFrame(() => {
                const viewH = window.innerHeight || document.documentElement.clientHeight;
                revealElements.forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < viewH * 0.96) {
                        el.classList.add('reveal-visible');
                        clearRevealDelay(el);
                        observer.unobserve(el);
                    }
                });
            });
        }
    }

    // ----------------------------------------------------
    // 9. Interactive Card Spotlight Glow & Gentle 3D Tilt
    // ----------------------------------------------------
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (hasFinePointer && !prefersReducedMotion) {
        const interactiveCards = document.querySelectorAll(
            '.spotlight-card, .building-card, .education-card, .skill-group, .work-card, .project-card, .contact-info-card'
        );

        interactiveCards.forEach(card => {
            let rafId = null;

            card.addEventListener('pointerenter', () => {
                card.classList.add('is-hovered');
            });

            card.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse') return;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(() => {
                    card.style.setProperty('--mx', `${x}px`);
                    card.style.setProperty('--my', `${y}px`);

                    const normX = (x / rect.width) - 0.5;
                    const normY = (y / rect.height) - 0.5;
                    const tiltX = (-normY * 4.5).toFixed(2);
                    const tiltY = (normX * 4.5).toFixed(2);
                    card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
                });
            });

            card.addEventListener('pointerleave', () => {
                if (rafId) cancelAnimationFrame(rafId);
                card.classList.remove('is-hovered');
                card.style.transform = '';
            });
        });
    }

    // ----------------------------------------------------
    // 10. Touch & Click Sparkle Burst Effect (Canvas)
    // ----------------------------------------------------
    if (!prefersReducedMotion) {
        const canvas = document.createElement('canvas');
        canvas.className = 'sparkle-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        const particles = [];
        const MAX_PARTICLES = 180;
        let animating = false;

        function getPalette() {
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            return isLight
                ? ['#D97706', '#F59E0B', '#4F46E5', '#7C3AED', '#6366F1']
                : ['#FACC15', '#FEF08A', '#FFFFFF', '#818CF8', '#C084FC', '#A5B4FC'];
        }

        function drawFourPointStar(context, radius) {
            const inner = radius * 0.28;
            context.beginPath();
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const r = i % 2 === 0 ? radius : inner;
                const px = Math.cos(angle) * r;
                const py = Math.sin(angle) * r;
                if (i === 0) context.moveTo(px, py);
                else context.lineTo(px, py);
            }
            context.closePath();
            context.fill();
        }

        function spawnSparkle(x, y) {
            if (particles.length >= MAX_PARTICLES) {
                particles.shift();
            }
            const palette = getPalette();
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.45 + Math.random() * 1.4;
            const size = 3.8 + Math.random() * 4.8;

            particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 0.35,
                size,
                rotation: Math.random() * Math.PI * 2,
                vr: (Math.random() - 0.5) * 0.22,
                life: 0,
                maxLife: 28 + Math.random() * 18,
                color: palette[Math.floor(Math.random() * palette.length)],
                shape: Math.random() < 0.68 ? 'star' : 'dot',
                twinkleSpeed: 0.25 + Math.random() * 0.28,
                twinkleOffset: Math.random() * Math.PI * 2
            });
        }

        function startLoop() {
            if (animating) return;
            animating = true;
            requestAnimationFrame(tick);
        }

        function tick() {
            ctx.clearRect(0, 0, width, height);

            // Star & stardust particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life += 1;
                const t = p.life / p.maxLife;
                if (t >= 1) {
                    particles.splice(i, 1);
                    continue;
                }

                p.vx *= 0.945;
                p.vy *= 0.945;
                p.vy += 0.05; // subtle floaty gravity
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.vr;

                const twinkle = 0.72 + 0.28 * Math.sin(p.life * p.twinkleSpeed + p.twinkleOffset);
                const scale = (1 - Math.pow(t, 1.7)) * twinkle;
                const alpha = Math.min(1, (1 - t) * 1.25) * twinkle;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.globalAlpha = alpha;
                ctx.fillStyle = p.color;
                ctx.shadowBlur = p.shape === 'star' ? 10 : 6;
                ctx.shadowColor = p.color;

                if (p.shape === 'star') {
                    drawFourPointStar(ctx, p.size * scale);
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, Math.max(1, p.size * 0.34 * scale), 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }

            if (particles.length > 0) {
                requestAnimationFrame(tick);
            } else {
                animating = false;
                ctx.clearRect(0, 0, width, height);
            }
        }

        // Sparkle trail strictly while sliding / moving (no click burst)
        let lastTrailTime = 0;
        let lastTrailX = null;
        let lastTrailY = null;

        function handleSlideSparkle(x, y, isTouch) {
            const now = performance.now();
            const minInterval = isTouch ? 24 : 50;
            if (now - lastTrailTime < minInterval) return;

            if (lastTrailX === null || lastTrailY === null) {
                lastTrailX = x;
                lastTrailY = y;
                return;
            }

            const dx = x - lastTrailX;
            const dy = y - lastTrailY;
            const distSq = dx * dx + dy * dy;
            const minDistSq = isTouch ? 64 : 225;
            if (distSq < minDistSq) return;

            lastTrailTime = now;
            lastTrailX = x;
            lastTrailY = y;

            spawnSparkle(x, y);
            if (isTouch) {
                spawnSparkle(x + (Math.random() - 0.5) * 12, y + (Math.random() - 0.5) * 12);
            }
            startLoop();
        }

        document.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return; // handled by touchmove for smooth mobile sliding
            handleSlideSparkle(e.clientX, e.clientY, false);
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            if (e.touches.length === 0) return;
            const touch = e.touches[0];
            handleSlideSparkle(touch.clientX, touch.clientY, true);
        }, { passive: true });

        document.addEventListener('touchend', () => {
            lastTrailX = null;
            lastTrailY = null;
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            lastTrailX = null;
            lastTrailY = null;
        }, { passive: true });
    }

    // ----------------------------------------------------
    // 11. Interactive About Page (Tabs, Exploring Pills & Focus Cards)
    // ----------------------------------------------------
    const aboutTabs = document.querySelectorAll('.about-tab');
    const aboutPanels = document.querySelectorAll('.about-tab-panel');
    if (aboutTabs.length > 0) {
        aboutTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.getAttribute('data-about-tab');
                aboutTabs.forEach(t => {
                    const isActive = t === tab;
                    t.classList.toggle('active', isActive);
                    t.setAttribute('aria-selected', String(isActive));
                });
                aboutPanels.forEach(panel => {
                    const match = panel.getAttribute('data-about-panel') === target;
                    panel.hidden = !match;
                    panel.classList.toggle('active', match);
                });
            });
        });
    }

    const explorePills = document.querySelectorAll('.explore-pill');
    const exploreDetail = document.getElementById('explore-detail');
    if (explorePills.length > 0 && exploreDetail) {
        explorePills.forEach(pill => {
            pill.addEventListener('click', () => {
                explorePills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                const text = pill.getAttribute('data-explore') || '';
                const colonIdx = text.indexOf(':');
                if (colonIdx !== -1) {
                    const label = text.slice(0, colonIdx + 1);
                    const rest = text.slice(colonIdx + 1);
                    exploreDetail.innerHTML = '';
                    const strong = document.createElement('strong');
                    strong.textContent = label;
                    exploreDetail.appendChild(strong);
                    exploreDetail.appendChild(document.createTextNode(rest));
                } else {
                    exploreDetail.textContent = text;
                }
            });
        });
    }

    const focusCards = document.querySelectorAll('.interactive-focus-card');
    if (focusCards.length > 0) {
        focusCards.forEach(card => {
            const activate = () => {
                focusCards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            };
            card.addEventListener('click', activate);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activate();
                }
            });
        });
    }
});
