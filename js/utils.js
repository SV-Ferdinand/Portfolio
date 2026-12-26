    /* =========================================================================
       2. APPLICATION STATE & HELPERS
       ========================================================================= */
    const state = {
      activeMilestoneId: SITE_CONTENT.about.milestones[3].id,
      projectIndex: 0,
      fynnScenarioId: SITE_CONTENT.fynnSimulator[1].id,
      fynnActiveNodeId: 'llm',
      exerciseStageId: SITE_CONTENT.exerciseStages[0].id,
      exercisePostureMode: 'upright',
      lifeosCmdId: SITE_CONTENT.lifeosFlows[0].id,
      knnPresetId: 'kitchen',
      knnK: 3,
      knnViewMode: 'concept',
      knnMobileEmbedForced: false,
      depProjectId: 'fynn-ai',
      depNodeId: 'gemini',
      depView: 'map',
      abstractOpen: false,
      exploreMode: 'orbit',
      activeExploreId: SITE_CONTENT.exploring[0].id,
      exploreQuestionsOpen: false,
      orbitPaused: false,
      openDrawerId: null,
      cmdIndex: 0,
      lastFocus: null,
      drawerTimer: null,
      terminalHistory: [],
    };

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    function esc(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(message) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = message;
      el.classList.remove('opacity-0', 'translate-y-2');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-2');
      }, 2400);
    }

    function copyText(text, label) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`${label} copied: ${text}`);
      } catch (err) {
        showToast(`Copy failed — ${text}`);
      }
    }

    function goTo(selector) {
      const target = document.querySelector(selector);
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }

    function statusChip(key, label) {
      if (key === 'operational') {
        return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-goldtint border border-gold/50 font-mono text-[10px] uppercase tracking-wider text-golddark font-bold"><span class="w-1.5 h-1.5 rounded-full bg-golddark"></span>${esc(label)}</span>`;
      }
      if (key === 'deployed') {
        return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-paper border border-gold font-mono text-[10px] uppercase tracking-wider text-golddark font-bold"><span class="w-1.5 h-1.5 rounded-full bg-gold"></span>${esc(label)}</span>`;
      }
      if (key === 'development') {
        return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-linen border border-rule font-mono text-[10px] uppercase tracking-wider text-ink"><span class="w-1.5 h-1.5 rounded-full bg-gold"></span>${esc(label)}</span>`;
      }
      return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-paper border border-dashed border-rulestrong font-mono text-[10px] uppercase tracking-wider text-muted">${esc(label)}</span>`;
    }

    function smartLink(label, url, pendingText = 'Soon') {
      if (url && url.trim()) {
        return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-mono text-xs text-ink underline decoration-gold underline-offset-4 hover:text-golddark transition-colors">${esc(label)} ↗</a>`;
      }
      return `<span class="inline-flex items-center gap-1.5 font-mono text-xs text-muted border border-dashed border-rulestrong px-2 py-0.5" title="Add real URL in SITE_CONTENT">${esc(label)} · ${esc(pendingText)}</span>`;
    }

    function renderAssetFrame(asset) {
      return `
        <figure class="border border-rule bg-ivory overflow-hidden">
          <div class="px-3.5 py-2 border-b border-rule bg-linen/70 flex items-center justify-between font-mono text-[10px] text-muted">
            <span class="text-golddark font-bold">${esc(asset.label)}</span>
            <span>${esc(asset.src)}</span>
          </div>
          <div class="relative bg-paper p-4 min-h-[140px] flex items-center justify-center">
            <img
              src="${esc(asset.src)}"
              alt="${esc(asset.title)}"
              loading="lazy"
              class="max-w-full h-auto border border-rule"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div style="display:none;" class="w-full py-7 px-4 border border-dashed border-rulestrong bg-ivory/90 flex-col items-center justify-center text-center gap-1.5">
              <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">VISUAL ASSET PLACEHOLDER</span>
              <p class="font-sans font-semibold text-sm text-ink">${esc(asset.title)}</p>
              <p class="font-mono text-[10px] text-muted max-w-md">${esc(asset.caption)}</p>
            </div>
          </div>
          <figcaption class="px-3.5 py-2 border-t border-rule font-mono text-[10px] text-slatewarm">${esc(asset.caption)}</figcaption>
        </figure>
      `;
    }

