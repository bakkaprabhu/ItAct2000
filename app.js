/* =========================================================
   CYBERLEX — MAIN APPLICATION
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Counter Animation ── */
  function animateCounter(el, target, duration = 1800) {
    let start = 0, startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  animateCounter(document.getElementById('counter-offences'), 29);
  animateCounter(document.getElementById('counter-sections'), 42);
  animateCounter(document.getElementById('counter-cases'), 18);
  animateCounter(document.getElementById('counter-years'), 24);

  /* ── Threat Level Helper ── */
  function threatBars(severity) {
    const levels = { critical: 5, high: 4, medium: 3, low: 2 };
    const count = levels[severity] || 3;
    let html = '';
    for (let i = 0; i < 5; i++) {
      html += `<div class="threat-bar ${i < count ? 'active-' + severity : ''}"></div>`;
    }
    return `<div class="threat-meter">${html}</div>`;
  }

  /* ── Build Offence Card ── */
  function buildCard(o) {
    const div = document.createElement('div');
    div.className = `offence-card severity-${o.severity} fade-in-up`;
    div.dataset.id = o.id;
    div.innerHTML = `
      <div class="card-header">
        <div class="card-icon">${o.icon}</div>
        <div class="card-badges">
          <span class="badge badge-section">${o.section.split('/')[0].trim()}</span>
          <span class="badge badge-severity-${o.severity}">${o.severity.toUpperCase()}</span>
          <span class="badge ${o.bailable ? 'badge-bailable' : 'badge-nonbailable'}">${o.bailable ? 'BAILABLE' : 'NON-BAILABLE'}</span>
          ${o.examTags.includes('Most Asked') ? '<span class="badge badge-exam">★ EXAM</span>' : ''}
        </div>
      </div>
      <div class="card-title">${o.title}</div>
      <div class="card-section-ref">${o.section} ${o.ipc ? '| ' + o.ipc : ''}</div>
      <div class="card-desc">${o.shortDesc}</div>
      <div class="card-meta">
        <div class="card-meta-item">
          <span class="cmi-label">IMPRISONMENT</span>
          <span class="cmi-value danger">${o.imprisonment}</span>
        </div>
        <div class="card-meta-item">
          <span class="cmi-label">FINE</span>
          <span class="cmi-value warn">${o.fine}</span>
        </div>
        <div class="card-meta-item">
          <span class="cmi-label">COGNIZABLE</span>
          <span class="cmi-value ${o.cognizable ? 'danger' : 'ok'}">${o.cognizable ? 'YES' : 'NO'}</span>
        </div>
      </div>
      <div class="card-footer">
        ${threatBars(o.severity)}
        <button class="card-view-btn" data-id="${o.id}">VIEW DETAILS ›</button>
      </div>
    `;
    div.addEventListener('click', () => openModal(o));
    div.querySelector('.card-view-btn').addEventListener('click', (e) => { e.stopPropagation(); openModal(o); });
    return div;
  }

  /* ── Render Offences ── */
  let currentData = [...OFFENCES_DATA];
  const grid = document.getElementById('offences-grid');
  const noResults = document.getElementById('no-results');
  const searchCount = document.getElementById('search-count');

  function renderOffences(data) {
    grid.innerHTML = '';
    noResults.style.display = data.length === 0 ? 'block' : 'none';
    searchCount.textContent = data.length + ' Result' + (data.length !== 1 ? 's' : '');
    data.forEach((o, i) => {
      const card = buildCard(o);
      card.style.animationDelay = (i * 0.04) + 's';
      grid.appendChild(card);
    });
    // Intersection observer for fade-in
    observeCards();
  }
  renderOffences(OFFENCES_DATA);

  /* ── Intersection Observer for Cards ── */
  function observeCards() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
  }

  /* ── Search & Filter ── */
  const searchInput  = document.getElementById('search-input');
  const filterSev    = document.getElementById('filter-severity');
  const filterCat    = document.getElementById('filter-category');
  const filterBail   = document.getElementById('filter-bail');
  const resetBtn     = document.getElementById('reset-filters');

  function applyFilters() {
    const q    = searchInput.value.toLowerCase().trim();
    const sev  = filterSev.value;
    const cat  = filterCat.value;
    const bail = filterBail.value;

    currentData = OFFENCES_DATA.filter(o => {
      const matchQ    = !q || o.title.toLowerCase().includes(q) || o.section.toLowerCase().includes(q) || o.shortDesc.toLowerCase().includes(q) || o.ipc.toLowerCase().includes(q) || o.examTags.some(t => t.toLowerCase().includes(q));
      const matchSev  = !sev  || o.severity === sev;
      const matchCat  = !cat  || o.category === cat;
      const matchBail = !bail || (bail === 'bailable' ? o.bailable : !o.bailable);
      return matchQ && matchSev && matchCat && matchBail;
    });
    renderOffences(currentData);
  }

  searchInput.addEventListener('input', applyFilters);
  filterSev.addEventListener('change', applyFilters);
  filterCat.addEventListener('change', applyFilters);
  filterBail.addEventListener('change', applyFilters);
  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    filterSev.value = filterCat.value = filterBail.value = '';
    applyFilters();
  });

  /* ── Modal ── */
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose   = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-content');

  function openModal(o) {
    const caseLawHTML = o.caseLaw.map(c => `
      <div class="case-law-box">
        <div class="clb-case">⚖ ${c.case}</div>
        <div class="clb-summary">${c.summary}</div>
      </div>`).join('');

    const preventionHTML = o.prevention.map(p => `<li>${p}</li>`).join('');
    const examTagsHTML = o.examTags.map(t => `<span class="exam-tag">${t}</span>`).join('');

    modalContent.innerHTML = `
      <div class="modal-title">${o.icon} ${o.title}</div>
      <div class="modal-section-ref">${o.section} | ${o.ipc} | Nature: ${o.nature}</div>
      <div class="modal-grid">
        <div class="modal-field">
          <div class="mf-label">IMPRISONMENT</div>
          <div class="mf-value danger">${o.imprisonment}</div>
        </div>
        <div class="modal-field">
          <div class="mf-label">FINE</div>
          <div class="mf-value danger">${o.fine}</div>
        </div>
        <div class="modal-field">
          <div class="mf-label">COGNIZABLE</div>
          <div class="mf-value ${o.cognizable ? 'danger' : 'highlight'}">${o.cognizable ? 'YES — Police can arrest without warrant' : 'NO — Warrant required'}</div>
        </div>
        <div class="modal-field">
          <div class="mf-label">BAILABLE</div>
          <div class="mf-value ${o.bailable ? 'highlight' : 'danger'}">${o.bailable ? 'YES — Bail as of right' : 'NO — Court discretion for bail'}</div>
        </div>
        <div class="modal-field">
          <div class="mf-label">SEVERITY LEVEL</div>
          <div class="mf-value badge-severity-${o.severity}">${o.severity.toUpperCase()}</div>
        </div>
        <div class="modal-field">
          <div class="mf-label">CATEGORY</div>
          <div class="mf-value highlight">${o.category.toUpperCase()}</div>
        </div>
      </div>

      <div class="modal-divider"></div>

      <div class="modal-section-block">
        <div class="msb-title">📜 LEGAL EXPLANATION</div>
        <div class="msb-content">${o.legalExplanation}</div>
      </div>

      <div class="modal-section-block">
        <div class="msb-title">🎓 STUDENT-FRIENDLY EXPLANATION</div>
        <div class="msb-content">${o.studentExplanation}</div>
      </div>

      <div class="modal-section-block">
        <div class="msb-title">🌍 REAL-WORLD EXAMPLE</div>
        <div class="msb-content">${o.realWorldExample}</div>
      </div>

      <div class="modal-divider"></div>

      <div class="modal-section-block">
        <div class="msb-title">🛡️ PREVENTION TIPS</div>
        <ul class="prevention-list">${preventionHTML}</ul>
      </div>

      <div class="modal-section-block">
        <div class="msb-title">⚖️ LANDMARK CASE LAWS</div>
        ${caseLawHTML}
      </div>

      <div class="modal-divider"></div>

      <div class="modal-section-block">
        <div class="msb-title">📚 EXAM TAGS</div>
        <div class="exam-tags">${examTagsHTML}</div>
      </div>

      <div class="modal-section-block">
        <div class="msb-title">🧠 MEMORY TRICK (MNEMONIC)</div>
        <div class="mnemonic-box">
          <div class="mnemonic-text">💡 ${o.mnemonic}</div>
        </div>
      </div>
    `;
    modalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ── COMPARISON TOOL ── */
  const compareA    = document.getElementById('compare-a');
  const compareB    = document.getElementById('compare-b');
  const compareBtn  = document.getElementById('compare-btn');
  const compareRes  = document.getElementById('compare-result');

  // Populate compare selects
  OFFENCES_DATA.forEach(o => {
    const optA = new Option(`${o.icon} ${o.title}`, o.id);
    const optB = new Option(`${o.icon} ${o.title}`, o.id);
    compareA.add(optA); compareB.add(optB);
  });

  function buildComparePanel(o) {
    return `
      <div class="compare-panel">
        <h3>${o.icon} ${o.title}</h3>
        <div class="compare-row"><div class="cr-label">SECTION</div><div class="cr-value highlight">${o.section}</div></div>
        <div class="compare-row"><div class="cr-label">IPC/BNS</div><div class="cr-value">${o.ipc}</div></div>
        <div class="compare-row"><div class="cr-label">IMPRISONMENT</div><div class="cr-value danger">${o.imprisonment}</div></div>
        <div class="compare-row"><div class="cr-label">FINE</div><div class="cr-value danger">${o.fine}</div></div>
        <div class="compare-row"><div class="cr-label">SEVERITY</div><div class="cr-value">${o.severity.toUpperCase()}</div></div>
        <div class="compare-row"><div class="cr-label">NATURE</div><div class="cr-value">${o.nature}</div></div>
        <div class="compare-row"><div class="cr-label">COGNIZABLE</div><div class="cr-value ${o.cognizable ? 'danger' : ''}">${o.cognizable ? 'YES' : 'NO'}</div></div>
        <div class="compare-row"><div class="cr-label">BAILABLE</div><div class="cr-value ${o.bailable ? 'highlight' : 'danger'}">${o.bailable ? 'YES' : 'NO'}</div></div>
        <div class="compare-row"><div class="cr-label">CATEGORY</div><div class="cr-value">${o.category.toUpperCase()}</div></div>
      </div>`;
  }

  compareBtn.addEventListener('click', () => {
    const idA = parseInt(compareA.value);
    const idB = parseInt(compareB.value);
    if (!idA || !idB) { alert('Please select both offences to compare.'); return; }
    if (idA === idB) { alert('Please select two different offences.'); return; }
    const oA = OFFENCES_DATA.find(o => o.id === idA);
    const oB = OFFENCES_DATA.find(o => o.id === idB);
    compareRes.innerHTML = buildComparePanel(oA) + buildComparePanel(oB);
    compareRes.style.display = 'grid';
    compareRes.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ── TIMELINE ── */
  const tlContainer = document.getElementById('timeline-container');
  TIMELINE_DATA.forEach(item => {
    const div = document.createElement('div');
    div.className = 'tl-item';
    div.innerHTML = `
      <div class="tl-year">${item.year}</div>
      <div class="tl-title">${item.title}</div>
      <div class="tl-desc">${item.desc}</div>`;
    tlContainer.appendChild(div);
  });

  /* ── SECTION FADE-IN OBSERVER ── */
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.05 });
  document.querySelectorAll('.tl-item, .chart-card, .compare-panel').forEach(el => {
    el.classList.add('fade-in-up');
    sectionObserver.observe(el);
  });

  /* ── NAV ACTIVE ON SCROLL ── */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['offences','compare','charts','timeline','flashcards','quiz'];
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 150;
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY && el.offsetTop + el.offsetHeight > scrollY) {
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector(`[href="#${id}"]`)?.classList.add('active');
      }
    });
  });
});
