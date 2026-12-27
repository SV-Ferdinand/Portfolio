import { SITE_CONTENT } from '../data/content.js';
import { state } from '../core/state.js';
import { prefersReduced } from '../config/constants.js';
import { esc, statusDot } from '../core/utils.js';
import { playTypewriter } from '../effects/typewriter.js';
import { renderInteractivePlayground } from './playground.js';

    export function renderProjectDetailPage(projectId, animateTitle = false) {
      const p = SITE_CONTENT.projects.find((x) => x.id === projectId);
      if (!p) return;

      const crumb = document.getElementById('projectViewCrumb');
      if (crumb) crumb.textContent = `${p.index} / ${p.shortTitle}`;

      const body = document.getElementById('projectViewBody');
      if (!body) return;

      const tab = state.projectTab || 'overview';
      let tabPanel = '';

      if (tab === 'overview') {
        tabPanel = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Problem</span>
              <ul class="space-y-2 text-sm text-slatewarm leading-relaxed">
                ${p.problemPoints.map((pt) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span class="text-justify-clean">${esc(pt)}</span></li>`).join('')}
              </ul>
            </div>
            <div class="sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Solution</span>
              <ul class="space-y-2 text-sm text-slatewarm leading-relaxed">
                ${p.solutionPoints.map((pt) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span class="text-justify-clean">${esc(pt)}</span></li>`).join('')}
              </ul>
            </div>
            <div class="md:col-span-2 sheet-editorial p-5 sm:p-6 space-y-2.5">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">System Architecture</span>
              <p class="text-justify-clean font-mono text-xs sm:text-[13px] text-ink leading-relaxed">${esc(p.architecture)}</p>
            </div>
            <div class="md:col-span-2 sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Engineering Decisions</span>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slatewarm leading-relaxed">
                ${p.decisions.map((d) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span class="text-justify-clean">${esc(d)}</span></li>`).join('')}
              </ul>
            </div>
          </div>
        `;
      } else if (tab === 'stack') {
        tabPanel = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${p.stackDetails
              .map(
                (s) => `
                <div class="sheet-editorial p-5 space-y-1.5">
                  <span class="font-mono text-xs font-bold text-ink block">${esc(s.name)}</span>
                  <p class="text-justify-clean text-sm text-slatewarm leading-relaxed">${esc(s.role)}</p>
                </div>
              `
              )
              .join('')}
          </div>
        `;
      } else {
        tabPanel = `
          <div class="space-y-6">
            <div class="sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Known Limitations</span>
              <ul class="space-y-2 text-sm text-slatewarm leading-relaxed">
                ${p.limitations.map((l) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span class="text-justify-clean">${esc(l)}</span></li>`).join('')}
              </ul>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${p.screenshots
                .map(
                  (sc) => `
                  <figure class="sheet-editorial overflow-hidden">
                    <div class="relative aspect-[16/10] bg-linen/70 flex flex-col items-center justify-center p-4 text-center">
                      <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">${esc(sc.label)}</span>
                      <span class="text-xs text-slatewarm mt-1">${esc(sc.title)}</span>
                      <span class="font-mono text-[9.5px] text-muted mt-1">${esc(sc.src)}</span>
                      <img
                        src="${esc(sc.src)}"
                        alt="${esc(sc.title)}"
                        loading="lazy"
                        class="absolute inset-0 w-full h-full object-cover object-top bg-ivory"
                        onerror="this.remove()"
                      />
                    </div>
                    <figcaption class="px-4 py-2.5 border-t border-rule font-mono text-[10px] text-muted flex items-center justify-between gap-2">
                      <span>${esc(sc.title)}</span>
                      <span class="text-golddark font-bold shrink-0">${esc(sc.label)}</span>
                    </figcaption>
                  </figure>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      }

      body.innerHTML = `
        <header class="space-y-4 border-b border-rule pb-7">
          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.1em]">
            <span class="text-golddark font-bold">CASE STUDY ${esc(p.index)}</span>
            <span class="text-rulestrong">·</span>
            <span class="text-muted">${esc(p.category)}</span>
            <span class="text-rulestrong">·</span>
            ${statusDot(p.statusKey, p.statusLabel)}
          </div>
          <h1 data-typewriter="fast" class="font-sans font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.03em] leading-[1.08] text-ink">${esc(p.title)}</h1>
          <p class="text-justify-clean text-base text-slatewarm leading-relaxed max-w-[65ch]">${esc(p.oneLiner)}</p>

          <div class="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
            ${
              p.liveUrl
                ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md bg-ink text-ivory hover:bg-golddark transition-colors">Launch Live App ↗</a>`
                : ''
            }
            ${
              p.githubUrl
                ? `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md border border-rulestrong bg-paper text-ink hover:border-golddark hover:text-golddark transition-colors">GitHub Repository ↗</a>`
                : `<span class="px-3 py-2 rounded-md border border-dashed border-rulestrong text-muted text-[11px]">GitHub URL · Pending</span>`
            }
          </div>
        </header>

        <section id="projectPlaygroundMount">
          ${renderInteractivePlayground(p)}
        </section>

        <section class="space-y-5">
          <div class="flex flex-wrap items-center gap-2 border-b border-rule pb-3 font-mono text-xs" role="tablist">
            <button type="button" data-project-tab="overview" class="px-3.5 py-2 rounded-md transition-colors ${tab === 'overview' ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}">Overview &amp; Architecture</button>
            <button type="button" data-project-tab="stack" class="px-3.5 py-2 rounded-md transition-colors ${tab === 'stack' ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}">Tech Stack (${p.stackDetails.length})</button>
            <button type="button" data-project-tab="notes" class="px-3.5 py-2 rounded-md transition-colors ${tab === 'notes' ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}">Limitations &amp; Assets</button>
          </div>
          ${tabPanel}
        </section>
      `;

      if (animateTitle && !prefersReduced) {
        const h1 = body.querySelector('h1[data-typewriter]');
        if (h1) playTypewriter(h1);
      }
    }
