    /* =========================================================================
       2. APPLICATION STATE & HELPERS
       ========================================================================= */
    const state = {
      activeMilestoneId: SITE_CONTENT.about.milestones.at(-1)?.id,
      projectIndex: 0,
      fynnScenarioId: SITE_CONTENT.fynnSimulator[1]?.id,
      fynnActiveNodeId: 'llm',
      exerciseStageId: SITE_CONTENT.exerciseStages[0]?.id,
      exercisePostureMode: 'upright',
      lifeosCmdId: SITE_CONTENT.lifeosFlows[0]?.id,
      knnPresetId: 'kitchen',
      knnK: 3,
      knnViewMode: 'concept',
      knnMobileEmbedForced: false,
      depProjectId: 'fynn-ai',
      depNodeId: 'gemini',
      depView: 'map',
      abstractOpen: false,
      exploreMode: 'orbit',
      activeExploreId: SITE_CONTENT.exploring[0]?.id,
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

    // Returns a normalized URL, or '' if missing, malformed or using a disallowed protocol.
    function safeUrl(url, protocols = ['https:']) {
      if (typeof url !== 'string' || !url.trim()) return '';
      try {
        const u = new URL(url.trim());
        return protocols.includes(u.protocol) ? u.href : '';
      } catch { return ''; }
    }

    // Local images only: ./assets/... (no scheme, no protocol-relative, no traversal).
    function safeAsset(src) {
      return typeof src === 'string' && /^\.\/assets\/[\w\-./]+$/.test(src) && !src.includes('..') ? src : '';
    }

    function embedUrl(url) {
      const safe = safeUrl(url);
      if (!safe) return '';
      const u = new URL(safe);
      u.searchParams.set('embed', 'true');
      return u.href;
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

    function legacyCopy(text) {
      const ta = document.createElement('textarea');
      const previous = document.activeElement;
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
      previous?.focus?.();
      return ok;
    }

    async function copyText(text, label) {
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch { ok = legacyCopy(text); }
      showToast(ok ? `${label} copied: ${text}` : `Copy failed. ${text}`);
      return ok;
    }

    function goTo(selector) {
      let target = null;
      try { target = document.querySelector(selector); } catch { return; }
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

    function smartLink(label, url, pendingText = 'Not public yet') {
      const href = safeUrl(url);
      if (href) {
        return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-mono text-xs text-ink underline decoration-gold underline-offset-4 hover:text-golddark transition-colors">${esc(label)} ↗</a>`;
      }
      return `<span class="inline-flex items-center gap-1.5 font-mono text-xs text-muted border border-dashed border-rulestrong px-2 py-0.5">${esc(label)} · ${esc(pendingText)}</span>`;
    }

    function renderAssetFrame(asset) {
      const src = safeAsset(asset.src);
      if (!src) {
        return `<div class="border border-dashed border-rulestrong bg-ivory/70 p-4 text-center"><p class="font-sans font-semibold text-sm text-ink">${esc(asset.title)}</p><p class="font-mono text-[10px] text-muted mt-1">Screenshot not available yet</p></div>`;
      }
      return `
        <figure class="border border-rule bg-ivory overflow-hidden">
          <div class="px-3.5 py-2 border-b border-rule bg-linen/70 flex items-center justify-between font-mono text-[10px] text-muted">
            <span class="text-golddark font-bold">${esc(asset.label)}</span>
          </div>
          <div class="relative bg-paper p-4 min-h-[140px] flex items-center justify-center">
            <img
              src="${esc(src)}"
              alt="${esc(asset.title)}"
              loading="lazy"
              class="max-w-full h-auto border border-rule"
            />
          </div>
          <figcaption class="px-3.5 py-2 border-t border-rule font-mono text-[10px] text-slatewarm">${esc(asset.caption)}</figcaption>
        </figure>
      `;
    }

