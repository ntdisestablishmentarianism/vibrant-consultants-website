/* Vibrant Consultants & Engineers - shared header/footer + nav behavior */
(function () {
  const NAV = `
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <div class="topbar">
    <div class="container">
      <div class="topbar-left">
        <span><svg class="ico" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.17 12.8 19.8 19.8 0 0 1 1.11 4.14 2 2 0 0 1 3.09 2h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.9z"/></svg><a href="tel:+917002120211">+91 70021 20211</a></span>
        <span class="hide-mobile"><svg class="ico" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" fill="none"/><path d="M22 6l-10 7L2 6"/><path d="M2 6h20v12H2z"/></svg><a href="mailto:vibce22@gmail.com">vibce22@gmail.com</a></span>
        <span class="hide-mobile"><svg class="ico" viewBox="0 0 24 24"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>Dibrugarh, Assam</span>
      </div>
      <div class="topbar-right">
        <a href="__ROOT__empanelments.html">Empanelments</a>
        <a href="__ROOT__contact.html">Get in Touch</a>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="nav-wrap">
      <a class="brand" href="__ROOT__index.html" aria-label="Vibrant Consultants & Engineers home">
        <img class="brand-logo" src="__ROOT__assets/vibrant-ce-logo.svg" alt="Vibrant Consultants &amp; Engineers logo">
        <span class="brand-name">
          <strong>Vibrant</strong>
          <small>Consultants &amp; Engineers</small>
        </span>
      </a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">
        <span></span><span></span><span></span>
      </button>
      <nav class="main-nav" id="main-nav">
        <ul>
          <li><a href="__ROOT__index.html" data-nav="home">Home</a></li>
          <li><a href="__ROOT__about.html" data-nav="about">About Us</a></li>
          <li class="has-dropdown" data-nav="services">
            <button class="nav-trigger" aria-haspopup="true" aria-expanded="false">Services <svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button>
            <div class="dropdown mega">
              <div class="mega-grid">
                <div class="mega-col">
                  <h4><a href="__ROOT__services/geotechnical-foundation-engineering.html">Geotechnical &amp; Foundation Engineering</a></h4>
                  <ul>
                    <li><a href="__ROOT__services/geotechnical/subsoil-investigation-sbc.html">Subsoil Investigation &amp; SBC Calculation</a></li>
                    <li><a href="__ROOT__services/geotechnical/static-pile-load-test.html">Vertical Pile Load Test (Static)</a></li>
                    <li><a href="__ROOT__services/geotechnical/cyclic-pile-plate-load-test.html">Cyclic Pile/Plate Load Test</a></li>
                    <li><a href="__ROOT__services/geotechnical/lateral-pile-load-test.html">Lateral Pile Load Test</a></li>
                    <li><a href="__ROOT__services/geotechnical/pile-load-test-uplift.html">Pile Load Test in Uplift</a></li>
                    <li><a href="__ROOT__services/geotechnical/pile-integrity-test.html">Pile Integrity Test</a></li>
                    <li><a href="__ROOT__services/geotechnical/vertical-electrical-sounding.html">Vertical Electrical Sounding</a></li>
                    <li><a href="__ROOT__services/geotechnical/soil-electrical-resistivity.html">Soil Electrical Resistivity Survey</a></li>
                    <li><a href="__ROOT__services/geotechnical/ground-improvement-studies.html">Ground Improvement Studies</a></li>
                    <li><a href="__ROOT__services/geotechnical/slope-stability-analysis.html">Slope Stability Analysis</a></li>
                  </ul>
                </div>
                <div class="mega-col">
                  <h4><a href="__ROOT__services/surveying-mapping.html">Surveying &amp; Mapping Solutions</a></h4>
                  <ul>
                    <li><a href="__ROOT__services/surveying/dgps-gnss-total-station.html">DGPS, GNSS &amp; Total Station Survey</a></li>
                    <li><a href="__ROOT__services/surveying/drone-uav-lidar-survey.html">Drone/UAV &amp; LiDAR Survey</a></li>
                    <li><a href="__ROOT__services/surveying/dtm-dem-contour-mapping.html">DTM/DEM &amp; Contour Mapping</a></li>
                    <li><a href="__ROOT__services/surveying/hydrographic-bathymetric-survey.html">Hydrographic/Bathymetric Survey</a></li>
                    <li><a href="__ROOT__services/surveying/road-pipeline-route-survey.html">Road/Pipeline Route Survey</a></li>
                    <li><a href="__ROOT__services/surveying/construction-layout-survey.html">Construction Layout Survey</a></li>
                    <li><a href="__ROOT__services/surveying/setting-out-survey.html">Setting Out Survey</a></li>
                    <li><a href="__ROOT__services/surveying/earthwork-quantity-survey.html">Earthwork Quantity Survey</a></li>
                  </ul>
                </div>
                <div class="mega-col">
                  <h4><a href="__ROOT__services/hydrology-flood-gis.html">Hydrology, Flood Management, GIS &amp; Geospatial</a></h4>
                  <ul>
                    <li><a href="__ROOT__services/hydrology-gis/watershed-catchment-delineation.html">Watershed &amp; Catchment Delineation</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/river-morphology-mapping.html">River Morphology &amp; Course Mapping</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/rainfall-runoff-analysis.html">Rainfall–Runoff Analysis (GIS)</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/flood-hazard-vulnerability-mapping.html">Flood Hazard &amp; Vulnerability Mapping</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/flood-inundation-mapping.html">Flood Inundation Mapping</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/riverbank-erosion-assessment.html">Riverbank Erosion Assessment</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/gis-mapping-land-use.html">GIS Mapping &amp; Land Use</a></li>
                    <li><a href="__ROOT__services/hydrology-gis/spatial-data-analysis.html">Spatial Data Analysis &amp; Geo-referencing</a></li>
                  </ul>
                </div>
                <div class="mega-col">
                  <h4><a href="__ROOT__services/construction-material-testing.html">Construction Material Testing</a></h4>
                  <ul>
                    <li><a href="__ROOT__services/material-testing/concrete-testing.html">Concrete Testing</a></li>
                    <li><a href="__ROOT__services/material-testing/cement-testing.html">Cement Testing</a></li>
                    <li><a href="__ROOT__services/material-testing/aggregate-testing.html">Aggregate Testing</a></li>
                    <li><a href="__ROOT__services/material-testing/bitumen-testing.html">Bitumen Testing</a></li>
                    <li><a href="__ROOT__services/material-testing/soil-testing.html">Soil Testing</a></li>
                    <li><a href="__ROOT__services/material-testing/mobile-field-laboratory.html">Mobile Field Laboratory</a></li>
                  </ul>
                </div>
                <div class="mega-col">
                  <h4><a href="__ROOT__services/highway-consultancy-traffic.html">Highway Consultancy &amp; Traffic Surveys</a></h4>
                  <ul>
                    <li><a href="__ROOT__services/highway-traffic/traffic-volume-count.html">Traffic Volume Count Surveys</a></li>
                    <li><a href="__ROOT__services/highway-traffic/turning-movement-count.html">Turning Movement Count Surveys</a></li>
                    <li><a href="__ROOT__services/highway-traffic/origin-destination-survey.html">Origin–Destination Surveys</a></li>
                    <li><a href="__ROOT__services/highway-traffic/axle-load-survey.html">Axle Load Surveys</a></li>
                    <li><a href="__ROOT__services/highway-traffic/pavement-condition-survey.html">Pavement Condition &amp; Distress Mapping</a></li>
                    <li><a href="__ROOT__services/highway-traffic/road-safety-audit.html">Road Safety Audits &amp; Black Spot Mapping</a></li>
                    <li><a href="__ROOT__services/highway-traffic/dpr-roads-highways.html">DPR for Roads &amp; Highways</a></li>
                    <li><a href="__ROOT__services/highway-traffic/bridge-load-test.html">Bridge / Span Load Test</a></li>
                  </ul>
                </div>
                <div class="mega-col">
                  <h4><a href="__ROOT__services/ndt-rcc-structures.html">Non-Destructive Testing of RCC Structures</a></h4>
                  <ul>
                    <li><a href="__ROOT__services/ndt/rebound-hammer-test.html">Rebound Hammer Test</a></li>
                    <li><a href="__ROOT__services/ndt/ultrasonic-pulse-velocity.html">Ultrasonic Pulse Velocity Test</a></li>
                    <li><a href="__ROOT__services/ndt/carbonation-depth-test.html">Carbonation Depth Test</a></li>
                    <li><a href="__ROOT__services/ndt/half-cell-potential-test.html">Half Cell Potential Test</a></li>
                    <li><a href="__ROOT__services/ndt/cover-meter-analysis.html">Cover Meter Analysis</a></li>
                    <li><a href="__ROOT__services/ndt/core-cutting-testing.html">Concrete Core Cutting &amp; Testing</a></li>
                    <li><a href="__ROOT__services/ndt/structural-health-assessment.html">Structural Health Assessment</a></li>
                  </ul>
                </div>
              </div>
              <div class="dropdown-footer"><a class="link-arrow" href="__ROOT__services/index.html">View all services</a></div>
            </div>
          </li>
          <li><a href="__ROOT__projects/index.html" data-nav="projects">Projects</a></li>
          <li><a href="__ROOT__empanelments.html" data-nav="empanelments">Empanelments</a></li>
          <li><a href="__ROOT__gallery.html" data-nav="gallery">Gallery</a></li>
          <li><a href="__ROOT__contact.html" data-nav="contact">Contact</a></li>
        </ul>
        <a class="btn btn-primary nav-cta" href="__ROOT__contact.html">Enquire Now</a>
      </nav>
    </div>
  </header>`;

  const FOOTER = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand">
            <img class="brand-logo" src="__ROOT__assets/vibrant-ce-logo.svg" alt="Vibrant Consultants &amp; Engineers logo">
            <span class="brand-name">
              <strong>Vibrant</strong>
              <small>Consultants &amp; Engineers</small>
            </span>
          </div>
          <p>Vibrant Consultants &amp; Engineers (a unit of SJV Engineering Solutions Private Limited) is a multidisciplinary civil engineering consultancy delivering geotechnical, surveying, hydrology and GIS, material testing, highway and NDT solutions across India.</p>
          <div class="footer-social">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="mailto:vibce22@gmail.com" aria-label="Email">@</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="__ROOT__services/geotechnical-foundation-engineering.html">Geotechnical &amp; Foundation</a></li>
            <li><a href="__ROOT__services/surveying-mapping.html">Surveying &amp; Mapping</a></li>
            <li><a href="__ROOT__services/hydrology-flood-gis.html">Hydrology, Flood &amp; GIS</a></li>
            <li><a href="__ROOT__services/construction-material-testing.html">Material Testing</a></li>
            <li><a href="__ROOT__services/highway-consultancy-traffic.html">Highway &amp; Traffic</a></li>
            <li><a href="__ROOT__services/ndt-rcc-structures.html">NDT of RCC Structures</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="__ROOT__about.html">About Us</a></li>
            <li><a href="__ROOT__projects/index.html">Projects</a></li>
            <li><a href="__ROOT__empanelments.html">Empanelments &amp; Certifications</a></li>
            <li><a href="__ROOT__gallery.html">Gallery</a></li>
            <li><a href="__ROOT__contact.html">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul class="footer-contact">
            <li><span class="lbl">Phone</span><span><a href="tel:+917002120211">+91 70021 20211</a><br><a href="tel:+918402992102">+91 84029 92102</a></span></li>
            <li><span class="lbl">Email</span><span><a href="mailto:vibce22@gmail.com">vibce22@gmail.com</a></span></li>
            <li><span class="lbl">Base</span><span>Dibrugarh, Assam, India</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Vibrant Consultants &amp; Engineers. A unit of SJV Engineering Solutions Private Limited. All rights reserved.</p>
        <p>Quality, precision, trust</p>
      </div>
    </div>
  </footer>`;

  function render(root) {
    root = root || './';
    if (!document.querySelector('link[rel="icon"]')) {
      const icon = document.createElement('link');
      icon.rel = 'icon';
      icon.type = 'image/svg+xml';
      icon.href = root + 'assets/vibrant-ce-logo.svg';
      document.head.appendChild(icon);
      // Suppress the automatic /favicon.ico request in browsers without SVG favicon support.
      const fallback = document.createElement('link');
      fallback.rel = 'icon';
      fallback.href = 'data:,';
      document.head.appendChild(fallback);
    }
    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');
    if (headerMount) headerMount.innerHTML = NAV.replaceAll('__ROOT__', root);
    if (footerMount) footerMount.innerHTML = FOOTER.replaceAll('__ROOT__', root);
  }

  function initTestimonials() {
    const viewport = document.querySelector('[data-t-viewport]');
    const track = document.querySelector('[data-t-track]');
    if (!viewport || !track) return;

    const originals = Array.from(track.children);
    if (!originals.length) return;

    // Clone for seamless endless loop.
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach((el) => {
        el.setAttribute('tabindex', '-1');
      });
      track.appendChild(clone);
    });

    let halfWidth = 0;
    let paused = false;
    let interacting = false;
    let raf = 0;
    let last = 0;
    let resumeTimer = 0;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function gap() {
      const g = parseFloat(getComputedStyle(track).gap || '24');
      return Number.isFinite(g) ? g : 24;
    }
    function measure() {
      const g = gap();
      const items = Array.from(track.children).slice(0, originals.length);
      halfWidth = items.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) + g * items.length;
    }
    function normalize() {
      if (!halfWidth) return;
      if (viewport.scrollLeft >= halfWidth) viewport.scrollLeft -= halfWidth;
      if (viewport.scrollLeft < 0) viewport.scrollLeft += halfWidth;
    }
    function pause() { paused = true; window.clearTimeout(resumeTimer); }
    function scheduleResume(delay) {
      if (reduceMotion) { paused = true; interacting = false; return; }
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => { paused = false; interacting = false; }, delay || 1600);
    }

    function tick(ts) {
      if (!last) last = ts;
      const dt = Math.min(ts - last, 40);
      last = ts;
      if (!halfWidth) measure();
      if (!paused && !interacting && halfWidth && !document.hidden) {
        viewport.scrollLeft += dt * 0.06;
        normalize();
      }
      raf = requestAnimationFrame(tick);
    }

    measure();
    window.addEventListener('load', () => { measure(); }, { once: true });
    requestAnimationFrame(() => { measure(); });
    if (reduceMotion) {
      paused = true;
    } else {
      raf = requestAnimationFrame(tick);
    }

    // Hover pauses.
    viewport.addEventListener('mouseenter', pause);
    viewport.addEventListener('mouseleave', () => { if (!interacting && !reduceMotion) { paused = false; } });
    viewport.addEventListener('focusin', pause);
    viewport.addEventListener('focusout', () => { if (!interacting && !reduceMotion) scheduleResume(800); });

    // Manual drag (desktop).
    let down = false, startX = 0, startLeft = 0;
    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.pointerType === 'touch') return; // native touch scroll
      down = true; interacting = true; pause();
      startX = e.clientX; startLeft = viewport.scrollLeft;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture && viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener('pointermove', (e) => {
      if (!down) return;
      viewport.scrollLeft = startLeft - (e.clientX - startX);
    });
    function endDrag() {
      if (!down) return;
      down = false;
      viewport.classList.remove('is-dragging');
      scheduleResume(1800);
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('lostpointercapture', endDrag);
    window.addEventListener('blur', endDrag);

    // Touch / wheel / native scroll.
    viewport.addEventListener('touchstart', () => { interacting = true; pause(); }, { passive: true });
    viewport.addEventListener('touchend', () => { scheduleResume(2000); }, { passive: true });
    viewport.addEventListener('wheel', () => { interacting = true; pause(); scheduleResume(1500); }, { passive: true });
    viewport.addEventListener('scroll', normalize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { pause(); return; }
      if (!reduceMotion && !interacting) scheduleResume(300);
    });

    window.addEventListener('resize', () => {
      const r = halfWidth ? viewport.scrollLeft / halfWidth : 0;
      measure();
      if (halfWidth) viewport.scrollLeft = r * halfWidth;
    });
  }

  function ensureMainContentTarget() {
    let target = document.getElementById('main-content');
    if (!target) {
      target = document.querySelector('main, .page-hero, .hero, section');
      if (target && !target.id) target.id = 'main-content';
    }
    if (target && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  }

  function initNav() {
    ensureMainContentTarget();
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      });
    }
    // Dropdown toggles (click works for mobile and keyboard/desktop users)
    document.querySelectorAll('.has-dropdown > .nav-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const li = btn.closest('.has-dropdown');
        const wasOpen = li.classList.contains('open');
        document.querySelectorAll('.has-dropdown.open').forEach(other => {
          if (other !== li) {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.nav-trigger');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
        li.classList.toggle('open', !wasOpen);
        btn.setAttribute('aria-expanded', (!wasOpen) ? 'true' : 'false');
      });
    });
    // Close menu/dropdowns on outside click
    document.addEventListener('click', (e) => {
      const header = document.querySelector('.site-header');
      if (!header) return;
      if (!header.contains(e.target)) {
        document.querySelectorAll('.has-dropdown.open').forEach(li => {
          li.classList.remove('open');
          const b = li.querySelector('.nav-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (window.matchMedia('(max-width: 980px)').matches && nav && toggle) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Open menu');
        }
      }
    });

    // Keyboard support: Escape closes mobile menu and dropdowns
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.has-dropdown.open').forEach(li => {
        li.classList.remove('open');
        const btn = li.querySelector('.nav-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (nav && toggle && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.focus();
      }
    });
  }

  function initHeroVideo() {
    const video = document.querySelector('.hero-video');
    if (!video) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = !!(conn && conn.saveData);
    const effectiveType = conn && conn.effectiveType ? String(conn.effectiveType) : '';
    const slowConnection = /(^|-)2g$/.test(effectiveType) || effectiveType === 'slow-2g';

    // On very slow connections or save-data/reduced-motion, keep the poster image only.
    if (reduceMotion || saveData || slowConnection) {
      video.remove();
      return;
    }

    const source = video.querySelector('source[data-src]');
    if (!source) return;
    source.src = source.getAttribute('data-src');
    source.removeAttribute('data-src');
    video.load();

    const show = () => video.classList.add('is-ready');
    const fail = () => { video.classList.remove('is-ready'); video.remove(); };
    video.addEventListener('loadeddata', show, { once: true });
    video.addEventListener('canplay', () => { video.play().catch(() => {}); }, { once: true });
    video.addEventListener('error', fail, { once: true });
    source.addEventListener('error', fail, { once: true });
  }

  function initSmartHeader() {
    const header = document.querySelector('.site-header');
    const mount = document.getElementById('site-header');
    if (!header || !mount) return;

    let spacer = document.getElementById('header-spacer');
    if (!spacer) {
      spacer = document.createElement('div');
      spacer.id = 'header-spacer';
      spacer.className = 'header-spacer';
      if (mount.parentNode) mount.parentNode.insertBefore(spacer, mount);
    }

    function sizeSpacer() {
      spacer.style.height = mount.offsetHeight + 'px';
    }
    sizeSpacer();
    window.addEventListener('resize', sizeSpacer);
    window.addEventListener('load', sizeSpacer);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeSpacer).catch(() => {});

    let lastY = window.scrollY || window.pageYOffset;
    let ticking = false;

    function update() {
      const y = window.scrollY || window.pageYOffset;
      const nav = document.getElementById('main-nav');
      const menuOpen = !!(nav && nav.classList.contains('open'));
      const dropdownOpen = !!document.querySelector('.has-dropdown:hover, .has-dropdown.open');
      const forceShow = menuOpen || dropdownOpen || y < 90;

      if (forceShow) {
        mount.classList.remove('is-hidden');
      } else if (y > lastY + 6) {
        mount.classList.add('is-hidden');
      } else if (y < lastY - 6) {
        mount.classList.remove('is-hidden');
      }

      mount.classList.toggle('is-stuck', y > 10 && !mount.classList.contains('is-hidden'));
      lastY = y;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    // keep header visible while interacting with dropdowns / mobile menu
    mount.addEventListener('mouseenter', () => mount.classList.remove('is-hidden'));
    mount.addEventListener('mouseleave', () => {
      const y = window.scrollY || window.pageYOffset;
      const nav = document.getElementById('main-nav');
      const menuOpen = !!(nav && nav.classList.contains('open'));
      const dropdownOpen = !!document.querySelector('.has-dropdown:hover, .has-dropdown.open');
      if (y > 90 && !menuOpen && !dropdownOpen) mount.classList.add('is-hidden');
    });

    update();
  }

  function setActive(navKey) {
    if (!navKey) return;
    document.querySelectorAll('[data-nav]').forEach(el => {
      if (el.dataset.nav === navKey) {
        if (el.tagName === 'A') el.classList.add('active');
      }
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function initReveal() {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add('has-js');

    const selectors = [
      '.hero-content > *',
      '.hero-aside .stat',
      '.intro-card',
      '.about-split > *',
      '.section-header',
      '.t-viewport',
      '.service-card',
      '.sub-card',
      '.highlight-card',
      '.stat-item',
      '.project-card',
      '.team-card',
      '.emp-card',
      '.process-step',
      '.gallery-item',
      '.contact-card',
      '.form-card',
      '.sidebar-card',
      '.cta-band .container > *',
      '.footer-grid > *',
      '.content-main > *',
      '.table-wrap',
      '.callout',
      '.clients-row > *'
    ];

    const items = [];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        if (el.closest('.site-header') || el.closest('.topbar') || el.classList.contains('reveal')) return;
        items.push(el);
      });
    });

    // stagger children in common grids
    const gridSelectors = ['.service-grid', '.subservice-grid', '.highlight-grid', '.stats-grid', '.project-grid', '.team-grid', '.emp-grid', '.process-grid', '.gallery-grid', '.intro-grid', '.footer-grid', '.clients-row', '.hero-aside'];
    items.forEach(el => {
      el.classList.add('reveal');
      const parent = el.parentElement;
      if (parent && gridSelectors.some(g => parent.matches(g))) {
        const idx = Array.from(parent.children).indexOf(el);
        el.style.setProperty('--reveal-delay', Math.min(idx * 80, 400) + 'ms');
      }
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // trigger counters inside revealed element
          entry.target.querySelectorAll && entry.target.querySelectorAll('[data-count]').forEach(runCounter);
          if (entry.target.matches && entry.target.matches('[data-count]')) runCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => io.observe(el));

    // reveal anything already in view on load (hero etc.) without waiting for async IO callback
    requestAnimationFrame(() => {
      items.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('is-visible');
          el.querySelectorAll && el.querySelectorAll('[data-count]').forEach(runCounter);
          if (el.matches && el.matches('[data-count]')) runCounter(el);
          io.unobserve(el);
        }
      });
    });

    // also observe counters that may not be inside reveal targets
    document.querySelectorAll('[data-count]').forEach(el => {
      if (!el.closest('.reveal')) io.observe(el);
    });
  }

  function prepareCounters() {
    if (prefersReducedMotion()) return;
    const candidates = document.querySelectorAll('.stat-num, .stat-item .num, .hero-aside .stat-num');
    candidates.forEach(el => {
      if (el.dataset.countReady) return;
      // find first text node with a number
      const nodes = Array.from(el.childNodes);
      let numNode = null;
      let m = null;
      for (const n of nodes) {
        if (n.nodeType === 3) {
          const t = n.textContent.trim();
          const match = t.match(/^(\d+)(\+)?$/);
          if (match) { numNode = n; m = match; break; }
        }
      }
      // fallback: whole text
      if (!m) {
        const t = el.textContent.trim();
        const match = t.match(/^(\d+)(\+)?$/);
        if (match) { m = match; numNode = null; }
      }
      if (!m) return; // skip NABL etc.
      const target = parseInt(m[1], 10);
      const suffix = m[2] || '';
      // Skip year-like values (e.g. 2022, 2024) — counting from 0 feels arbitrary.
      if (!suffix && target >= 1900 && target <= 2099) return;
      el.dataset.count = String(target);
      el.dataset.countSuffix = suffix;
      el.dataset.countReady = '1';
      if (numNode) {
        el._countNode = numNode;
        numNode.textContent = '0' + suffix;
      } else {
        // simple case
        el.dataset.countSimple = '1';
        el.textContent = '0' + suffix;
      }
    });
  }

  function runCounter(el) {
    if (!el || el.dataset.counted === '1' || !el.dataset.count) return;
    el.dataset.counted = '1';
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.countSuffix || '';
    const duration = target > 1000 ? 1800 : 1200;
    const start = performance.now();
    function setVal(val) {
      const out = val + suffix;
      if (el._countNode) {
        el._countNode.textContent = out;
      } else {
        el.textContent = out;
      }
    }
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      setVal(val);
      if (p < 1) requestAnimationFrame(tick);
      else setVal(target);
    }
    requestAnimationFrame(tick);
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const status = form.querySelector('[data-form-status]');
    const submit = form.querySelector('button[type="submit"], input[type="submit"]');
    const mailto = form.getAttribute('action') || 'mailto:vibce22@gmail.com';
    const emailTo = mailto.replace(/^mailto:/i, '').split('?')[0] || 'vibce22@gmail.com';

    function setStatus(message, state) {
      if (!status) return;
      status.hidden = !message;
      status.textContent = message || '';
      status.dataset.state = state || '';
    }

    function fieldErrorEl(field) {
      const id = field.id;
      if (!id) return null;
      const esc = (window.CSS && typeof window.CSS.escape === 'function') ? window.CSS.escape(id) : id.replace(/[^a-zA-Z0-9_-]/g, '\\$&');
      return form.querySelector('[data-error-for="' + esc + '"]');
    }

    function messageFor(field) {
      const v = field.validity;
      if (!v || v.valid) {
        if (field.type === 'tel' && field.value.trim() && (field.value.match(/[0-9]/g) || []).length < 8) {
          return 'Enter a valid phone number (at least 8 digits; +, spaces, hyphens and parentheses allowed).';
        }
        return '';
      }
      if (v.valueMissing) return 'This field is required.';
      if (v.typeMismatch && field.type === 'email') return 'Enter a valid email address (for example: name@example.com).';
      if (v.typeMismatch && field.type === 'tel') return 'Enter a valid phone number.';
      if (v.tooShort) return 'This value is too short.';
      if (v.tooLong) return 'This value is too long.';
      if (v.patternMismatch && field.type === 'tel') return 'Enter a valid phone number (at least 8 digits; +, spaces, hyphens and parentheses allowed).';
      if (v.patternMismatch) return 'Please match the requested format.';
      return 'Please check this value.';
    }

    function showError(field) {
      const msg = messageFor(field);
      const err = fieldErrorEl(field);
      if (err) err.textContent = msg;
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return msg;
    }

    function clearError(field) {
      const err = fieldErrorEl(field);
      if (err) err.textContent = '';
      field.removeAttribute('aria-invalid');
    }

    form.setAttribute('novalidate', '');

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => { clearError(field); setStatus('', ''); });
      field.addEventListener('blur', () => { if (field.value) showError(field); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setStatus('', '');
      const fields = Array.from(form.querySelectorAll('input, select, textarea'));
      let firstInvalid = null;
      fields.forEach((field) => {
        const msg = showError(field);
        if (msg && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        setStatus('Please fix the highlighted fields before sending.', 'error');
        firstInvalid.focus({ preventScroll: false });
        return;
      }

      const name = (form.querySelector('#name')?.value || '').trim();
      const phone = (form.querySelector('#phone')?.value || '').trim();
      const email = (form.querySelector('#email')?.value || '').trim();
      const service = (form.querySelector('#service')?.value || '').trim();
      const location = (form.querySelector('#location')?.value || '').trim();
      const message = (form.querySelector('#message')?.value || '').trim();

      const subject = 'Website enquiry' + (service ? ' - ' + service : '') + (name ? ' (' + name + ')' : '');
      const body = [
        'Name: ' + name,
        'Phone: ' + phone,
        'Email: ' + (email || 'Not provided'),
        'Service: ' + (service || 'Not specified'),
        'Project location: ' + (location || 'Not specified'),
        '',
        'Project details:',
        message
      ].join('\n');

      const href = 'mailto:' + emailTo +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (submit) {
        submit.disabled = true;
        submit.setAttribute('aria-disabled', 'true');
      }
      setStatus('Opening your email app with the enquiry details. If nothing opens, email us directly at ' + emailTo + '.', 'success');

      // Use location.href for mailto navigation; keeps page intact if the client opens.
      window.location.href = href;

      window.setTimeout(() => {
        if (submit) {
          submit.disabled = false;
          submit.removeAttribute('aria-disabled');
        }
      }, 3000);
    });
  }

  function initImageFallbacks() {
    // Hide broken external images so offline/slow connections degrade to the parent surface
    // instead of showing a broken-image icon. Alt text remains available to assistive tech.
    document.addEventListener('error', (e) => {
      const el = e.target;
      if (el && el.tagName === 'IMG' && !el.classList.contains('img-failed')) {
        el.classList.add('img-failed');
      }
    }, true);
    document.querySelectorAll('img').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) img.classList.add('img-failed');
    });
  }

  window.VibrantSite = { render, initNav, setActive, initSmartHeader, initReveal, prepareCounters, initHeroVideo, initTestimonials, initContactForm, initImageFallbacks, init: function(root, navKey){ render(root); initNav(); setActive(navKey); prepareCounters(); initReveal(); initSmartHeader(); initHeroVideo(); initTestimonials(); initContactForm(); initImageFallbacks(); } };
})();
