/**
 * =====================================================================
 * ADITYA SHARMA — INTERACTION, 3D WEBGL, DIRECTORY & ANIMATION ENGINE
 * =====================================================================
 */
(function () {
  'use strict';

  const config = window.SITE_CONFIG || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -----------------------------------------------------------------
     1. SVG SUBJECT EMBLEM LIBRARY (For MBBS Resource Directory)
     ----------------------------------------------------------------- */
  function getSubjectSvg(iconKey) {
    const icons = {
      anatomy:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v18M8 7c0-2 8-2 8 0M7 13c2-1 8-1 10 0M9 19c1.5-1 4.5-1 6 0"/></svg>',
      physiology:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12h4l2.5-6 3.5 12 2.5-6H22"/></svg>',
      biochemistry:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><polygon points="12 3 19 7 19 15 12 19 5 15 5 7 12 3"/><circle cx="12" cy="11" r="2.2"/></svg>',
      pharmacology:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="4" width="12" height="16" rx="6"/><line x1="6" y1="12" x2="18" y2="12"/></svg>',
      psm:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16"/></svg>',
      fmt:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 4v16M6 8h12M5 14l2.5-6L10 14H5zM14 14l2.5-6L19 14h-5z"/></svg>',
      ophthalmology:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',
      ent:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 9a4 4 0 0 0-8 0c0 3 2 4 2 7a3 3 0 0 0 6 0M17 6c1.8 1.8 1.8 7.2 0 9"/></svg>',
      lecture:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>',
      topics:
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 6h16M4 12h16M4 18h10"/></svg>'
    };
    return icons[iconKey] || icons.topics;
  }

  /* -----------------------------------------------------------------
     2. HYDRATE CONFIGURABLE MEDIA, BOOK, EMAIL & CONTENT SHOWCASE
     ----------------------------------------------------------------- */
  function hydrateConfigurableSlots() {
    // Portrait
    const portraitSlot = document.getElementById('about-portrait-slot');
    if (portraitSlot && config.profile && config.profile.portraitImageUrl) {
      portraitSlot.innerHTML = '';
      const img = document.createElement('img');
      img.src = config.profile.portraitImageUrl;
      img.alt = config.profile.portraitAlt || 'Aditya Sharma';
      img.loading = 'lazy';
      portraitSlot.appendChild(img);
    }

    // Book Cover & Distribution Link
    const bookCoverSlot = document.getElementById('book-cover-slot');
    const bookBtn = document.getElementById('book-cta-btn');
    const bookNote = document.getElementById('book-status-note');
    const bookLabel = document.getElementById('book-cta-label');

    if (config.book) {
      if (bookCoverSlot && config.book.coverImageUrl) {
        bookCoverSlot.innerHTML = '';
        const coverImg = document.createElement('img');
        coverImg.src = config.book.coverImageUrl;
        coverImg.alt = config.book.coverAlt || 'The Velvet Control';
        coverImg.loading = 'lazy';
        bookCoverSlot.appendChild(coverImg);
      }

      if (bookLabel && config.book.buttonLabel) {
        bookLabel.textContent = config.book.buttonLabel;
      }

      if (bookBtn && config.book.distributionUrl) {
        bookBtn.href = config.book.distributionUrl;
        bookBtn.target = '_blank';
        bookBtn.rel = 'noopener noreferrer';
        if (bookNote) {
          bookNote.textContent = 'Distributed directly via private link.';
        }
      } else if (bookBtn) {
        bookBtn.addEventListener('click', (e) => {
          e.preventDefault();
          openBookModal();
        });
      }
    }

    // Direct Email Placeholder / Link
    const emailDisplay = document.getElementById('email-display');
    const emailRow = document.getElementById('email-row');
    if (emailDisplay && emailRow && config.contact && config.contact.email) {
      const link = document.createElement('a');
      link.href = 'mailto:' + config.contact.email;
      link.className = 'channel-row';
      link.setAttribute('data-cursor', 'EMAIL');
      link.innerHTML =
        '<span class="channel-name">Direct Email</span>' +
        '<span class="channel-handle">' + escapeHtml(config.contact.email) + ' &nearr;</span>';
      emailRow.replaceWith(link);
    }

    // Content Creation Gallery
    const gallery = document.getElementById('work-gallery');
    if (gallery && Array.isArray(config.contentShowcase)) {
      gallery.innerHTML = config.contentShowcase
        .map((item) => {
          let mediaMarkup = '';
          if (item.youtubeId) {
            mediaMarkup =
              '<iframe src="https://www.youtube-nocookie.com/embed/' +
              encodeURIComponent(item.youtubeId) +
              '" title="' +
              escapeHtml(item.label) +
              '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
          } else if (item.thumbnailUrl) {
            mediaMarkup =
              '<img src="' +
              escapeHtml(item.thumbnailUrl) +
              '" alt="' +
              escapeHtml(item.label) +
              '" loading="lazy" />';
          } else {
            mediaMarkup =
              '<div class="work-media-fallback">' +
              '<span class="work-slot-badge">Slot ' + escapeHtml(item.slot) + ' &middot; ' + escapeHtml(item.platform) + '</span>' +
              '<p class="work-slot-center">' + escapeHtml(item.focus) + '</p>' +
              '<span class="work-slot-hint">Add youtubeId or thumbnailUrl in config.js</span>' +
              '</div>';
          }

          return (
            '<article class="work-frame reveal-up">' +
            '  <div class="work-media">' + mediaMarkup + '</div>' +
            '  <a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="work-frame-footer" data-cursor="OPEN">' +
            '    <div class="work-frame-meta">' +
            '      <span class="work-platform">' + escapeHtml(item.platform) + '</span>' +
            '      <span class="work-label">' + escapeHtml(item.label) + '</span>' +
            '    </div>' +
            '    <span class="work-open-pill">Open &nearr;</span>' +
            '  </a>' +
            '</article>'
          );
        })
        .join('');
    }
  }

  /* -----------------------------------------------------------------
     3. COMPLETE MBBS RESOURCE DIRECTORY (Filter + Search)
     ----------------------------------------------------------------- */
  function initResourceDirectory() {
    const container = document.getElementById('resource-directory-container');
    const emptyState = document.getElementById('resource-empty-state');
    const countEl = document.getElementById('resource-count');
    const searchInput = document.getElementById('resource-search');
    const filterButtons = document.querySelectorAll('.filter-pill');
    const resetBtn = document.getElementById('reset-resources-btn');

    if (!container || !config.resources) return;

    let activeCategory = 'all';
    let searchQuery = '';

    function renderDirectory() {
      const q = searchQuery.trim().toLowerCase();
      const categories = config.resources.categories;
      const items = config.resources.items;

      const filteredItems = items.filter((item) => {
        const matchesCat = activeCategory === 'all' || item.category === activeCategory;
        const matchesQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      });

      if (countEl) {
        countEl.textContent = String(filteredItems.length).padStart(2, '0');
      }

      if (filteredItems.length === 0) {
        container.innerHTML = '';
        if (emptyState) emptyState.hidden = false;
        return;
      }

      if (emptyState) emptyState.hidden = true;

      const html = categories
        .map((cat) => {
          const catItems = filteredItems.filter((item) => item.category === cat.id);
          if (catItems.length === 0) return '';

          const cardsHtml = catItems
            .map((item) => {
              const badgeClass =
                item.badge === 'Premium'
                  ? 'resource-badge--premium'
                  : item.badge === 'Topics'
                  ? 'resource-badge--topics'
                  : 'resource-badge--free';

              return (
                '<article class="resource-card">' +
                '  <div class="resource-card-top">' +
                '    <div class="resource-emblem" aria-hidden="true">' + getSubjectSvg(item.icon) + '</div>' +
                '    <div class="resource-badges">' +
                '      <span class="resource-code">' + escapeHtml(item.code) + '</span>' +
                '      <span class="resource-badge ' + badgeClass + '">' + escapeHtml(item.badge) + '</span>' +
                '    </div>' +
                '  </div>' +
                '  <div class="resource-card-body">' +
                '    <h4>' + escapeHtml(item.title) + '</h4>' +
                '    <p>' + escapeHtml(item.subtitle) + '</p>' +
                '  </div>' +
                '  <a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="resource-access-btn" data-cursor="OPEN">' +
                '    <span>Access Resource</span>' +
                '    <span aria-hidden="true">&nearr;</span>' +
                '  </a>' +
                '</article>'
              );
            })
            .join('');

          return (
            '<div class="resource-group">' +
            '  <div class="resource-group-header">' +
            '    <h3 class="resource-group-title">' + escapeHtml(cat.title) + '</h3>' +
            '    <p class="resource-group-sub">' + escapeHtml(cat.subtitle) + '</p>' +
            '  </div>' +
            '  <div class="resource-grid">' + cardsHtml + '</div>' +
            '</div>'
          );
        })
        .join('');

      container.innerHTML = html;
      bindCursorTargets();
    }

    function setCategory(category) {
      activeCategory = category;
      filterButtons.forEach((btn) => {
        const isCurrent = btn.dataset.category === category;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
      renderDirectory();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.category || 'all'));
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderDirectory();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        setCategory('all');
      });
    }

    // Allow Medico Coded quick-jump cards to pre-filter Resources
    document.querySelectorAll('[data-filter-jump]').forEach((el) => {
      el.addEventListener('click', () => {
        const cat = el.getAttribute('data-filter-jump');
        if (cat) setCategory(cat);
      });
    });

    renderDirectory();
  }

  /* -----------------------------------------------------------------
     4. INTERACTIVE 3D HERO SCULPTURE + DUAL-LENS SWITCH (Three.js)
     ----------------------------------------------------------------- */
  function initHeroThree() {
    const canvas = document.getElementById('hero-webgl');
    const heroSection = document.getElementById('home');
    const lensButtons = document.querySelectorAll('.lens-btn');
    if (!canvas || !heroSection || typeof THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(heroSection.clientWidth, heroSection.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      heroSection.clientWidth / heroSection.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5.2;

    const group = new THREE.Group();
    scene.add(group);

    // Core faceted geometry (analytical precision)
    const coreGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xfff8ea,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    const wireMesh = new THREE.Mesh(coreGeo, wireMat);
    group.add(wireMesh);

    // Inner glowing accent structure (signature orange)
    const innerGeo = new THREE.TorusKnotGeometry(0.68, 0.16, 120, 18);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xfb4c1e,
      roughness: 0.28,
      metalness: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.68
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Outer orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.012, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfb4c1e,
      transparent: true,
      opacity: 0.48
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    group.add(ringMesh);

    // Subtle lighting
    const ambient = new THREE.AmbientLight(0xfff8ea, 0.9);
    const pointLight = new THREE.PointLight(0xfb4c1e, 3.2, 15);
    pointLight.position.set(2.5, 2.2, 3.5);
    scene.add(ambient, pointLight);

    // Position on desktop slightly right for editorial asymmetry
    function updateGroupOffset() {
      group.position.x = window.innerWidth >= 960 ? 1.45 : 0;
    }
    updateGroupOffset();

    // Pointer tracking
    let targetX = 0;
    let targetY = 0;
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      targetX = (nx - 0.5) * 0.7;
      targetY = (ny - 0.5) * 0.5;
      heroSection.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
      heroSection.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
    });

    // Dual-lens mode switching (Systems vs Cinema)
    lensButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.lens || 'systems';
        heroSection.setAttribute('data-lens-mode', mode);
        lensButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (mode === 'cinema') {
          innerMat.wireframe = false;
          innerMat.opacity = 0.92;
          wireMat.color.setHex(0xfb4c1e);
          wireMat.opacity = 0.28;
        } else {
          innerMat.wireframe = true;
          innerMat.opacity = 0.68;
          wireMat.color.setHex(0xfff8ea);
          wireMat.opacity = 0.24;
        }
      });
    });

    window.addEventListener('resize', () => {
      const w = heroSection.clientWidth;
      const h = heroSection.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupOffset();
    });

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return;
    }

    function animate() {
      requestAnimationFrame(animate);
      wireMesh.rotation.y += 0.0022;
      wireMesh.rotation.x += 0.0011;
      innerMesh.rotation.y -= 0.0038;
      innerMesh.rotation.z += 0.002;
      ringMesh.rotation.z += 0.0018;

      group.rotation.y += (targetX - group.rotation.y) * 0.05;
      group.rotation.x += (targetY - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
    }
    animate();
  }

  /* -----------------------------------------------------------------
     5. 3D BOOK HOVER TILT (The Velvet Control)
     ----------------------------------------------------------------- */
  function initBookTilt() {
    const wrapper = document.getElementById('book-3d-wrapper');
    const book = document.getElementById('book-object');
    if (!wrapper || !book || prefersReducedMotion) return;

    wrapper.addEventListener('pointermove', (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = -14 + x * 24;
      const rotX = 4 - y * 16;
      book.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
    });

    wrapper.addEventListener('pointerleave', () => {
      book.style.transform = 'rotateY(-14deg) rotateX(4deg)';
    });
  }

  /* -----------------------------------------------------------------
     6. BOOK MODAL & COLLABORATION ENQUIRY SLIP
     ----------------------------------------------------------------- */
  function openBookModal() {
    const modal = document.getElementById('book-modal');
    if (modal) modal.hidden = false;
  }

  function initModalsAndForms() {
    const modal = document.getElementById('book-modal');
    const closeBtn = document.getElementById('book-modal-close');
    const backdrop = document.getElementById('book-modal-backdrop');
    const connectLink = document.getElementById('book-modal-connect');

    const closeModal = () => {
      if (modal) modal.hidden = true;
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (connectLink) connectLink.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Collaboration Enquiry Slip
    const form = document.getElementById('collab-form');
    const feedback = document.getElementById('slip-feedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const org = form.organisation.value.trim();
        const reply = form.replyEmail.value.trim();
        const brief = form.brief.value.trim();

        if (!name || !org || !reply || !brief) {
          feedback.hidden = false;
          feedback.textContent = 'Please complete all fields before preparing your enquiry.';
          return;
        }

        const subject = encodeURIComponent('Brand Collaboration Enquiry — ' + org);
        const bodyText =
          'Name: ' + name + '\n' +
          'Organisation: ' + org + '\n' +
          'Reply Email: ' + reply + '\n\n' +
          'Details:\n' + brief;

        if (config.contact && config.contact.email) {
          window.location.href =
            'mailto:' + config.contact.email + '?subject=' + subject + '&body=' + encodeURIComponent(bodyText);
          feedback.hidden = false;
          feedback.textContent = 'Opening your email client with your prepared enquiry.';
          return;
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(bodyText).catch(() => {});
        }

        feedback.hidden = false;
        feedback.innerHTML =
          'Enquiry formatted and copied to your clipboard. Once a direct email is configured in ' +
          '<code>config.js</code>, this form will also launch mailto directly—or send via ' +
          '<a href="https://www.instagram.com/aadiixt/" target="_blank" rel="noopener noreferrer" class="underline-link">Instagram (@aadiixt)</a>.';
      });
    }
  }

  /* -----------------------------------------------------------------
     7. NAVIGATION, THEME ADAPTIVE HEADER & MOBILE DRAWER
     ----------------------------------------------------------------- */
  function initNavigation(lenisInstance) {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
    const sections = document.querySelectorAll('main > section');

    function setMenuOpen(isOpen) {
      if (!toggle || !drawer) return;
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      drawer.classList.toggle('is-open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!expanded);
      });
    }

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Smooth anchor navigation with Lenis support
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: 0, duration: 1.15 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });

    // Adaptive header surface & active nav link via IntersectionObserver
    window.addEventListener('scroll', () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 36);
      }
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const sec = entry.target;
            const isLight =
              sec.classList.contains('theme-cream') || sec.classList.contains('theme-peach');
            if (header) header.classList.toggle('is-light-surface', isLight);

            const secName = sec.getAttribute('data-section');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.nav === secName);
            });
          });
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      sections.forEach((s) => observer.observe(s));
    }
  }

  /* -----------------------------------------------------------------
     8. CUSTOM PRECISION CURSOR
     ----------------------------------------------------------------- */
  function bindCursorTargets() {
    const ring = document.getElementById('cursor-ring');
    const labelEl = document.getElementById('cursor-label');
    if (!ring || !labelEl) return;

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('mouseenter', () => {
        labelEl.textContent = el.getAttribute('data-cursor') || '';
        ring.classList.add('is-labeled');
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('is-labeled');
      });
    });
  }

  function initCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring || !window.matchMedia('(pointer: fine)').matches || prefersReducedMotion) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function follow() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(follow);
    }
    follow();
    bindCursorTargets();
  }

  /* -----------------------------------------------------------------
     9. PRELOADER, LENIS & GSAP CHOREOGRAPHY
     ----------------------------------------------------------------- */
  function initMotionAndPreloader() {
    let lenis = null;
    if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
    }

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      }
    } else if (lenis) {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    initNavigation(lenis);

    // Preloader Curtain
    const preloader = document.getElementById('preloader');
    const bar = document.getElementById('preloader-bar');
    const count = document.getElementById('preloader-count');

    const runHeroIntro = () => {
      if (typeof gsap === 'undefined' || prefersReducedMotion) return;
      gsap.from('.word-inner', {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power4.out'
      });
      gsap.from('.hero-meta-row, .hero-role-line, .hero-bottom-row', {
        opacity: 0,
        y: 18,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });
    };

    if (prefersReducedMotion || !preloader) {
      if (preloader) preloader.style.display = 'none';
      return;
    }

    let progress = { val: 0 };
    if (typeof gsap !== 'undefined') {
      gsap.to(progress, {
        val: 100,
        duration: 0.95,
        ease: 'power2.out',
        onUpdate: () => {
          const v = Math.round(progress.val);
          if (bar) bar.style.width = v + '%';
          if (count) count.textContent = String(v).padStart(2, '0') + '%';
        },
        onComplete: () => {
          gsap.to(preloader, {
            yPercent: -100,
            duration: 0.75,
            ease: 'power4.inOut',
            onComplete: () => {
              preloader.style.display = 'none';
              runHeroIntro();
            }
          });
        }
      });

      // Scroll-triggered editorial reveals
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Education trajectory fill line
      const trajWrap = document.getElementById('trajectory-wrap');
      const trajFill = document.getElementById('trajectory-fill');
      if (trajWrap && trajFill) {
        gsap.to(trajFill, {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: trajWrap,
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: true
          }
        });
      }
    } else {
      preloader.style.display = 'none';
    }
  }

  /* -----------------------------------------------------------------
     UTILITY & BOOTSTRAP
     ----------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    hydrateConfigurableSlots();
    initResourceDirectory();
    initHeroThree();
    initBookTilt();
    initModalsAndForms();
    initCursor();
    initMotionAndPreloader();
  });
})();
