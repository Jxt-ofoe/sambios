/* ============================================================
   Sambios Technology & Engineering — script.js
   Vanilla JS only: nav, scrollspy, reveal animations, project
   filters + modal, FAQ accordion, WhatsApp quote form.
   ============================================================ */
(function () {
  'use strict';

  var WA_NUMBER = '233243202805';
  function waLink(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  navToggle.addEventListener('click', function () {
    var open = primaryNav.classList.toggle('open');
    navToggle.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  primaryNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      primaryNav.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    });
  });

  /* ---------- Scroll reveal (staggered inside grids) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  document.querySelectorAll(
    '.services-grid, .solutions-grid, .training-gallery, .training-courses, .training-benefits, .projects-grid, .why-cards, .steps, .faq-list, .area-tags, .trust-bar'
  ).forEach(function (group) {
    Array.prototype.slice.call(group.querySelectorAll('.reveal')).forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
    });
  });

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-motion');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Scrollspy for nav links ---------- */
  var navLinks = Array.prototype.slice.call(primaryNav.querySelectorAll('a[href^="#"]'));
  var linkMap = {};
  navLinks.forEach(function (a) { linkMap[a.getAttribute('href').slice(1)] = a; });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && linkMap[entry.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          linkMap[entry.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['services', 'training', 'projects', 'why-us', 'faq', 'contact'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  /* ---------- Project data ---------- */
  var PROJECTS = {
    'east-legon-cctv': {
      title: '16-Channel IP CCTV Setup',
      location: 'Illustrative office project',
      category: 'CCTV',
      img: 'images/project-office-cctv.webp',
      alt: '16-channel IP CCTV camera system installed at an office in a sample office',
      scope: [
        'Site survey & camera positioning plan',
        '16 × 4MP IP dome & bullet cameras',
        'NVR with 4TB surveillance storage',
        'Remote mobile viewing configured (iOS / Android)',
        'Neat conduit & cable management throughout'
      ],
      equipment: [
        '4MP IP cameras', '16-channel NVR', '4TB surveillance HDD',
        'Cat6 UTP cabling', 'PoE switch', '19" rack cabinet'
      ],
      result: 'Full perimeter and indoor coverage with zero blind spots — the client now monitors all four floors live from their phone, anywhere in the world.'
    },
    'spintex-cabling': {
      title: 'Structured Cat6 Cabling & Mesh Wi-Fi',
      location: 'Illustrative warehouse project',
      category: 'Networking',
      img: 'images/project-warehouse-cabling-wifi.webp',
      alt: 'Structured Cat6 network cabling and patch panel installation at a warehouse in a sample warehouse',
      scope: [
        '48 Cat6a data points across the warehouse',
        '2 × 24-port patch panels, labelled & certified',
        'Rack mounting, cable dressing & earthing',
        '6 × ceiling mesh Wi-Fi access points',
        'Handover with network diagram & test report'
      ],
      equipment: [
        'Cat6a UTP cable', '24-port patch panels', 'Managed PoE switch',
        'Enterprise mesh APs', 'Server rack & PDU'
      ],
      result: 'Seamless Wi-Fi across 12,000 sq ft — barcode scanners, POS terminals and IP phones now run without a single drop.'
    },
    'cantonments-access': {
      title: 'Biometric Access Control System',
      location: 'Illustrative office project',
      category: 'Access Control',
      img: 'images/project-office-access-control.webp',
      alt: 'Biometric fingerprint access control system installed at a corporate office in a sample office',
      scope: [
        '4-door fingerprint access control',
        'Staff enrolment & attendance integration',
        'Magnetic locks, exit buttons & door closers',
        'Fail-safe power backup (UPS + battery)',
        'Admin training & full handover'
      ],
      equipment: [
        'Fingerprint terminals', 'Access controller panel', 'Maglocks & closers',
        '12V PSU + battery backup', 'Attendance software'
      ],
      result: 'Keyless, auditable entry for 120 staff — every door event is logged, and lost cards are no longer a security risk.'
    },
    'tema-wifi': {
      title: 'High-Density Warehouse Wi-Fi',
      location: 'Illustrative logistics project',
      category: 'Networking',
      img: 'images/project-warehouse-wifi.webp',
      alt: 'Enterprise Wi-Fi access points installed inside a logistics warehouse in a sample warehouse',
      scope: [
        'RF site survey to map dead zones',
        '8 × ceiling-mounted enterprise Wi-Fi 6 APs',
        'Controller-based seamless roaming',
        'Separate staff & guest VLANs',
        'Speed tests at 20+ locations before handover'
      ],
      equipment: [
        'Wi-Fi 6 access points', 'Cloud controller', 'Core switch & firewall',
        'Structured cabling to every AP'
      ],
      result: 'Stable 300+ Mbps across the entire yard — handheld scanners roam between access points with zero disconnections.'
    },
    'dansoman-intercom': {
      title: 'Video Intercom & Electric Fence',
      location: 'Illustrative residential project',
      category: 'Access Control',
      img: 'images/project-residential-video-intercom.webp',
      alt: 'Video intercom door station installed at a residential gate in a sample residence',
      scope: [
        '2-way video intercom at the main gate',
        'Indoor monitors in 3 rooms',
        'Perimeter electric fence energizer & wiring',
        'Integration with existing gate motor',
        'Remote unlock from indoor monitors'
      ],
      equipment: [
        'IP video intercom kit', '8-zone fence energizer', 'Alarm siren',
        'Backup battery'
      ],
      result: 'The family now sees and speaks to every visitor before opening the gate — and the perimeter fence deters intrusion 24/7.'
    },
    'kasoa-rack': {
      title: 'Server Rack Build & Maintenance',
      location: 'Illustrative office project',
      category: 'Networking',
      img: 'images/project-office-server-rack.webp',
      alt: 'Organized server rack with network switches and patch panels set up in an office in a sample office',
      scope: [
        'New 12U wall rack installation',
        'Patch panel termination & cable dressing',
        'Switch, router & firewall configuration',
        'UPS with extended runtime',
        'Quarterly maintenance plan'
      ],
      equipment: [
        '12U rack cabinet', '24-port patch panel', 'Managed switches',
        'Online UPS', 'PDU & cable organizers'
      ],
      result: 'A clean, fully documented network the previous IT provider could never untangle — plus a maintenance plan that prevents downtime.'
    }
  };

  /* ---------- Project filtering ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        var isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      var filter = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hide', !show);
        if (show) {
          card.classList.add('in'); // keep revealed after filter
          card.classList.remove('filter-entrance');
          void card.offsetWidth; // restart the image entrance when changing filters
          card.classList.add('filter-entrance');
        }
      });
    });
  });

  /* ---------- Project modal ---------- */
  var modal = document.getElementById('projectModal');
  var modalClose = document.getElementById('modalClose');
  var modalImg = document.getElementById('modalImg');
  var modalChip = document.getElementById('modalChip');
  var modalTitle = document.getElementById('modalTitle');
  var modalLoc = document.getElementById('modalLoc');
  var modalScope = document.getElementById('modalScope');
  var modalEquipment = document.getElementById('modalEquipment');
  var modalResult = document.getElementById('modalResult');
  var modalCta = document.getElementById('modalCta');
  var lastFocused = null;

  function fillList(ul, items) {
    ul.innerHTML = '';
    items.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
  }

  function openModal(projectId, trigger) {
    var p = PROJECTS[projectId];
    if (!p) return;
    lastFocused = trigger || document.activeElement;

    modalImg.src = p.img;
    modalImg.alt = p.alt;
    modalChip.textContent = p.category;
    modalTitle.textContent = p.title;
    modalLoc.textContent = p.location;
    fillList(modalScope, p.scope);
    fillList(modalEquipment, p.equipment);
    modalResult.textContent = p.result;
    modalCta.href = waLink(
      'Hi Sambios, I saw your "' + p.title + '" project in ' + p.location +
      '. I would like a similar setup — please send me a quote.'
    );

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-project'), card);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.getAttribute('data-project'), card);
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  /* ---------- FAQ accordion ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- WhatsApp quote form ---------- */
  var form = document.getElementById('quoteForm');
  var formStatus = document.getElementById('formStatus');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var d = new FormData(form);
    var name = (d.get('name') || '').toString().trim();
    var phone = (d.get('phone') || '').toString().trim();
    var service = (d.get('service') || '').toString();
    var location = (d.get('location') || '').toString().trim() || 'Kumasi, Ghana';
    var message = (d.get('message') || '').toString().trim() ||
      'Please send me a quote and your available installation dates. Thank you!';

    var msg =
      'Hello Sambios Technology & Engineering 👋\n\n' +
      'My name: ' + name + '\n' +
      'Phone / WhatsApp: ' + phone + '\n' +
      'Service needed: ' + service + '\n' +
      'Location: ' + location + '\n\n' +
      message;

    formStatus.textContent = 'Opening WhatsApp chat with your details…';
    window.open(waLink(msg), '_blank', 'noopener');
    setTimeout(function () {
      formStatus.textContent = 'If WhatsApp did not open, call us directly on 0243 202 805.';
    }, 2600);
  });

  /* ---------- Graceful image fallback ---------- */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.opacity = '0';
    }, { once: true });
  });
})();
