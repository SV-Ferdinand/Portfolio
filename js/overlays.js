    /* =========================================================================
       4. CASE STUDY DRAWER & COMMAND PALETTE (WITH FOCUS TRAP)
       ========================================================================= */
    function openCaseStudyDrawer(projectId) {
      const p = SITE_CONTENT.projects.find((item) => item.id === projectId);
      if (!p) return;

      clearTimeout(state.drawerTimer);
      state.openDrawerId = projectId;
      if (document.getElementById('caseStudyDrawer').classList.contains('hidden')) state.lastFocus = document.activeElement;

      document.getElementById('drawerContent').innerHTML = `
        <header class="space-y-3 border-b border-rule pb-6">
          <div class="flex flex-wrap items-center gap-2">
            ${statusChip(p.statusKey, p.statusLabel)}
            <span class="font-mono text-[11px] text-muted">${esc(p.category)}</span>
          </div>
          <h2 id="drawerHeading" class="font-sans font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-ink">${esc(p.title)}</h2>
          <p class="text-sm sm:text-[15px] text-slatewarm leading-relaxed">${esc(p.summary)}</p>
          <div class="flex flex-wrap gap-1.5 pt-1">
            ${p.stack.map((t) => `<span class="px-2 py-0.5 bg-linen border border-rule font-mono text-[10px] text-ink">${esc(t)}</span>`).join('')}
          </div>
        </header>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section class="space-y-2">
            <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">01 / Problem</h3>
            <p class="text-sm text-slatewarm leading-relaxed">${esc(p.problem)}</p>
          </section>
          <section class="space-y-2">
            <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">02 / Objective</h3>
            <p class="text-sm text-slatewarm leading-relaxed">${esc(p.objective)}</p>
          </section>
        </div>

        <section class="space-y-2">
          <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">03 / Solution Overview</h3>
          <p class="text-sm text-slatewarm leading-relaxed">${esc(p.solution)}</p>
        </section>

        <section class="space-y-2 p-5 bg-ivory border border-rule">
          <h3 class="font-mono text-[11px] uppercase tracking-wider text-ink font-bold">04 / System Architecture</h3>
          <p class="font-mono text-xs text-slatewarm leading-relaxed">${esc(p.architectureSummary)}</p>
        </section>

        <section class="space-y-2">
          <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">05 / Technical Implementation</h3>
          <p class="text-sm text-slatewarm leading-relaxed">${esc(p.implementation)}</p>
        </section>

        <section class="space-y-2">
          <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">06 / Challenges &amp; Technical Decisions</h3>
          <ul class="space-y-1.5 text-sm text-slatewarm list-disc pl-4 marker:text-gold">
            ${p.challengesAndDecisions.map((x) => `<li>${esc(x)}</li>`).join('')}
          </ul>
        </section>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <section class="space-y-2 p-5 bg-ivory border border-dashed border-rulestrong">
            <h3 class="font-mono text-[11px] uppercase tracking-wider text-ink font-bold">07 / Known Limitations</h3>
            <ul class="space-y-1.5 text-xs sm:text-sm text-slatewarm list-disc pl-4 marker:text-gold">
              ${p.limitations.map((x) => `<li>${esc(x)}</li>`).join('')}
            </ul>
          </section>
          <section class="space-y-2 p-5 bg-ivory border border-rule">
            <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">08 / Future Improvements</h3>
            <ul class="space-y-1.5 text-xs sm:text-sm text-slatewarm list-disc pl-4 marker:text-gold">
              ${(p.futureImprovements || []).map((x) => `<li>${esc(x)}</li>`).join('')}
            </ul>
          </section>
        </div>

        <section class="space-y-3">
          <h3 class="font-mono text-[11px] uppercase tracking-wider text-golddark font-bold">09 / Screenshots &amp; Visual Assets</h3>
          <div class="space-y-3">
            ${(p.screenshots || []).map(renderAssetFrame).join('')}
          </div>
        </section>

        <footer class="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-4">
            ${p.liveUrl ? smartLink('Live Streamlit App', p.liveUrl) : ''}
            ${smartLink('GitHub Repository', p.githubUrl, 'Placeholder')}
          </div>
          <button type="button" data-close-drawer="true" class="px-3 py-1.5 border border-rule font-mono text-xs text-ink hover:border-golddark">Back</button>
        </footer>
      `;

      const drawer = document.getElementById('caseStudyDrawer');
      const panel = document.getElementById('caseStudyPanel');
      drawer.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      setBackgroundInert(true);
      requestAnimationFrame(() => {
        if (state.openDrawerId !== projectId) return;
        drawer.classList.remove('opacity-0');
        panel.classList.remove('translate-x-full');
        const closeBtn = drawer.querySelector('[data-close-drawer]');
        if (closeBtn) closeBtn.focus();
      });
    }

    function closeCaseStudyDrawer() {
      const drawer = document.getElementById('caseStudyDrawer');
      const panel = document.getElementById('caseStudyPanel');
      if (drawer.classList.contains('hidden')) return;
      drawer.classList.add('opacity-0');
      panel.classList.add('translate-x-full');
      document.body.style.overflow = '';
      state.openDrawerId = null;
      setBackgroundInert(false);
      clearTimeout(state.drawerTimer);
      state.drawerTimer = setTimeout(() => {
        drawer.classList.add('hidden');
        if (state.lastFocus && typeof state.lastFocus.focus === 'function') state.lastFocus.focus();
      }, prefersReduced ? 0 : 260);
    }

    function setBackgroundInert(on) {
      document.querySelectorAll('body > header, body > main, body > footer, body > div > header, body > div > main, body > div > footer')
        .forEach((el) => { el.inert = on; });
    }

    /* Command Palette */
    const PALETTE_ITEMS = [
      { label: '01 / Hero — Top', hint: 'Section', action: () => goTo('#hero') },
      { label: '02 / About & Interactive Timeline', hint: 'Section', action: () => goTo('#about') },
      { label: '03 / Projects — Interactive Case Study Deck', hint: 'Section', action: () => goTo('#projects') },
      { label: 'Project: Fynn AI (Operational)', hint: 'Case Study', action: () => { state.projectIndex = 0; renderProjectDeck(); goTo('#projects'); } },
      { label: 'Project: Exercise Form Classification', hint: 'Case Study', action: () => { state.projectIndex = 1; renderProjectDeck(); goTo('#projects'); } },
      { label: 'Project: LifeOS (Python CLI)', hint: 'Case Study', action: () => { state.projectIndex = 2; renderProjectDeck(); goTo('#projects'); } },
      { label: 'Project: Flooring Recommender DSS (KNN · Live)', hint: 'Case Study', action: () => { state.projectIndex = 3; renderProjectDeck(); goTo('#projects'); } },
      { label: 'Live Demo: Flooring Recommender (Streamlit)', hint: 'Interactive', action: () => { state.projectIndex = 3; state.knnViewMode = 'live'; renderProjectDeck(); goTo('#projects'); } },
      { label: '04 / Technology Dependency Map', hint: 'Section', action: () => goTo('#stack') },
      { label: '05 / Research & Publication (SINTA 3)', hint: 'Section', action: () => goTo('#research') },
      { label: '06 / Campus Leadership (HIMSI) & Education', hint: 'Section', action: () => goTo('#campus') },
      { label: '07 / Currently Exploring (Orbital / Neural)', hint: 'Section', action: () => goTo('#exploring') },
      { label: '08 / Contact Terminal', hint: 'Section', action: () => goTo('#contact') },
      { label: 'Copy Email Address', hint: 'Action', action: () => copyText(SITE_CONTENT.contact.email, 'Email') },
    ];

    function getFilteredPaletteItems() {
      const q = (document.getElementById('paletteInput').value || '').trim().toLowerCase();
      return q ? PALETTE_ITEMS.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)) : PALETTE_ITEMS;
    }

    function renderPaletteList() {
      const items = getFilteredPaletteItems();
      if (state.cmdIndex >= items.length) state.cmdIndex = 0;
      const list = document.getElementById('paletteList');
      if (!items.length) {
        document.getElementById('paletteInput').removeAttribute('aria-activedescendant');
        list.innerHTML = `<p class="px-4 py-6 font-mono text-xs text-muted text-center">No matching entries.</p>`;
        return;
      }
      list.innerHTML = items
        .map(
          (item, idx) => `
          <button
            type="button"
            data-palette-idx="${idx}"
            id="palette-opt-${idx}"
            role="option"
            tabindex="-1"
            aria-selected="${idx === state.cmdIndex}"
            class="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs transition-colors ${
              idx === state.cmdIndex ? 'bg-goldtint text-ink font-semibold' : 'bg-paper text-slatewarm hover:bg-ivory'
            }"
          >
            <span>${esc(item.label)}</span>
            <span class="font-mono text-[10px] text-golddark uppercase">${esc(item.hint)}</span>
          </button>
        `
        )
        .join('');
      document.getElementById('paletteInput').setAttribute('aria-activedescendant', `palette-opt-${state.cmdIndex}`);
      document.getElementById(`palette-opt-${state.cmdIndex}`)?.scrollIntoView({ block: 'nearest' });
    }

    function openPalette() {
      const el = document.getElementById('commandPalette');
      if (!el.classList.contains('hidden')) return;
      state.paletteFocus = document.activeElement;
      state.cmdIndex = 0;
      el.classList.remove('hidden');
      el.classList.add('flex');
      const input = document.getElementById('paletteInput');
      input.value = '';
      renderPaletteList();
      input.focus();
    }

    function closePalette() {
      const el = document.getElementById('commandPalette');
      if (el.classList.contains('hidden')) return;
      el.classList.add('hidden');
      el.classList.remove('flex');
      if (typeof state.paletteFocus?.focus === 'function') state.paletteFocus.focus();
    }

    function trapFocus(container, e) {
      if (e.key !== 'Tab') return;
      const focusables = container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!container.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

