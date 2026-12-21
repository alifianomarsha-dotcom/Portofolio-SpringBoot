/**
 * Mesin Interaktif Portofolio Modern
 * Mengelola tema (mengikuti sistem & manual), partikel latar halus, aura kursor tipis,
 * kartu keahlian mengambang, timeline pendidikan, modal proyek, pratinjau CV, dan API kontak.
 */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsHoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ----------------------------------------------------------------------
       1. TEMA OTOMATIS (prefers-color-scheme) & TOGGLE MANUAL
       ---------------------------------------------------------------------- */
    const rootEl = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const sunIcon = document.getElementById('themeIconSun');
    const moonIcon = document.getElementById('themeIconMoon');
    const metaThemeColor = document.getElementById('metaThemeColor');

    function applyTheme(theme, persist) {
        rootEl.setAttribute('data-theme', theme);
        if (persist) {
            localStorage.setItem('portfolio-theme', theme);
        }
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'light' ? '#f6f3ec' : '#070a14');
        }
        if (sunIcon && moonIcon) {
            if (theme === 'light') {
                sunIcon.classList.add('d-none');
                moonIcon.classList.remove('d-none');
            } else {
                moonIcon.classList.add('d-none');
                sunIcon.classList.remove('d-none');
            }
        }
    }

    const storedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(storedTheme || (systemPrefersLight ? 'light' : 'dark'), false);

    requestAnimationFrame(() => {
        rootEl.classList.add('theme-animated');
    });

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(nextTheme, true);
            showToast(nextTheme === 'light' ? 'Tema terang Ivory Pearl aktif' : 'Tema gelap Midnight Obsidian aktif');
        });
    }

    /* ----------------------------------------------------------------------
       2. NOTIFIKASI TOAST MENGAMBANG
       ---------------------------------------------------------------------- */
    const toastEl = document.getElementById('luxuryToast');
    const toastTextEl = document.getElementById('luxuryToastText');
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl || !toastTextEl) return;
        toastTextEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, 3000);
    }

    /* ----------------------------------------------------------------------
       3. PROGRES GULIR & NAVBAR AKTIF
       ---------------------------------------------------------------------- */
    const scrollFill = document.getElementById('scrollProgressFill');
    const mainNavbar = document.getElementById('mainNavbar');
    const navLinks = document.querySelectorAll('.luxury-navbar .nav-link[data-section]');
    const navCollapse = document.getElementById('navMenu');

    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

        if (scrollFill) {
            scrollFill.style.width = pct.toFixed(2) + '%';
        }
        if (mainNavbar) {
            mainNavbar.classList.toggle('is-scrolled', scrollTop > 36);
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = ['profil', 'tentang', 'pendidikan', 'keahlian', 'proyek', 'kontak']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const targetId = entry.target.getAttribute('id');
                        navLinks.forEach((link) => {
                            link.classList.toggle('active', link.getAttribute('data-section') === targetId);
                        });
                    }
                });
            },
            { rootMargin: '-36% 0px -54% 0px', threshold: 0 }
        );
        sections.forEach((sec) => sectionObserver.observe(sec));
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navCollapse && navCollapse.classList.contains('show') && window.bootstrap) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    /* ----------------------------------------------------------------------
       4. PARTIKEL CANVAS HALUS (JUMLAH & KECERAHAN DIRENDAHKAN)
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('ambient-canvas');
    if (canvas && canvas.getContext && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let width = 0;
        let height = 0;
        let particles = [];
        let animFrameId = null;
        const pointer = { x: -9999, y: -9999, active: false };

        function initParticles() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = width < 768 ? 10 : 20;
            const palette = [
                '231, 198, 107', // Champagne Gold
                '52, 211, 153',  // Aurora Emerald
                '147, 163, 251'  // Royal Indigo
            ];

            particles = Array.from({ length: count }, (_, idx) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.18,
                vy: (Math.random() - 0.5) * 0.18,
                radius: 1 + Math.random() * 1.2,
                alpha: 0.12 + Math.random() * 0.14,
                color: palette[idx % palette.length]
            }));
        }

        function drawFrame() {
            ctx.clearRect(0, 0, width, height);
            const isLight = rootEl.getAttribute('data-theme') === 'light';
            const alphaScale = isLight ? 0.55 : 1;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < -10) p.x = width + 10;
                if (p.x > width + 10) p.x = -10;
                if (p.y < -10) p.y = height + 10;
                if (p.y > height + 10) p.y = -10;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * alphaScale).toFixed(3)})`;
                ctx.fill();

                if (pointer.active && supportsHoverPointer) {
                    const dx = pointer.x - p.x;
                    const dy = pointer.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 105) {
                        const lineAlpha = (1 - dist / 105) * 0.06 * alphaScale;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.strokeStyle = `rgba(${p.color}, ${lineAlpha.toFixed(3)})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            if (!document.hidden) {
                animFrameId = requestAnimationFrame(drawFrame);
            }
        }

        initParticles();
        drawFrame();

        window.addEventListener('resize', initParticles);

        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animFrameId) {
                cancelAnimationFrame(animFrameId);
                animFrameId = null;
            } else if (!document.hidden && !animFrameId) {
                drawFrame();
            }
        });

        if (supportsHoverPointer) {
            window.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse') return;
                pointer.x = e.clientX;
                pointer.y = e.clientY;
                pointer.active = true;
            }, { passive: true });
        }
    }

    /* ----------------------------------------------------------------------
       5. AURA KURSOR TIPIS & TILT 3D HALUS (NONAKTIF DI PERANGKAT SENTUH)
       ---------------------------------------------------------------------- */
    const cursorAura = document.getElementById('cursorAura');
    if (cursorAura && supportsHoverPointer && !prefersReducedMotion) {
        window.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            cursorAura.style.opacity = '1';
            cursorAura.style.left = e.clientX + 'px';
            cursorAura.style.top = e.clientY + 'px';
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            cursorAura.style.opacity = '0';
        });
    }

    document.querySelectorAll('.luxury-card').forEach((card) => {
        if (!supportsHoverPointer || prefersReducedMotion) return;

        const isTiltable = card.classList.contains('skill-card') || card.classList.contains('project-card');

        card.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mx', x + 'px');
            card.style.setProperty('--my', y + 'px');

            if (isTiltable) {
                const px = (x / rect.width - 0.5) * 2;
                const py = (y / rect.height - 0.5) * 2;
                // Tilt dibatasi maksimal 3 derajat agar tetap nyaman dibaca
                const rotateY = (px * 3).toFixed(2);
                const rotateX = (-py * 3).toFixed(2);
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            }
        });

        card.addEventListener('pointerleave', () => {
            if (isTiltable) {
                card.style.transform = '';
            }
        });
    });

    /* ----------------------------------------------------------------------
       6. EFEK MENGETIK PERAN DI HERO
       ---------------------------------------------------------------------- */
    const roleEl = document.getElementById('roleRotatorText');
    if (roleEl) {
        const roles = [
            'Backend Developer',
            'Java & Spring Boot Engineer',
            'RESTful API Builder',
            'Mahasiswa TRPL Semester 3'
        ];

        if (prefersReducedMotion) {
            roleEl.textContent = roles[0];
        } else {
            let roleIdx = 0;
            let charIdx = roles[0].length;
            let deleting = true;

            function tickRole() {
                const current = roles[roleIdx];
                if (deleting) {
                    charIdx--;
                    roleEl.textContent = current.slice(0, charIdx);
                    if (charIdx <= 0) {
                        deleting = false;
                        roleIdx = (roleIdx + 1) % roles.length;
                        setTimeout(tickRole, 340);
                        return;
                    }
                    setTimeout(tickRole, 35);
                } else {
                    charIdx++;
                    roleEl.textContent = current.slice(0, charIdx);
                    if (charIdx >= current.length) {
                        deleting = true;
                        setTimeout(tickRole, 2300);
                        return;
                    }
                    setTimeout(tickRole, 58);
                }
            }
            setTimeout(tickRole, 2100);
        }
    }

    /* ----------------------------------------------------------------------
       7. TIMELINE PENDIDIKAN (PERIODE & IKON JENJANG)
       ---------------------------------------------------------------------- */
    document.querySelectorAll('#educationTimeline .timeline-entry').forEach((item) => {
        const raw = item.getAttribute('data-edu') || '';
        const match = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
        if (match) {
            const titleEl = item.querySelector('.timeline-title');
            const periodEl = item.querySelector('.timeline-period');
            if (titleEl && periodEl) {
                titleEl.textContent = match[1].trim();
                periodEl.textContent = match[2].trim();
                periodEl.classList.remove('d-none');
            }
        }

        const iconSlot = item.querySelector('.js-edu-icon');
        if (iconSlot) {
            if (/politeknik|universitas|institut/i.test(raw)) {
                iconSlot.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>';
            } else if (/smk|sma|ma/i.test(raw)) {
                iconSlot.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>';
            } else {
                iconSlot.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>';
            }
        }
    });

    /* ----------------------------------------------------------------------
       8. KEAHLIAN: IKON, POPOVER MENGAMBANG, FILTER & PANEL SOROTAN
       ---------------------------------------------------------------------- */
    const skillProfiles = [
        {
            match: /java|spring/i,
            category: 'Backend Architecture',
            desc: 'Membangun aplikasi server-side, dependency injection, controller MVC, serta layanan RESTful API terstruktur dengan Spring Boot.',
            tags: ['Java 21', 'Spring Boot', 'REST API', 'Thymeleaf'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>'
        },
        {
            match: /html|css|bootstrap|frontend/i,
            category: 'Frontend Craft',
            desc: 'Menyusun antarmuka web semantik, tata letak responsif modern, tipografi rapi, serta styling CSS3 yang nyaman di semua layar.',
            tags: ['HTML5', 'CSS3', 'Responsive UI', 'Bootstrap'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>'
        },
        {
            match: /crud|sistem/i,
            category: 'Application Logic',
            desc: 'Merancang alur Create, Read, Update, dan Delete lengkap dengan validasi input, status HTTP terstandar, dan service layer.',
            tags: ['CRUD', 'Validasi Data', 'HTTP Status', 'Service Layer'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="14" y1="4" x2="10" y2="20"></line></svg>'
        },
        {
            match: /mysql|sql|basis data|database/i,
            category: 'Database Engineering',
            desc: 'Merancang skema tabel relasional, query SQL terstruktur, integritas data, serta pemodelan entitas sistem informasi.',
            tags: ['MySQL', 'Relasi Tabel', 'SQL Query', 'Normalisasi'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>'
        },
        {
            match: /git|github/i,
            category: 'Version Control',
            desc: 'Mengelola riwayat perubahan kode, branching kolaboratif, commit terstruktur, dan sinkronisasi repositori.',
            tags: ['Git', 'GitHub', 'Branching', 'Version History'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M13 6h3a2 2 0 0 1 2 2v7"></path><line x1="6" y1="9" x2="6" y2="21"></line></svg>'
        },
        {
            match: /office|word|excel|powerpoint/i,
            category: 'Productivity & Docs',
            desc: 'Penyusunan dokumentasi teknis, pengolahan data terstruktur, pelaporan proyek, serta presentasi profesional.',
            tags: ['Dokumentasi', 'Spreadsheet', 'Laporan Teknis', 'Presentasi'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>'
        }
    ];

    function getSkillMeta(name, level) {
        const matched = skillProfiles.find((item) => item.match.test(name)) || {
            category: 'Kompetensi Teknis',
            desc: `Penerapan ${name} dalam pengembangan proyek perangkat lunak yang terstruktur dan efisien.`,
            tags: [name, 'Implementasi Praktis'],
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
        };

        const normalized = (level || '').toLowerCase();
        let pct = 72;
        let badgeClass = 'level-menengah';
        if (normalized.includes('mahir')) {
            pct = 92;
            badgeClass = 'level-mahir';
        } else if (normalized.includes('menengah')) {
            pct = 74;
            badgeClass = 'level-menengah';
        } else if (normalized.includes('dasar')) {
            pct = 56;
            badgeClass = 'level-dasar';
        }

        return { ...matched, pct, badgeClass };
    }

    const skillCols = Array.from(document.querySelectorAll('#skillsGrid .skill-col'));
    const spotlightPanel = document.getElementById('skillSpotlight');
    const spotlightTitle = document.getElementById('spotlightTitle');
    const spotlightCategory = document.getElementById('spotlightCategory');
    const spotlightLevelBadge = document.getElementById('spotlightLevelBadge');
    const spotlightDesc = document.getElementById('spotlightDesc');
    const spotlightTags = document.getElementById('spotlightTags');
    const spotlightPct = document.getElementById('spotlightPct');
    const closeSpotlightBtn = document.getElementById('closeSpotlightBtn');

    let pinnedCard = null;

    function adjustPopoverDirection(card) {
        const rect = card.getBoundingClientRect();
        card.classList.toggle('popover-below', rect.top < 230);
    }

    function openSpotlight(col, card, meta) {
        const name = col.getAttribute('data-skill-name') || '';
        const level = col.getAttribute('data-skill-level') || '';

        if (pinnedCard === card && spotlightPanel && spotlightPanel.classList.contains('is-open')) {
            closeSpotlight();
            return;
        }

        if (pinnedCard) {
            pinnedCard.classList.remove('is-pinned');
            pinnedCard.setAttribute('aria-expanded', 'false');
            const prevSlot = pinnedCard.closest('.skill-float-slot');
            if (prevSlot) prevSlot.classList.remove('is-pinned');
        }

        pinnedCard = card;
        card.classList.add('is-pinned');
        card.setAttribute('aria-expanded', 'true');
        const slot = card.closest('.skill-float-slot');
        if (slot) slot.classList.add('is-pinned');

        if (spotlightPanel) {
            spotlightCategory.textContent = meta.category;
            spotlightTitle.textContent = name;
            spotlightDesc.textContent = meta.desc;
            spotlightPct.textContent = meta.pct + '%';

            spotlightLevelBadge.textContent = 'Level: ' + level;
            spotlightLevelBadge.className = 'skill-level-badge ' + meta.badgeClass;

            spotlightTags.innerHTML = '';
            meta.tags.forEach((tag) => {
                const chip = document.createElement('span');
                chip.className = 'spotlight-tag-chip';
                chip.textContent = tag;
                spotlightTags.appendChild(chip);
            });

            spotlightPanel.classList.add('is-open');
        }
    }

    function closeSpotlight() {
        if (pinnedCard) {
            pinnedCard.classList.remove('is-pinned');
            pinnedCard.setAttribute('aria-expanded', 'false');
            const slot = pinnedCard.closest('.skill-float-slot');
            if (slot) slot.classList.remove('is-pinned');
            pinnedCard = null;
        }
        if (spotlightPanel) {
            spotlightPanel.classList.remove('is-open');
        }
    }

    if (closeSpotlightBtn) {
        closeSpotlightBtn.addEventListener('click', closeSpotlight);
    }

    skillCols.forEach((col, idx) => {
        const name = col.getAttribute('data-skill-name') || '';
        const level = col.getAttribute('data-skill-level') || '';
        const meta = getSkillMeta(name, level);

        const floatSlot = col.querySelector('.skill-float-slot');
        if (floatSlot) {
            floatSlot.style.setProperty('--float-delay', (idx * 0.85).toFixed(2) + 's');
            floatSlot.style.setProperty('--float-duration', (6.8 + (idx % 3) * 0.75).toFixed(2) + 's');
        }

        const card = col.querySelector('.skill-card');
        const iconBox = col.querySelector('.js-skill-icon');
        const catEl = col.querySelector('.js-skill-category');
        const pctEl = col.querySelector('.js-skill-pct');
        const barEl = col.querySelector('.js-skill-bar');
        const trackEl = col.querySelector('.skill-meter-track');
        const popPctEl = col.querySelector('.js-popover-pct');
        const popDescEl = col.querySelector('.js-popover-desc');

        if (iconBox) iconBox.innerHTML = meta.icon;
        if (catEl) catEl.textContent = meta.category;
        if (pctEl) pctEl.textContent = meta.pct + '%';
        if (popPctEl) popPctEl.textContent = meta.pct + '%';
        if (popDescEl) popDescEl.textContent = meta.desc;
        if (barEl) barEl.setAttribute('data-target-width', meta.pct + '%');
        if (trackEl) trackEl.setAttribute('aria-valuenow', String(meta.pct));

        if (card) {
            card.addEventListener('mouseenter', () => adjustPopoverDirection(card));
            card.addEventListener('focus', () => adjustPopoverDirection(card));
            card.addEventListener('click', () => openSpotlight(col, card, meta));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSpotlight(col, card, meta);
                }
            });
        }
    });

    const filterButtons = document.querySelectorAll('.skill-filter-btn[data-filter]');
    const summaryTextEl = document.getElementById('skillsSummaryText');
    const countLabelEl = document.getElementById('skillsCountLabel');
    const skillsEmptyState = document.getElementById('skillsEmptyState');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            let visibleCount = 0;
            skillCols.forEach((col) => {
                const level = col.getAttribute('data-skill-level') || '';
                const match = filter === 'all' || level.toLowerCase() === filter.toLowerCase();
                col.classList.toggle('is-filtered-out', !match);
                if (match) visibleCount++;
            });

            if (skillsEmptyState) {
                skillsEmptyState.classList.toggle('d-none', visibleCount > 0);
            }

            if (pinnedCard) {
                const pinnedCol = pinnedCard.closest('.skill-col');
                if (pinnedCol && pinnedCol.classList.contains('is-filtered-out')) {
                    closeSpotlight();
                }
            }

            if (summaryTextEl) {
                summaryTextEl.textContent = filter === 'all'
                    ? 'Menampilkan seluruh keahlian aktif'
                    : `Menampilkan keahlian dengan tingkat "${filter}"`;
            }
            if (countLabelEl) {
                countLabelEl.textContent = `${visibleCount} Keahlian`;
            }
        });
    });

    /* ----------------------------------------------------------------------
       9. PROYEK: THUMBNAIL KHUSUS, TECH CHIPS & MODAL DETAIL
       ---------------------------------------------------------------------- */
    const projectModalEl = document.getElementById('projectDetailModal');
    const projectModal = projectModalEl && window.bootstrap ? new bootstrap.Modal(projectModalEl) : null;
    const projectContactJump = document.getElementById('projectContactJump');

    if (projectContactJump && projectModal) {
        projectContactJump.addEventListener('click', (e) => {
            e.preventDefault();
            projectModal.hide();
            const kontakEl = document.getElementById('kontak');
            if (kontakEl) {
                setTimeout(() => {
                    kontakEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                }, 180);
            }
        });
    }

    const thumbGradients = [
        'linear-gradient(135deg, rgba(147, 163, 251, 0.28) 0%, rgba(52, 211, 153, 0.22) 100%)',
        'linear-gradient(135deg, rgba(231, 198, 107, 0.26) 0%, rgba(147, 163, 251, 0.24) 100%)',
        'linear-gradient(135deg, rgba(52, 211, 153, 0.25) 0%, rgba(231, 198, 107, 0.24) 100%)'
    ];

    document.querySelectorAll('.project-card').forEach((card, idx) => {
        const title = card.getAttribute('data-project-title') || '';
        const tech = card.getAttribute('data-project-tech') || '';

        const thumbEl = card.querySelector('.js-project-thumb');
        const thumbIconEl = card.querySelector('.js-project-icon');
        if (thumbEl) {
            thumbEl.style.background = thumbGradients[idx % thumbGradients.length];
        }
        if (thumbIconEl) {
            if (/api|rest|http/i.test(title + ' ' + tech)) {
                thumbIconEl.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="14" y1="4" x2="10" y2="20"></line></svg>';
            } else if (/inventaris|kebun|data|crud/i.test(title + ' ' + tech)) {
                thumbIconEl.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>';
            } else {
                thumbIconEl.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>';
            }
        }

        const chipsWrap = card.querySelector('.js-tech-chips');
        const rawTech = (chipsWrap && chipsWrap.getAttribute('data-tech-raw')) || '';
        if (chipsWrap && rawTech) {
            chipsWrap.innerHTML = '';
            rawTech.split(',').map((t) => t.trim()).filter(Boolean).forEach((item) => {
                const span = document.createElement('span');
                span.className = 'tech-chip';
                span.textContent = item;
                chipsWrap.appendChild(span);
            });
        }

        function openProjectModal() {
            if (!projectModal) return;
            const desc = card.getAttribute('data-project-desc') || '';
            const num = parseInt(card.getAttribute('data-project-num') || '1', 10);

            document.getElementById('projectModalIndex').textContent = num < 10 ? 'PROYEK 0' + num : 'PROYEK ' + num;
            document.getElementById('projectModalTitle').textContent = title;
            document.getElementById('projectModalDesc').textContent = desc;

            const modalTechs = document.getElementById('projectModalTechs');
            modalTechs.innerHTML = '';
            tech.split(',').map((t) => t.trim()).filter(Boolean).forEach((item) => {
                const span = document.createElement('span');
                span.className = 'tech-chip';
                span.textContent = item;
                modalTechs.appendChild(span);
            });

            projectModal.show();
        }

        card.addEventListener('click', openProjectModal);
    });

    /* ----------------------------------------------------------------------
       10. TOMBOL UNDUH / PRATINJAU CV
       ---------------------------------------------------------------------- */
    const downloadCvBtn = document.getElementById('downloadCvBtn');
    const cvModalEl = document.getElementById('cvPreviewModal');
    const cvModal = cvModalEl && window.bootstrap ? new bootstrap.Modal(cvModalEl) : null;
    const printCvBtn = document.getElementById('printCvBtn');

    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', (e) => {
            const customUrl = (downloadCvBtn.getAttribute('data-cv-url') || '').trim();
            if (customUrl) {
                downloadCvBtn.setAttribute('href', customUrl);
                downloadCvBtn.setAttribute('download', '');
                return;
            }
            e.preventDefault();
            const cvSummary = document.getElementById('cvDynamicSummary');
            if (cvSummary) {
                const skills = skillCols.map((c) => `${c.getAttribute('data-skill-name')} (${c.getAttribute('data-skill-level')})`);
                const projects = Array.from(document.querySelectorAll('.project-card')).map((p) => p.getAttribute('data-project-title'));
                cvSummary.innerHTML = '';
                const buildList = (heading, items) => {
                    const wrap = document.createElement('div');
                    wrap.className = 'mb-3';
                    const title = document.createElement('div');
                    title.className = 'font-mono-tag fw-bold mb-1';
                    title.style.cssText = 'font-size: 0.85rem; color: var(--accent-gold);';
                    title.textContent = heading;
                    const p = document.createElement('p');
                    p.style.cssText = 'color: var(--text-secondary); font-size: 0.95rem; margin: 0;';
                    p.textContent = items.join(' • ');
                    wrap.appendChild(title);
                    wrap.appendChild(p);
                    return wrap;
                };
                if (skills.length) cvSummary.appendChild(buildList('KEAHLIAN UTAMA', skills));
                if (projects.length) cvSummary.appendChild(buildList('PROYEK TERBANGUN', projects));
            }
            if (cvModal) {
                cvModal.show();
            }
        });
    }

    if (printCvBtn && cvModal) {
        printCvBtn.addEventListener('click', () => {
            cvModal.hide();
            setTimeout(() => {
                window.print();
            }, 250);
        });
    }

    /* ----------------------------------------------------------------------
       11. ANIMASI REVEAL ON SCROLL & PROGRESS BAR KEAHLIAN
       ---------------------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        entry.target.querySelectorAll('.js-skill-bar').forEach((bar) => {
                            const target = bar.getAttribute('data-target-width') || '70%';
                            requestAnimationFrame(() => {
                                bar.style.width = target;
                            });
                        });
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
        document.querySelectorAll('.js-skill-bar').forEach((bar) => {
            bar.style.width = bar.getAttribute('data-target-width') || '70%';
        });
    }

    /* ----------------------------------------------------------------------
       12. SALIN KONTAK, VALIDASI KLIEN RAMAH & KIRIM KE POST /api/contact
       ---------------------------------------------------------------------- */
    document.querySelectorAll('.js-copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const text = btn.getAttribute('data-copy') || '';
            if (!text) return;
            try {
                await navigator.clipboard.writeText(text);
                const original = btn.textContent;
                btn.textContent = 'Tersalin!';
                showToast('Disalin ke clipboard: ' + text);
                setTimeout(() => { btn.textContent = original; }, 1700);
            } catch {
                showToast('Salin secara manual: ' + text);
            }
        });
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const namaInput = document.getElementById('nama');
        const emailInput = document.getElementById('email');
        const pesanInput = document.getElementById('pesan');

        function setFieldError(input, errId, msg) {
            const errEl = document.getElementById(errId);
            if (input) input.classList.toggle('is-invalid', Boolean(msg));
            if (errEl) errEl.textContent = msg || '';
        }

        function validateClientSide() {
            let firstInvalid = null;
            const namaVal = namaInput.value.trim();
            const emailVal = emailInput.value.trim();
            const pesanVal = pesanInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!namaVal) {
                setFieldError(namaInput, 'err-nama', 'Mohon isi nama lengkap Anda.');
                firstInvalid = firstInvalid || namaInput;
            } else {
                setFieldError(namaInput, 'err-nama', '');
            }

            if (!emailVal) {
                setFieldError(emailInput, 'err-email', 'Mohon isi alamat email Anda.');
                firstInvalid = firstInvalid || emailInput;
            } else if (!emailPattern.test(emailVal)) {
                setFieldError(emailInput, 'err-email', 'Format email belum sesuai (contoh: nama@domain.com).');
                firstInvalid = firstInvalid || emailInput;
            } else {
                setFieldError(emailInput, 'err-email', '');
            }

            if (!pesanVal) {
                setFieldError(pesanInput, 'err-pesan', 'Mohon tuliskan pesan yang ingin dikirim.');
                firstInvalid = firstInvalid || pesanInput;
            } else {
                setFieldError(pesanInput, 'err-pesan', '');
            }

            if (firstInvalid) {
                firstInvalid.focus();
                return false;
            }
            return true;
        }

        [namaInput, emailInput, pesanInput].forEach((input) => {
            if (!input) return;
            input.addEventListener('input', () => {
                setFieldError(input, 'err-' + input.id, '');
            });
        });

        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const statusEl = document.getElementById('contactStatus');
            const submitBtn = document.getElementById('contactSubmitBtn');
            const btnLabel = document.getElementById('contactBtnLabel');
            const btnSpinner = document.getElementById('contactBtnSpinner');

            statusEl.innerHTML = '';
            if (!validateClientSide()) {
                showToast('Mohon lengkapi kolom yang ditandai.');
                return;
            }

            const payload = {
                nama: namaInput.value.trim(),
                email: emailInput.value.trim(),
                pesan: pesanInput.value.trim()
            };

            submitBtn.disabled = true;
            btnLabel.textContent = 'Mengirim...';
            if (btnSpinner) btnSpinner.classList.remove('d-none');

            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (res.ok) {
                    statusEl.innerHTML = '<div class="alert alert-success border-0" style="background: rgba(52, 211, 153, 0.16); color: var(--text-primary); border-radius: 12px;">Pesan berhasil terkirim! Terima kasih telah menghubungi saya.</div>';
                    showToast('Pesan berhasil dikirim!');
                    this.reset();
                } else {
                    const escapeHtml = (s) => String(s)
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;');
                    let errorMsg = 'Terjadi kesalahan saat memvalidasi pesan.';
                    try {
                        const err = await res.json();
                        if (err && typeof err === 'object') {
                            errorMsg = Object.entries(err)
                                .map(([field, msg]) => `<strong>${escapeHtml(field)}</strong>: ${escapeHtml(msg)}`)
                                .join('<br>');
                        }
                    } catch {
                        // Gunakan pesan bawaan jika respons bukan JSON
                    }
                    statusEl.innerHTML = `<div class="alert alert-danger border-0" style="background: rgba(253, 164, 175, 0.18); color: var(--text-primary); border-radius: 12px;">${errorMsg}</div>`;
                    showToast('Periksa kembali data formulir.');
                }
            } catch {
                statusEl.innerHTML = '<div class="alert alert-danger border-0" style="background: rgba(253, 164, 175, 0.18); color: var(--text-primary); border-radius: 12px;">Gagal terhubung ke server. Pastikan aplikasi Spring Boot sedang berjalan.</div>';
            } finally {
                submitBtn.disabled = false;
                btnLabel.textContent = 'Kirim Pesan';
                if (btnSpinner) btnSpinner.classList.add('d-none');
            }
        });
    }
})();
