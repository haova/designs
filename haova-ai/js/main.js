/* ==========================================================================
   HAOVA // ARMORY LAB — INTERACTIVE ENGINE (PURE VANILLA JS)
   Consumes verified Civitai data from window.HAOVA_DATA
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.HAOVA_DATA;
  if (!DATA) return;

  // ------------------------------------------------------------------------
  // UTILITIES: DOM, CLIPBOARD, TOAST, NUMBER FORMAT
  // ------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmt = (n) => Number(n || 0).toLocaleString('en-US');

  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#hudToast');
    const text = $('#hudToastText');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  async function copyText(str, label = 'COPIED TO CLIPBOARD') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(str);
      } else {
        const ta = document.createElement('textarea');
        ta.value = str;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(label);
    } catch {
      showToast('COPY FAILED — PLEASE COPY MANUALLY');
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const ICO_COPY = '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="5" y="5" width="9" height="9"/><path d="M11 5V2H2v9h3"/></svg>';
  const ICO_TARGET = '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="8" cy="8" r="5"/><path d="M8 1v3M8 12v3M1 8h3M12 8h3"/></svg>';
  const ICO_EXPAND = '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 2h4v4M14 2L9 7M6 14H2v-4M2 14l5-5"/></svg>';

  // ------------------------------------------------------------------------
  // 1. HUD HEADER, OPTICS MODE, SCROLL PROGRESS & ANIMATED COUNTERS
  // ------------------------------------------------------------------------
  function initHud() {
    // Optics toggle (Crimson Firepower <-> Electric Cyan)
    const root = document.documentElement;
    const opticsBtn = $('#opticsToggle');
    const opticsLabel = $('#opticsLabel');

    const applyOptics = (mode) => {
      root.setAttribute('data-theme', mode);
      if (opticsLabel) {
        opticsLabel.textContent = mode === 'cyan' ? 'OPTICS: CYBER CYAN' : 'OPTICS: FIREPOWER';
      }
      try { localStorage.setItem('haova_optics', mode); } catch {}
    };

    try {
      const saved = localStorage.getItem('haova_optics');
      if (saved === 'cyan' || saved === 'crimson') applyOptics(saved);
    } catch {}

    opticsBtn?.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'cyan' ? 'crimson' : 'cyan';
      applyOptics(next);
      showToast(next === 'cyan' ? 'HUD OPTICS // ELECTRIC CYAN ENGAGED' : 'HUD OPTICS // FIREPOWER CRIMSON ENGAGED');
    });

    // Mobile drawer
    const menuBtn = $('#mobileMenuBtn');
    const drawer = $('#mobileDrawer');
    menuBtn?.addEventListener('click', () => {
      const open = drawer.hasAttribute('hidden');
      if (open) {
        drawer.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        drawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
    $$('.mobile-drawer__link', drawer).forEach((link) => {
      link.addEventListener('click', () => {
        drawer.setAttribute('hidden', '');
        menuBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Scroll progress rail
    const progressFill = $('#scrollProgress');
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (progressFill) progressFill.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    // Active Nav Spy
    const navLinks = $$('.hud-nav__link');
    const sections = ['arsenal', 'calibration', 'dossier', 'archive', 'pipeline']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => {
              l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      }, { rootMargin: '-30% 0px -55% 0px' });
      sections.forEach((s) => spy.observe(s));
    }

    // Animated telemetry counters
    const counters = $$('[data-count]');
    const runCounters = () => {
      counters.forEach((el) => {
        const target = parseInt(el.dataset.count, 10);
        if (!Number.isFinite(target)) return;
        const start = performance.now();
        const duration = 1100;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      runCounters();
    }

    // Back to top
    $('#backToTopBtn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Global copy chips
    document.addEventListener('click', (e) => {
      const copyBtn = e.target.closest('[data-copy]');
      if (!copyBtn) return;
      const val = copyBtn.getAttribute('data-copy');
      const label = copyBtn.getAttribute('data-copy-label') || `COPIED // ${val}`;
      copyText(val, label);
    });
  }

  // ------------------------------------------------------------------------
  // 2. HERO SPECIMEN DECK
  // ------------------------------------------------------------------------
  function initHeroDeck() {
    const deck = DATA.heroDeck;
    const selector = $('#heroSelector');
    const stageImg = $('#heroStageImg');
    const codeEl = $('#heroSpecCode');
    const titleEl = $('#heroSpecTitle');
    const cfgEl = $('#heroSpecCfg');
    const stepsEl = $('#heroSpecSteps');
    const weightEl = $('#heroSpecWeight');
    const triggerEl = $('#heroSpecTrigger');
    const linkEl = $('#heroSpecLink');
    if (!selector || !stageImg) return;

    let currentIdx = 0;
    let autoTimer = null;

    selector.innerHTML = deck.map((item, idx) => `
      <button type="button" class="spec-thumb ${idx === 0 ? 'is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-hero-idx="${idx}">
        <img src="${item.image}" alt="${escapeHtml(item.title)}" class="spec-thumb__img" />
        <span class="spec-thumb__label">0${idx + 1} · ${escapeHtml(item.code.split('//')[1]?.trim() || item.title)}</span>
      </button>
    `).join('');

    const showSpecimen = (idx) => {
      currentIdx = idx;
      const item = deck[idx];
      stageImg.classList.add('is-swapping');
      setTimeout(() => {
        stageImg.src = item.image;
        stageImg.alt = item.title;
        stageImg.classList.remove('is-swapping');
      }, 140);

      codeEl.textContent = item.code;
      titleEl.textContent = item.title;
      cfgEl.textContent = item.cfg;
      stepsEl.textContent = item.steps;
      weightEl.textContent = item.weight;
      triggerEl.textContent = item.trigger;
      linkEl.href = item.civitaiUrl;

      $$('.spec-thumb', selector).forEach((btn, i) => {
        btn.classList.toggle('is-active', i === idx);
        btn.setAttribute('aria-selected', String(i === idx));
      });
    };

    selector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hero-idx]');
      if (!btn) return;
      showSpecimen(Number(btn.dataset.heroIdx));
      resetAuto();
    });

    const viewport = $('#heroSpecimen');
    const startAuto = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      autoTimer = setInterval(() => {
        showSpecimen((currentIdx + 1) % deck.length);
      }, 6200);
    };
    const resetAuto = () => {
      clearInterval(autoTimer);
      startAuto();
    };
    viewport?.addEventListener('mouseenter', () => clearInterval(autoTimer));
    viewport?.addEventListener('mouseleave', () => resetAuto());
    startAuto();
  }

  // ------------------------------------------------------------------------
  // 3. SECTION 01 — VISUAL ARSENAL (4 REAL LORAS)
  // ------------------------------------------------------------------------
  let activateChamberFn = null;

  function initArsenal() {
    const grid = $('#arsenalGrid');
    if (!grid) return;

    grid.innerHTML = DATA.models.map((m, mIdx) => {
      const v0 = m.versions[0];
      const p0 = m.previews[0];
      const hasTrigger = m.triggerWords && m.triggerWords.length > 0;
      const triggerVal = hasTrigger ? m.triggerWords[0] : 'NONE';

      return `
        <article class="ordnance-card reveal" data-model-idx="${mIdx}">
          <div class="ordnance-card__top">
            <div class="ordnance-media">
              <div class="ordnance-media__stage">
                <img src="${p0.src}" alt="${escapeHtml(m.name)}" class="ordnance-media__img" data-role="preview-img" loading="lazy" />
                <span class="ordnance-media__unit">${m.unit}</span>
              </div>
              <div class="ordnance-media__strip">
                ${m.previews.map((pr, pIdx) => `
                  <button type="button" class="ordnance-thumb-btn ${pIdx === 0 ? 'is-active' : ''}" data-preview-idx="${pIdx}" title="${escapeHtml(pr.caption)}">
                    <img src="${pr.src}" alt="${escapeHtml(pr.caption)}" loading="lazy" />
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="ordnance-info">
              <div class="ordnance-info__eyebrow font-mono">
                <span class="ordnance-role">${escapeHtml(m.role)}</span>
                <span class="ordnance-dl"><strong>${fmt(m.downloads)}</strong> DL · <strong>${fmt(m.thumbsUp)}</strong> 👍</span>
              </div>

              <h3 class="ordnance-name">${escapeHtml(m.name)}</h3>
              <p class="ordnance-summary">${escapeHtml(m.summaryEn)}</p>

              ${m.techHighlight ? `<div class="ordnance-highlight">${escapeHtml(m.techHighlight)}</div>` : ''}

              <div class="version-tabs" role="tablist" aria-label="Select version for ${escapeHtml(m.name)}">
                ${m.versions.map((v, vIdx) => `
                  <button type="button" class="version-tab ${vIdx === 0 ? 'is-active' : ''}" data-ver-idx="${vIdx}">
                    ${escapeHtml(v.label)} · ${escapeHtml(v.sizeLabel)}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="ordnance-specs font-mono">
            <div>
              <span class="spec-cell__k">TRIGGER WORD</span>
              <span class="spec-cell__v">
                ${hasTrigger
                  ? `<button type="button" class="spec-copy-btn" data-copy="${escapeHtml(triggerVal)}" data-copy-label="COPIED TRIGGER // ${escapeHtml(triggerVal)}"><span>${escapeHtml(triggerVal)}</span>${ICO_COPY}</button>`
                  : `<span style="color:var(--ink-muted)">PASSIVE / NONE</span>`
                }
              </span>
            </div>
            <div>
              <span class="spec-cell__k">WEIGHT</span>
              <span class="spec-cell__v">${escapeHtml(m.recommendedWeight)}</span>
            </div>
            <div>
              <span class="spec-cell__k">CFG / STEPS</span>
              <span class="spec-cell__v">${escapeHtml(m.cfg)} · ${escapeHtml(m.steps.split(' ')[0])}</span>
            </div>
            <div>
              <span class="spec-cell__k">SHA256</span>
              <span class="spec-cell__v">
                <button type="button" class="spec-hash-btn" data-role="sha-btn" data-copy="${v0.sha256}" data-copy-label="COPIED SHA256 // ${v0.sha256}">${v0.sha256}</button>
              </span>
            </div>
          </div>

          <div class="ordnance-footer">
            <span class="ordnance-file font-mono" data-role="file-name" title="${escapeHtml(v0.fileName)}">${escapeHtml(v0.fileName)}</span>
            <div class="ordnance-actions">
              ${m.benchChamber
                ? `<button type="button" class="btn-chamfer btn-chamfer--sm btn-chamfer--ghost" data-jump-chamber="${m.benchChamber}"><span>CALIBRATE</span>${ICO_TARGET}</button>`
                : `<a href="#dossier" class="btn-chamfer btn-chamfer--sm btn-chamfer--ghost">DOSSIER →</a>`
              }
              <a href="${m.civitaiUrl}" target="_blank" rel="noopener noreferrer" class="btn-chamfer btn-chamfer--sm btn-chamfer--ghost">CIVITAI ↗</a>
              <a href="${v0.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn-chamfer btn-chamfer--sm btn-chamfer--accent" data-role="dl-link">GET LORA</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Interactions inside each card
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.ordnance-card');
      if (!card) return;
      const model = DATA.models[Number(card.dataset.modelIdx)];

      // Thumbnail switch
      const thumbBtn = e.target.closest('[data-preview-idx]');
      if (thumbBtn) {
        const idx = Number(thumbBtn.dataset.previewIdx);
        const img = $('[data-role="preview-img"]', card);
        if (img && model.previews[idx]) {
          img.src = model.previews[idx].src;
          img.alt = model.previews[idx].caption;
        }
        $$('.ordnance-thumb-btn', card).forEach((b, i) => b.classList.toggle('is-active', i === idx));
        return;
      }

      // Version tab switch
      const verBtn = e.target.closest('[data-ver-idx]');
      if (verBtn) {
        const vIdx = Number(verBtn.dataset.verIdx);
        const ver = model.versions[vIdx];
        if (!ver) return;
        $$('.version-tab', card).forEach((b, i) => b.classList.toggle('is-active', i === vIdx));
        const shaBtn = $('[data-role="sha-btn"]', card);
        const fileEl = $('[data-role="file-name"]', card);
        const dlLink = $('[data-role="dl-link"]', card);
        if (shaBtn) {
          shaBtn.textContent = ver.sha256;
          shaBtn.setAttribute('data-copy', ver.sha256);
          shaBtn.setAttribute('data-copy-label', `COPIED SHA256 // ${ver.sha256}`);
        }
        if (fileEl) {
          fileEl.textContent = ver.fileName;
          fileEl.title = ver.fileName;
        }
        if (dlLink) dlLink.href = ver.downloadUrl;
        showToast(`VERSION SWITCHED // ${ver.label.toUpperCase()} (${ver.sizeLabel})`);
        return;
      }

      // Jump to Calibration Chamber
      const jumpBtn = e.target.closest('[data-jump-chamber]');
      if (jumpBtn) {
        const ch = jumpBtn.dataset.jumpChamber;
        if (activateChamberFn) activateChamberFn(ch);
        document.getElementById('calibration')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ------------------------------------------------------------------------
  // 4. SECTION 02 — BALLISTIC CALIBRATION BENCH (REAL BENCHMARK SLICES)
  // ------------------------------------------------------------------------
  function initCalibrationBench() {
    const chambers = DATA.calibrationChambers;
    const chamberKeys = Object.keys(chambers);
    const tabsEl = $('#chamberTabs');
    const stage = $('#benchStage');
    const imgBefore = $('#benchImgBefore');
    const imgAfter = $('#benchImgAfter');
    const beforeClip = $('#benchBeforeClip');
    const divider = $('#benchDivider');
    const labelBefore = $('#benchLabelBefore');
    const labelAfter = $('#benchLabelAfter');

    const codeEl = $('#benchCode');
    const baseModelEl = $('#benchBaseModel');
    const titleEl = $('#benchTitle');
    const subEl = $('#benchSubtitle');
    const slider = $('#weightSlider');
    const readout = $('#weightReadout');
    const ticksEl = $('#weightTicks');
    const noteEl = $('#calibrationNote');
    const cfgEl = $('#benchCfg');
    const stepsEl = $('#benchSteps');
    const samplerEl = $('#benchSampler');
    const triggerEl = $('#benchTrigger');
    const payloadEl = $('#benchPayloadCode');

    const meterInk = $('#meterInk');
    const meterInkVal = $('#meterInkVal');
    const meterContrast = $('#meterContrast');
    const meterContrastVal = $('#meterContrastVal');
    const meterFidelity = $('#meterFidelity');
    const meterFidelityVal = $('#meterFidelityVal');

    if (!tabsEl || !stage) return;

    let activeKey = chamberKeys[0];
    let activeLevelIdx = 3;
    let splitPct = 46;

    // Render Chamber tabs
    tabsEl.innerHTML = chamberKeys.map((key, idx) => {
      const ch = chambers[key];
      return `
        <button type="button" class="chamber-tab ${idx === 0 ? 'is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-chamber="${key}">
          <span class="chamber-tab__code">${ch.code}</span>
          <span class="chamber-tab__title">${escapeHtml(ch.title)}</span>
        </button>
      `;
    }).join('');

    const setSplit = (pct) => {
      splitPct = Math.max(4, Math.min(96, pct));
      beforeClip.style.clipPath = `inset(0 ${100 - splitPct}% 0 0)`;
      divider.style.left = `${splitPct}%`;
    };

    const buildPayload = (ch, level) => {
      const loraLine = level.weight > 0
        ? `<lora:${ch.loraFile}:${level.label}>`
        : `// LoRA bypassed (weight 0.00)`;
      const prompt = ch.promptTemplate;
      return `${loraLine}\n${prompt}\n\nSteps: ${ch.steps}, Sampler: ${ch.sampler}, CFG scale: ${ch.cfg}, Model: ${ch.baseModel}`;
    };

    const applyLevel = (lvlIdx) => {
      const ch = chambers[activeKey];
      activeLevelIdx = Math.max(0, Math.min(ch.levels.length - 1, lvlIdx));
      const lvl = ch.levels[activeLevelIdx];

      imgAfter.src = lvl.src;
      imgAfter.alt = `${ch.title} — Weight ${lvl.label}`;
      readout.textContent = lvl.label;
      slider.value = String(activeLevelIdx);
      labelAfter.textContent = lvl.weight === 0 ? 'ACTIVE // NO LORA (0.00)' : `ACTIVE // WEIGHT ${lvl.label}`;
      noteEl.textContent = lvl.note;

      meterInk.style.width = `${lvl.inkDensity}%`;
      meterInkVal.textContent = `${lvl.inkDensity}%`;
      meterContrast.style.width = `${lvl.contrast}%`;
      meterContrastVal.textContent = `${lvl.contrast}%`;
      meterFidelity.style.width = `${lvl.fidelity}%`;
      meterFidelityVal.textContent = `${lvl.fidelity}%`;

      payloadEl.textContent = buildPayload(ch, lvl);

      $$('.weight-tick-btn', ticksEl).forEach((btn, i) => {
        btn.classList.toggle('is-active', i === activeLevelIdx);
      });
    };

    const loadChamber = (key) => {
      if (!chambers[key]) return;
      activeKey = key;
      const ch = chambers[key];

      $$('.chamber-tab', tabsEl).forEach((btn) => {
        const isOn = btn.dataset.chamber === key;
        btn.classList.toggle('is-active', isOn);
        btn.setAttribute('aria-selected', String(isOn));
      });

      stage.style.aspectRatio = ch.aspect || '2 / 3';
      imgBefore.src = ch.baseline.src;
      imgBefore.alt = `${ch.title} — Baseline No LoRA`;
      labelBefore.textContent = `BASELINE // ${ch.baseline.label}`;

      codeEl.textContent = ch.code;
      baseModelEl.textContent = ch.baseModel;
      titleEl.textContent = ch.title;
      subEl.textContent = ch.subtitle;
      cfgEl.textContent = ch.cfg;
      stepsEl.textContent = ch.steps;
      samplerEl.textContent = ch.sampler;
      triggerEl.textContent = ch.trigger;

      slider.min = '0';
      slider.max = String(ch.levels.length - 1);

      ticksEl.innerHTML = ch.levels.map((l, i) => `
        <button type="button" class="weight-tick-btn" data-tick-idx="${i}">W: ${l.label}</button>
      `).join('');

      // Default to recommended highest / sweet spot level
      const defaultIdx = key === 'cozy' ? 2 : ch.levels.length - 1;
      applyLevel(defaultIdx);
      setSplit(46);
    };

    activateChamberFn = loadChamber;

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-chamber]');
      if (!btn) return;
      loadChamber(btn.dataset.chamber);
    });

    slider.addEventListener('input', () => applyLevel(Number(slider.value)));

    ticksEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tick-idx]');
      if (!btn) return;
      applyLevel(Number(btn.dataset.tickIdx));
    });

    $('#copyPayloadBtn')?.addEventListener('click', () => {
      copyText(payloadEl.textContent, 'COPIED COMFYUI PAYLOAD');
    });

    // Pointer drag for Laser Split Comparator
    let dragging = false;
    const updateFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    };

    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });
    const endDrag = () => { dragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Keyboard control on comparator
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(splitPct - 5); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(splitPct + 5); }
    });

    // Open MOSS Turbo vs Base extra plate in lightbox
    $('#openMossPlateBtn')?.addEventListener('click', () => {
      openCustomLightbox({
        code: 'BENCHMARK PLATE // MOSS IMAGE',
        title: 'MOSS IMAGE: TURBO (1.0) vs BASE (0.8 / 1.0)',
        subtitle: '[Krea 2 | MOSS] Action Manga · Official Comparison Grid',
        image: 'https://media.haova.me/2026-designs/haova-ai/bench/moss2_grid.webp',
        civitaiUrl: 'https://civitai.com/models/3019801',
        cfg: '1.0',
        steps: '8 / 28',
        sampler: 'Euler',
        scheduler: 'simple',
        seed: 'BENCHMARK PLATE',
        size: '2896x1774',
        model: 'MOSS Image Turbo / Base',
        loras: [{ name: '[Krea 2 | MOSS] Action Manga (MOSS Image)', weight: '0.8 — 1.0' }],
        prompt: 'Direct side-by-side comparison of Action Manga on MOSS Image Turbo (Weight 1.0) vs MOSS Image Base (Weight 0.8 and 1.0), highlighting structural fidelity and high-contrast cross-hatched manga ink density.'
      });
    });

    loadChamber(chamberKeys[0]);
  }

  // ------------------------------------------------------------------------
  // 5. SECTION 03 — QIARA AELIRA IDENTITY DOSSIER
  // ------------------------------------------------------------------------
  function initQiaraDossier() {
    const q = DATA.qiaraDossier;
    const traitsEl = $('#qiaraTraits');
    const thumbsEl = $('#qiaraThumbs');
    const mainImg = $('#qiaraMainImg');
    const codeEl = $('#qiaraMissionCode');
    const seedEl = $('#qiaraMissionSeed');
    const promptEl = $('#qiaraPromptText');
    const noteEl = $('#qiaraMissionNote');
    const copyBtn = $('#copyQiaraPromptBtn');
    if (!traitsEl || !thumbsEl) return;

    traitsEl.innerHTML = q.traits.map((t) => `
      <div class="trait-box">
        <span class="trait-box__label">${escapeHtml(t.label)}</span>
        <p class="trait-box__value">${escapeHtml(t.value)}</p>
      </div>
    `).join('');

    thumbsEl.innerHTML = q.missions.map((m, idx) => `
      <button type="button" class="dossier-thumb ${idx === 0 ? 'is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-qiara-idx="${idx}">
        <img src="${m.image}" alt="${escapeHtml(m.label)}" loading="lazy" />
        <span>0${idx + 1} · ${escapeHtml(m.label)}</span>
      </button>
    `).join('');

    let activePrompt = q.missions[0].prompt;

    const selectMission = (idx) => {
      const m = q.missions[idx];
      if (!m) return;
      mainImg.src = m.image;
      mainImg.alt = `${q.codename} — ${m.label}`;
      codeEl.textContent = m.code;
      seedEl.textContent = `SEED: ${m.seed}`;
      promptEl.textContent = m.prompt;
      noteEl.textContent = m.note;
      activePrompt = m.prompt;

      $$('.dossier-thumb', thumbsEl).forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
    };

    thumbsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qiara-idx]');
      if (!btn) return;
      selectMission(Number(btn.dataset.qiaraIdx));
    });

    copyBtn?.addEventListener('click', () => {
      copyText(activePrompt, 'COPIED QIARA DISGUISE PROMPT');
    });

    selectMission(0);
  }

  // ------------------------------------------------------------------------
  // 6. SECTION 04 — LIVE FIRE ARCHIVE & TELEMETRY LIGHTBOX
  // ------------------------------------------------------------------------
  let filteredGallery = [...DATA.gallery];
  let lbIndex = -1;
  let lbCustomItem = null;

  function renderGallery(filter = 'all', sort = 'reactions') {
    const grid = $('#archiveGrid');
    if (!grid) return;

    let items = DATA.gallery.filter((item) => {
      if (filter === 'all') return true;
      return item.categories.includes(filter);
    });

    if (sort === 'newest') {
      items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else {
      items = [...items].sort((a, b) => b.reactions - a.reactions);
    }

    filteredGallery = items;

    grid.innerHTML = items.map((item, idx) => `
      <button type="button" class="deploy-card" data-gallery-idx="${idx}" aria-label="Inspect telemetry for ${escapeHtml(item.title)}">
        <div class="deploy-card__media">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" class="deploy-card__img" loading="lazy" />
          <span class="deploy-card__react"><span class="ico">♥</span> ${fmt(item.reactions)}</span>
          <span class="deploy-card__inspect"><span>INSPECT TELEMETRY</span> ${ICO_EXPAND}</span>
        </div>
        <div class="deploy-card__body">
          <span class="deploy-card__sub">${escapeHtml(item.subtitle)} · ${item.createdAt}</span>
          <h3 class="deploy-card__title">${escapeHtml(item.title)}</h3>
          <div class="deploy-card__meta">
            <span>CFG ${Number(item.cfg).toFixed(1)} · ${item.steps} STEPS</span>
            <span>${item.loras.length} LORA${item.loras.length !== 1 ? 'S' : ''}</span>
          </div>
        </div>
      </button>
    `).join('');
  }

  function initArchive() {
    const filtersEl = $('#archiveFilters');
    const sortBtns = $$('.sort-btn');
    const grid = $('#archiveGrid');
    if (!grid) return;

    let activeFilter = 'all';
    let activeSort = 'reactions';

    filtersEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      $$('.filter-pill', filtersEl).forEach((b) => b.classList.toggle('is-active', b === btn));
      renderGallery(activeFilter, activeSort);
    });

    sortBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSort = btn.dataset.sort;
        sortBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGallery(activeFilter, activeSort);
      });
    });

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-gallery-idx]');
      if (!card) return;
      openGalleryLightbox(Number(card.dataset.galleryIdx));
    });

    renderGallery('all', 'reactions');
  }

  // Lightbox Modal Engine
  function populateLightbox(item, navEnabled) {
    const lb = $('#lightbox');
    if (!lb || !item) return;

    $('#lbCode').textContent = item.code || `TELEMETRY INSPECTOR // IMAGE #${item.id}`;
    $('#lbImg').src = item.image;
    $('#lbImg').alt = item.title;
    $('#lbSubtitle').textContent = `${item.subtitle || 'CIVITAI DEPLOYMENT'}${item.createdAt ? ` · ${item.createdAt}` : ''}`;
    $('#lbTitle').textContent = item.title;

    // Reactions chips
    const reactEl = $('#lbReactions');
    if (item.stats) {
      reactEl.innerHTML = `
        <span class="lb-react-chip">TOTAL <strong>${fmt(item.reactions)}</strong></span>
        <span class="lb-react-chip">👍 <strong>${fmt(item.stats.like)}</strong></span>
        <span class="lb-react-chip">❤️ <strong>${fmt(item.stats.heart)}</strong></span>
        <span class="lb-react-chip">😂 <strong>${fmt(item.stats.laugh)}</strong></span>
        <span class="lb-react-chip">😢 <strong>${fmt(item.stats.cry)}</strong></span>
      `;
    } else {
      reactEl.innerHTML = `<span class="lb-react-chip">BENCHMARK PLATE <strong>VERIFIED</strong></span>`;
    }

    // Technical spec cells
    $('#lbSpecsGrid').innerHTML = `
      <div class="lb-spec-cell"><span>CFG SCALE</span><strong>${escapeHtml(item.cfg)}</strong></div>
      <div class="lb-spec-cell"><span>STEPS</span><strong>${escapeHtml(item.steps)}</strong></div>
      <div class="lb-spec-cell"><span>SAMPLER</span><strong>${escapeHtml(item.sampler)} / ${escapeHtml(item.scheduler)}</strong></div>
      <div class="lb-spec-cell"><span>RESOLUTION</span><strong>${escapeHtml(item.size)}</strong></div>
      <div class="lb-spec-cell"><span>SEED</span><strong>${escapeHtml(item.seed)}</strong></div>
      <div class="lb-spec-cell"><span>ENGINE</span><strong>${escapeHtml(item.model)}</strong></div>
    `;

    // LoRA stack
    const lorasWrap = $('#lbLorasWrap');
    const lorasEl = $('#lbLoras');
    if (item.loras && item.loras.length) {
      lorasWrap.hidden = false;
      lorasEl.innerHTML = item.loras.map((l) => `
        <span class="lb-lora-pill">${escapeHtml(l.name)} <strong>@${escapeHtml(l.weight)}</strong></span>
      `).join('');
    } else {
      lorasWrap.hidden = true;
    }

    $('#lbPrompt').textContent = item.prompt || 'No prompt embedded.';
    $('#lbCivitaiLink').href = item.civitaiUrl || 'https://civitai.com/user/haova';

    $('#lbPrevBtn').hidden = !navEnabled;
    $('#lbNextBtn').hidden = !navEnabled;

    lb.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function openGalleryLightbox(idx) {
    lbCustomItem = null;
    lbIndex = idx;
    populateLightbox(filteredGallery[lbIndex], filteredGallery.length > 1);
  }

  function openCustomLightbox(item) {
    lbIndex = -1;
    lbCustomItem = item;
    populateLightbox(item, false);
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (!lb) return;
    lb.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function initLightboxControls() {
    $('#lbBackdrop')?.addEventListener('click', closeLightbox);
    $('#lbCloseBtn')?.addEventListener('click', closeLightbox);

    $('#lbPrevBtn')?.addEventListener('click', () => {
      if (lbIndex < 0 || !filteredGallery.length) return;
      lbIndex = (lbIndex - 1 + filteredGallery.length) % filteredGallery.length;
      populateLightbox(filteredGallery[lbIndex], true);
    });

    $('#lbNextBtn')?.addEventListener('click', () => {
      if (lbIndex < 0 || !filteredGallery.length) return;
      lbIndex = (lbIndex + 1) % filteredGallery.length;
      populateLightbox(filteredGallery[lbIndex], true);
    });

    $('#lbCopyPromptBtn')?.addEventListener('click', () => {
      const item = lbCustomItem || filteredGallery[lbIndex];
      if (item?.prompt) copyText(item.prompt, 'COPIED FULL PROMPT');
    });

    $('#lbCopySeedBtn')?.addEventListener('click', () => {
      const item = lbCustomItem || filteredGallery[lbIndex];
      if (item?.seed) copyText(String(item.seed), `COPIED SEED // ${item.seed}`);
    });

    document.addEventListener('keydown', (e) => {
      const lb = $('#lightbox');
      if (!lb || lb.hasAttribute('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && lbIndex >= 0) $('#lbPrevBtn')?.click();
      if (e.key === 'ArrowRight' && lbIndex >= 0) $('#lbNextBtn')?.click();
    });
  }

  // ------------------------------------------------------------------------
  // 7. SECTION 05 — COMFYUI PIPELINE & REAL CIVITAI BADGES
  // ------------------------------------------------------------------------
  function initPipelineAndBadges() {
    const pipeEl = $('#pipelineSchematic');
    if (pipeEl) {
      pipeEl.innerHTML = DATA.pipelineNodes.map((n) => `
        <div class="pipe-node reveal">
          <span class="pipe-node__step">${escapeHtml(n.step)}</span>
          <h3 class="pipe-node__title">${escapeHtml(n.title)}</h3>
          <div class="pipe-node__artifact">${escapeHtml(n.artifact)}</div>
          <span class="pipe-node__spec">${escapeHtml(n.spec)}</span>
          <p class="pipe-node__desc">${escapeHtml(n.desc)}</p>
        </div>
      `).join('');
    }

    const badgesEl = $('#badgesGrid');
    if (badgesEl) {
      badgesEl.innerHTML = DATA.badges.map((b) => `
        <div class="badge-tile" title="${escapeHtml(b.desc)}">
          <img src="${b.img}" alt="${escapeHtml(b.name)}" class="badge-tile__img" width="60" height="60" loading="lazy" />
          <span class="badge-tile__name">${escapeHtml(b.name)}</span>
          <span class="badge-tile__tier">${escapeHtml(b.tier)}</span>
        </div>
      `).join('');
    }
  }

  // ------------------------------------------------------------------------
  // 8. SCROLL REVEAL OBSERVER
  // ------------------------------------------------------------------------
  function initScrollReveal() {
    const targets = $$('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    targets.forEach((el) => io.observe(el));
  }

  // ------------------------------------------------------------------------
  // BOOT ARMORY LAB
  // ------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initHud();
    initHeroDeck();
    initArsenal();
    initCalibrationBench();
    initQiaraDossier();
    initArchive();
    initLightboxControls();
    initPipelineAndBadges();
    initScrollReveal();
  });
})();
