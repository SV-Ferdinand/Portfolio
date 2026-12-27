import { SITE_CONTENT } from '../data/content.js';
import { state } from '../core/state.js';
import { esc, statusDot } from '../core/utils.js';

    /* Authentic mini App UI previews */
    function renderAppPreview(p) {
      let mockup = '';
      if (p.interactiveType === 'fynn') {
        mockup = `
          <div class="w-full h-full bg-[#171A1F] text-[#E6E4DF] p-4 sm:p-5 flex flex-col justify-between font-mono text-[10px] select-none">
            <div class="flex items-center justify-between border-b border-white/10 pb-2">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-gold"></span>
                <span class="font-bold text-[11px] text-white">Fynn Bot</span>
                <span class="text-white/40 text-[9px]">Telegram · n8n</span>
              </div>
              <span class="text-gold text-[9px]">9Router</span>
            </div>
            <div class="space-y-2 my-auto py-1.5">
              <div class="flex justify-end">
                <span class="px-2.5 py-1 rounded-md bg-[#2B5278] text-white text-[10px]">/saldo</span>
              </div>
              <div class="rounded-md bg-[#222831] border border-white/10 p-2.5 sm:p-3 space-y-1.5 max-w-[86%]">
                <p class="text-gold font-bold text-[10px]">RINGKASAN KEUANGAN</p>
                <div class="grid grid-cols-2 gap-x-3 gap-y-1 text-[9.5px] text-white/80">
                  <span>• Ledger Sync</span><span class="text-right text-emerald-400">Isolated</span>
                  <span>• Gemini Vision</span><span class="text-right text-gold">JSON Ready</span>
                </div>
              </div>
            </div>
            <div class="flex items-center justify-between text-[9px] text-white/45 border-t border-white/10 pt-2">
              <span>/goal · /roast · /undo</span>
              <span class="text-gold/90">Multi-Tenant</span>
            </div>
          </div>
        `;
      } else if (p.interactiveType === 'knn') {
        mockup = `
          <div class="w-full h-full bg-paper text-ink flex select-none font-mono text-[9.5px]">
            <div class="w-[34%] bg-linen/90 border-r border-rule p-3 sm:p-4 flex flex-col justify-between">
              <div class="space-y-1.5">
                <p class="text-[8.5px] uppercase text-golddark font-bold">Filters</p>
                <div class="px-2 py-1 rounded bg-paper border border-rule text-[9px]">Kitchen</div>
                <div class="px-2 py-1 rounded bg-paper border border-rule text-[9px]">Rp420k/m²</div>
                <div class="px-2 py-1 rounded bg-paper border border-rule text-[9px]">K = 3 · 3:1</div>
              </div>
              <span class="text-[8.5px] text-muted">26 Materials</span>
            </div>
            <div class="flex-1 p-3 sm:p-4 flex flex-col justify-between bg-ivory/40">
              <div class="flex items-center justify-between">
                <span class="font-sans font-bold text-xs text-ink">Top-3 Matches</span>
                <span class="text-[8.5px] text-golddark font-bold">KNN + Rules</span>
              </div>
              <div class="space-y-1.5">
                <div class="px-2.5 py-1.5 rounded bg-paper border border-gold flex items-center justify-between">
                  <span class="font-bold text-ink">#1 Porcelain Tile</span>
                  <span class="text-golddark">Rp388k</span>
                </div>
                <div class="px-2.5 py-1.5 rounded bg-paper border border-rule flex items-center justify-between">
                  <span class="text-slatewarm">#2 Linoleum</span>
                  <span class="text-muted">Rp375k</span>
                </div>
                <div class="px-2.5 py-1.5 rounded bg-paper border border-rule flex items-center justify-between">
                  <span class="text-slatewarm">#3 Rubber Floor</span>
                  <span class="text-muted">Rp458k</span>
                </div>
              </div>
              <div class="text-[8.5px] text-muted flex justify-between">
                <span>StandardScaler</span>
                <span class="text-ink font-bold">Streamlit Live</span>
              </div>
            </div>
          </div>
        `;
      } else if (p.interactiveType === 'exercise') {
        mockup = `
          <div class="w-full h-full bg-[#1C1B19] text-ivory p-4 sm:p-5 flex items-center justify-between gap-4 font-mono select-none">
            <div class="space-y-2 max-w-[56%]">
              <span class="inline-block px-2 py-0.5 rounded bg-gold/20 text-gold text-[8.5px] font-bold">MEDIAPIPE POSE</span>
              <p class="font-sans font-semibold text-xs sm:text-sm text-white leading-tight">Skeletal Joint Angle Extractor</p>
              <div class="space-y-0.5 text-[9.5px] text-white/65">
                <p>HIP_ANGLE : <span class="text-gold">78°</span></p>
                <p>KNEE_FLEX : <span class="text-gold">84°</span></p>
                <p>PIPELINE  : <span class="text-white/90">Prototype</span></p>
              </div>
            </div>
            <svg viewBox="0 0 100 100" class="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-white/[0.04] rounded-md border border-white/10">
              <circle cx="54" cy="22" r="6" fill="none" stroke="#F9F7F2" stroke-width="1.6" />
              <line x1="52" y1="28" x2="40" y2="54" stroke="#F9F7F2" stroke-width="2" />
              <line x1="40" y1="54" x2="64" y2="64" stroke="#B88E35" stroke-width="2.2" />
              <line x1="64" y1="64" x2="48" y2="88" stroke="#B88E35" stroke-width="2.2" />
              <circle cx="52" cy="28" r="2.8" fill="#F9F7F2" />
              <circle cx="40" cy="54" r="3.4" fill="#B88E35" />
              <circle cx="64" cy="64" r="3.4" fill="#B88E35" />
              <circle cx="48" cy="88" r="2.8" fill="#F9F7F2" />
            </svg>
          </div>
        `;
      } else {
        mockup = `
          <div class="w-full h-full bg-ink text-ivory p-4 sm:p-5 flex flex-col justify-between font-mono text-[10px] select-none">
            <div class="flex items-center justify-between border-b border-white/10 pb-2">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-gold"></span>
                <span class="text-white/80 text-[9.5px]">lifeos-cli — python</span>
              </div>
              <span class="text-white/40 text-[8.5px]">local log</span>
            </div>
            <div class="space-y-2 my-auto py-1.5 text-[9.5px] leading-snug">
              <p class="text-gold truncate">$ python lifeos.py log study -t "Sys Arch" 60m</p>
              <p class="text-emerald-400">[SAVED] study_block → logs/2026.json</p>
              <p class="text-gold truncate">$ python lifeos.py log run --dist 5km</p>
              <p class="text-white/75">[SAVED] run_session → unified schema</p>
            </div>
            <div class="flex items-center justify-between text-[8.5px] text-white/45 border-t border-white/10 pt-2">
              <span>study · run · fitness</span>
              <span class="text-gold">CLI-First</span>
            </div>
          </div>
        `;
      }

      const imgOverlay = p.cardScreenshot
        ? `<img src="${esc(p.cardScreenshot)}" alt="${esc(p.shortTitle)} preview" loading="lazy" class="absolute inset-0 w-full h-full object-cover object-top bg-ivory" onerror="this.remove()" />`
        : '';

      return `<div class="relative w-full h-full">${mockup}${imgOverlay}</div>`;
    }

    /* =========================================================================
       02 · EDITORIAL COVER FLOW × TYPOGRAPHIC PROJECT INDEX (SELECTED WORKS)
       ========================================================================= */
    export function renderWorkIndex() {
      const mount = document.getElementById('workIndexList');
      if (!mount) return;

      mount.innerHTML = SITE_CONTENT.projects
        .map((p) => {
          const isSelected = p.id === state.selectedWorkId;
          const isLead = p.statusKey === 'operational';
          return `
            <button
              type="button"
              role="tab"
              id="work-tab-${p.id}"
              aria-selected="${isSelected}"
              aria-controls="workFeaturedStage"
              tabindex="${isSelected ? '0' : '-1'}"
              data-work-select="${p.id}"
              class="work-index-item w-full text-left py-2 lg:py-3 pl-3 pr-2 sm:pl-3.5 sm:pr-2.5 block focus-visible:outline-none ${
                isSelected ? 'bg-paper/85' : 'hover:bg-paper/45'
              }"
            >
              <div class="flex flex-wrap lg:flex-nowrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <div class="flex items-baseline gap-2 sm:gap-2.5 min-w-0">
                  <span class="font-serif italic text-base sm:text-lg lg:text-xl leading-none shrink-0 ${
                    isSelected ? 'text-golddark' : 'text-muted'
                  }">${esc(p.index)}</span>
                  <span class="font-sans tracking-[-0.015em] leading-snug break-words ${
                    isSelected ? 'font-bold text-[13.5px] sm:text-[14.5px] lg:text-[15.5px] text-ink' : 'font-medium text-[13px] sm:text-[14px] lg:text-[14.5px] text-slatewarm'
                  }">${esc(p.indexLabel || p.shortTitle)}</span>
                </div>
                <div class="lg:hidden flex items-center gap-1.5 min-w-0">
                  ${statusDot(p.statusKey, p.statusLabel)}
                </div>
                <span class="hidden lg:inline font-mono text-[9.5px] shrink-0 transition-transform ${
                  isSelected ? 'text-golddark font-bold translate-x-0' : 'text-rulestrong'
                }">${isSelected ? 'ACTIVE' : '→'}</span>
              </div>

              <div class="hidden lg:flex mt-1 pl-7 flex-wrap items-center justify-between gap-x-2.5 gap-y-0.5 min-w-0">
                <span class="font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted leading-snug">
                  ${esc(p.category)}
                </span>
                <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                  ${isLead ? '<span class="font-mono text-[9px] uppercase tracking-wider text-golddark font-bold">Lead ·</span>' : ''}
                  ${statusDot(p.statusKey, p.statusLabel)}
                </div>
              </div>
            </button>
          `;
        })
        .join('');
    }

    export function renderWorkStage(animate = true) {
      const mount = document.getElementById('workFeaturedStage');
      if (!mount) return;

      const idx = Math.max(
        0,
        SITE_CONTENT.projects.findIndex((x) => x.id === state.selectedWorkId)
      );
      const p = SITE_CONTENT.projects[idx] || SITE_CONTENT.projects[0];
      const prevP = SITE_CONTENT.projects[(idx - 1 + SITE_CONTENT.projects.length) % SITE_CONTENT.projects.length];
      const nextP = SITE_CONTENT.projects[(idx + 1) % SITE_CONTENT.projects.length];
      const stackSummary = p.stackDetails.slice(0, 5).map((s) => s.name).join(' · ');

      mount.setAttribute('aria-labelledby', `work-tab-${p.id}`);
      mount.innerHTML = `
        <article class="${animate ? 'cover-reveal' : ''} space-y-2 sm:space-y-3">
          <!-- Editorial Metadata & Cover Step Header -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-1 sm:pb-1.5 border-b border-rule font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.1em]">
            <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
              <span class="text-golddark font-bold">COVER ${esc(p.index)} / 0${SITE_CONTENT.projects.length}</span>
              <span class="text-rulestrong">·</span>
              <span class="text-muted">${esc(p.category)}</span>
              <span class="text-rulestrong hidden sm:inline">·</span>
              <span class="hidden sm:inline-flex">${statusDot(p.statusKey, p.statusLabel)}</span>
            </div>

            <div class="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                data-work-select="${prevP.id}"
                aria-label="Previous project: ${esc(prevP.shortTitle)}"
                class="min-w-[30px] min-h-[26px] sm:min-w-[32px] sm:min-h-[28px] px-2 py-0.5 border border-rule bg-paper/80 text-slatewarm hover:border-golddark hover:text-ink transition-colors"
              >←</button>
              <button
                type="button"
                data-work-select="${nextP.id}"
                aria-label="Next project: ${esc(nextP.shortTitle)}"
                class="min-w-[30px] min-h-[26px] sm:min-w-[32px] sm:min-h-[28px] px-2 py-0.5 border border-rule bg-paper/80 text-slatewarm hover:border-golddark hover:text-ink transition-colors"
              >→</button>
            </div>
          </div>

          <!-- Editorial Cover Flow Preview Stage (Controlled height so entire section fits 1 screen) -->
          <div class="relative pt-0.5 pb-0.5 sm:pb-1">
            <div aria-hidden="true" class="hidden sm:block pointer-events-none absolute top-2 -right-2 bottom-3 w-5 border-y border-r border-rule/80 bg-linen/70"></div>
            <div aria-hidden="true" class="hidden sm:block pointer-events-none absolute top-3.5 -right-3.5 bottom-4.5 w-3 border-y border-r border-rule/55 bg-ivory/80"></div>

            <button
              type="button"
              data-open-project="${p.id}"
              aria-label="Open case study for ${esc(p.shortTitle)}"
              class="cover-plate group relative z-10 block w-full h-[185px] sm:h-[235px] lg:h-[clamp(225px,34svh,315px)] border border-rule bg-ivory overflow-hidden text-left"
            >
              <span aria-hidden="true" class="pointer-events-none absolute top-2 left-2 z-20 w-2.5 h-2.5 border-t border-l border-gold/85"></span>
              <span aria-hidden="true" class="pointer-events-none absolute bottom-2 right-2 z-20 w-2.5 h-2.5 border-b border-r border-gold/85"></span>
              <div class="cover-preview-zoom w-full h-full">
                ${renderAppPreview(p)}
              </div>
              <span class="pointer-events-none absolute bottom-2 left-2.5 right-2.5 max-w-max z-20 px-2 py-0.5 bg-ink/85 text-ivory font-mono text-[9.5px] uppercase tracking-[0.09em] truncate">
                FIG ${esc(p.index)} · ${esc(p.statusLabel)}
              </span>
            </button>
          </div>

          <!-- Simplified Editorial Card Hierarchy: Title -> Subtitle -> Open Case Study -->
          <div class="space-y-3 sm:space-y-3.5 pt-0.5">
            <div class="space-y-1.5">
              <h3 class="font-sans font-bold text-[18px] sm:text-[24px] lg:text-[26px] tracking-[-0.025em] leading-[1.15] text-ink">
                <button type="button" data-open-project="${p.id}" class="text-left hover:text-golddark transition-colors">
                  ${esc(p.title)}
                </button>
              </h3>
              <p class="text-justify-clean text-[13px] sm:text-[14.5px] text-slatewarm leading-relaxed max-w-[64ch]">
                ${esc(p.oneLiner)}
              </p>
            </div>

            <!-- Action Row & Stack Metadata -->
            <div class="pt-3 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div class="flex flex-wrap items-center gap-3 sm:gap-3.5">
                <button
                  type="button"
                  data-open-project="${p.id}"
                  class="min-h-[40px] px-4 sm:px-5 py-2 rounded-md bg-ink text-ivory font-mono text-[10.5px] sm:text-[11px] uppercase tracking-wider hover:bg-golddark transition-colors"
                >
                  Open Case Study →
                </button>
                ${
                  p.liveUrl
                    ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="py-1 font-mono text-xs text-ink underline decoration-gold hover:text-golddark underline-offset-4 transition-colors">Live App ↗</a>`
                    : ''
                }
                ${
                  p.githubUrl
                    ? `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="py-1 font-mono text-xs text-slatewarm underline decoration-rule hover:decoration-gold hover:text-golddark underline-offset-4 transition-colors">GitHub ↗</a>`
                    : ''
                }
              </div>

              <span class="font-mono text-[9.5px] sm:text-[10px] text-muted leading-snug truncate max-w-full sm:max-w-[260px]" title="${esc(stackSummary)}">
                ${esc(stackSummary)}
              </span>
            </div>
          </div>
        </article>
      `;
    }

    export function selectWorkProject(projectId, focusTab = false) {
      if (!SITE_CONTENT.projects.some((p) => p.id === projectId)) return;
      const changed = state.selectedWorkId !== projectId;
      state.selectedWorkId = projectId;
      renderWorkIndex();
      if (changed) renderWorkStage(true);
      if (focusTab) {
        const tabEl = document.getElementById(`work-tab-${projectId}`);
        if (tabEl) tabEl.focus();
      }
    }
