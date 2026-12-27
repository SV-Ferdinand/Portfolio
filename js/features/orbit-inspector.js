import { SITE_CONTENT } from '../data/content.js';
import { state, runtime } from '../core/state.js';
import { esc } from '../core/utils.js';
import { triggerToolToTopicPulse, triggerTopicToToolsPulses, triggerFullSystemActivation, drawOrbit, syncOrbitLoop } from './orbit.js';

    export function renderExploreInspector() {
      const tabsEl = document.getElementById('orbitA11yTopics');
      const detailEl = document.getElementById('exploreToolDetail');
      if (!tabsEl || !detailEl) return;

      const isCore = state.orbitSelectionKind === 'core';
      const topic =
        SITE_CONTENT.exploring.find((x) => x.id === state.activeExploreId) || SITE_CONTENT.exploring[0];
      const tool =
        topic.tools.find((t) => t.name === state.activeToolName) || topic.tools[0];

      tabsEl.innerHTML = [
        `
          <button
            type="button"
            role="tab"
            aria-selected="${isCore}"
            data-orbit-core="true"
            class="px-2.5 py-1.5 rounded border transition-colors ${
              isCore
                ? 'bg-ink text-ivory border-ink font-bold'
                : 'bg-paper/80 text-golddark border-gold/60 hover:border-golddark'
            }"
          >AI + SYS</button>
        `,
        ...SITE_CONTENT.exploring.map((tp) => {
          const active = !isCore && tp.id === topic.id;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active}"
              data-orbit-topic="${tp.id}"
              class="px-2.5 py-1.5 rounded border transition-colors ${
                active
                  ? 'bg-ink text-ivory border-ink font-bold'
                  : 'bg-paper/80 text-slatewarm border-rule hover:border-golddark hover:text-ink'
              }"
            >${esc(tp.short)}</button>
          `;
        }),
      ].join('');

      const renderProjectLinks = (ids) => {
        const list = (ids || [])
          .map((id) => SITE_CONTENT.projects.find((p) => p.id === id))
          .filter(Boolean);
        if (!list.length) return '';
        return `
          <div class="pt-3 border-t border-rule space-y-2">
            <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Applied In Projects</span>
            <div class="flex flex-wrap gap-2">
              ${list
                .map(
                  (p) => `
                  <button
                    type="button"
                    data-open-project="${p.id}"
                    class="px-3 py-1.5 rounded-md border border-rule bg-paper font-mono text-[11px] text-ink hover:border-golddark hover:text-golddark transition-colors"
                  >${esc(p.index)} · ${esc(p.shortTitle)} →</button>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      };

      if (isCore) {
        const totalTools = SITE_CONTENT.exploring.reduce((acc, t) => acc + t.tools.length, 0);
        detailEl.innerHTML = `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span class="text-golddark font-bold">System Core · Full Network</span>
              <span class="text-muted">4 Domains · ${totalTools} Tools</span>
            </div>
            <div class="space-y-1">
              <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">AI + Systems Integration</h3>
              <p class="text-justify-clean text-[13.5px] sm:text-sm text-slatewarm leading-relaxed">
                My engineering approach connects AI models with deterministic workflows, clean data boundaries, and usable interfaces. Select any topic below or on the orbit to inspect its tools.
              </p>
            </div>
            <div class="p-3.5 rounded-xl border border-rule bg-paper/80 space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Active Orbital Domains</span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${SITE_CONTENT.exploring
                  .map(
                    (tp) => `
                    <button
                      type="button"
                      data-orbit-topic="${tp.id}"
                      class="p-2.5 rounded-lg border border-rule bg-ivory/70 hover:border-golddark text-left transition-colors"
                    >
                      <span class="font-mono text-[10px] font-bold text-ink block">${esc(tp.short)}</span>
                      <span class="font-mono text-[9.5px] text-muted">${tp.tools.length} tools in orbit →</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
            </div>
            ${renderProjectLinks(SITE_CONTENT.projects.map((p) => p.id))}
          </div>
        `;
        return;
      }

      if (state.orbitSelectionKind === 'tool' && tool) {
        detailEl.innerHTML = `
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              <button type="button" data-orbit-topic="${topic.id}" class="text-golddark font-bold hover:text-ink transition-colors">
                ← ${esc(topic.label)}
              </button>
              <span class="text-muted">Outer Ring · Tool</span>
            </div>

            <div class="space-y-1">
              <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">${esc(tool.name)}</h3>
              <p class="text-justify-clean text-[13.5px] sm:text-sm text-slatewarm leading-relaxed">${esc(tool.role)}</p>
            </div>

            <div class="p-3.5 rounded-xl border border-rule bg-paper/80 space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Tools in ${esc(topic.short)} (${topic.tools.length})</span>
              <div class="flex flex-wrap gap-2">
                ${topic.tools
                  .map((tl) => {
                    const active = tl.name === tool.name;
                    return `
                      <button
                        type="button"
                        data-orbit-tool="${esc(tl.name)}"
                        data-orbit-parent="${topic.id}"
                        class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                          active
                            ? 'bg-ink text-ivory border-ink font-bold'
                            : 'bg-ivory/80 text-slatewarm border-rule hover:border-golddark hover:text-ink'
                        }"
                      >${esc(tl.name)}</button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            ${renderProjectLinks(tool.projects)}
          </div>
        `;
        return;
      }

      detailEl.innerHTML = `
        <div class="space-y-3.5">
          <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
            <span class="text-golddark font-bold">${esc(topic.code)} · Inner Ring Topic</span>
            <span class="text-muted">${topic.tools.length} Tools</span>
          </div>

          <div class="space-y-1">
            <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">${esc(topic.label)}</h3>
            <p class="text-justify-clean text-[13.5px] sm:text-sm text-slatewarm leading-relaxed">${esc(topic.desc)}</p>
          </div>

          <div class="p-3.5 rounded-xl border border-rule bg-paper/85 space-y-2">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span class="text-golddark font-bold">Associated Tech Stack (${topic.tools.length})</span>
              <span class="text-muted">Tap tool to inspect</span>
            </div>
            <div class="flex flex-wrap gap-2">
              ${topic.tools
                .map(
                  (tl) => `
                  <button
                    type="button"
                    data-orbit-tool="${esc(tl.name)}"
                    data-orbit-parent="${topic.id}"
                    class="px-3 py-1.5 rounded-md border border-rule bg-ivory/80 font-mono text-[11px] text-ink hover:border-golddark hover:bg-goldtint/50 transition-colors"
                  >${esc(tl.name)}</button>
                `
                )
                .join('')}
            </div>
          </div>

          ${renderProjectLinks(topic.linkedProjects)}
        </div>
      `;
    }

    export function selectOrbitNodeFromUI(kind, topicId, toolName) {
      runtime.orbitVisible = true;
      if (kind === 'core') {
        state.orbitSelectionKind = 'core';
        triggerFullSystemActivation();
      } else if (kind === 'topic') {
        const topic = SITE_CONTENT.exploring.find((t) => t.id === topicId);
        if (!topic) return;
        state.activeExploreId = topic.id;
        state.activeToolName = topic.tools[0]?.name || '';
        state.orbitSelectionKind = 'topic';
        triggerTopicToToolsPulses(topic.id);
      } else if (kind === 'tool') {
        const topic = SITE_CONTENT.exploring.find((t) => t.id === topicId);
        if (!topic) return;
        state.activeExploreId = topic.id;
        state.activeToolName = toolName;
        state.orbitSelectionKind = 'tool';
        triggerToolToTopicPulse(topic.id, toolName);
      }
      renderExploreInspector();
      syncOrbitLoop();
      drawOrbit(0);
    }
