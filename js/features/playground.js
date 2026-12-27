import { SITE_CONTENT } from '../data/content.js';
import { state } from '../core/state.js';
import { esc } from '../core/utils.js';

    /* =========================================================================
       VIEW B: DEDICATED PROJECT DETAIL PAGE, INTERACTIVE PLAYGROUNDS & ROUTING
       ========================================================================= */
    export function renderInteractivePlayground(p) {
      if (p.interactiveType === 'fynn') {
        const cmd = SITE_CONTENT.fynnSimulator.find((c) => c.id === state.fynnCmdId) || SITE_CONTENT.fynnSimulator[0];
        const nodes = [
          { id: 'tg', label: 'Telegram', sub: 'Trigger' },
          { id: 'master', label: 'Master_User', sub: 'Tenant Map' },
          { id: 'router', label: 'n8n Switch', sub: '8 Branches' },
          { id: 'llm', label: '9Router + AI', sub: 'Gemini Vision' },
          { id: 'sheets', label: 'Google Sheets', sub: 'Per-User DB' },
        ];
        return `
          <div class="sheet-editorial p-5 sm:p-7 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
              <div>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Interactive Architecture Trace</span>
                <p class="text-justify-clean text-xs text-slatewarm mt-0.5">Select a Telegram command to trace its execution path across Fynn AI’s n8n workflow.</p>
              </div>
              <span class="font-mono text-[10px] text-muted uppercase">Live Workflow Map</span>
            </div>

            <div class="flex flex-wrap gap-2">
              ${SITE_CONTENT.fynnSimulator
                .map(
                  (c) => `
                  <button
                    type="button"
                    data-fynn-cmd="${c.id}"
                    class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                      c.id === cmd.id
                        ? 'bg-ink text-ivory border-ink font-bold'
                        : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                    }"
                  >${esc(c.cmd)}</button>
                `
                )
                .join('')}
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              ${nodes
                .map((n, idx) => {
                  const active = cmd.activeNodes.includes(n.id);
                  return `
                    <div class="p-3 rounded-lg border transition-colors ${
                      active ? 'bg-goldtint/70 border-gold text-ink' : 'bg-ivory/50 border-rule text-muted opacity-60'
                    }">
                      <span class="font-mono text-[9px] uppercase tracking-wider block ${active ? 'text-golddark font-bold' : 'text-muted'}">0${idx + 1}</span>
                      <span class="font-sans font-bold text-xs block mt-0.5">${esc(n.label)}</span>
                      <span class="font-mono text-[9.5px] block mt-0.5">${esc(n.sub)}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <div class="rounded-xl bg-ink text-ivory p-4 font-mono text-xs space-y-2">
              <div class="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
                <span>TELEGRAM SIMULATED TRACE</span>
                <span class="text-gold">${cmd.activeNodes.includes('llm') ? 'AI + 9Router Path' : 'Deterministic Direct Path'}</span>
              </div>
              <p><span class="text-gold font-bold">USER &gt;</span> ${esc(cmd.input)}</p>
              <p class="text-ivory/85"><span class="text-emerald-400 font-bold">FYNN &gt;</span> ${esc(cmd.reply)}</p>
            </div>
          </div>
        `;
      }

      if (p.interactiveType === 'knn') {
        const isLive = state.knnViewMode === 'live';
        const liveUrl = p.liveUrl || 'https://flooring-recommender-knn.streamlit.app/';
        const embedUrl = `${liveUrl.replace(/\/$/, '')}/?embed=true`;

        const headerToggle = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rule">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Hybrid Interactive Demo · 26 Materials</span>
              <p class="text-justify-clean text-xs text-slatewarm mt-0.5">Inspect the instant 2-stage KNN algorithm or launch the deployed Streamlit application on demand.</p>
            </div>
            <div class="inline-flex rounded-md border border-rule bg-ivory p-0.5 font-mono text-[11px] shrink-0 self-start">
              <button
                type="button"
                data-knn-view="concept"
                class="px-3 py-1.5 rounded transition-colors ${!isLive ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}"
              >KNN Concept</button>
              <button
                type="button"
                data-knn-view="live"
                class="px-3 py-1.5 rounded transition-colors ${isLive ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}"
              >Live Streamlit App</button>
            </div>
          </div>
        `;

        if (isLive) {
          const showIframeOnMobile = state.knnMobileEmbed;
          return `
            <div class="sheet-editorial p-5 sm:p-7 space-y-4">
              ${headerToggle}
              <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span class="text-muted">Free Streamlit instances may take ~10–30s to wake on first load.</span>
                <a href="${esc(liveUrl)}" target="_blank" rel="noopener noreferrer" class="text-golddark font-bold underline underline-offset-4 hover:text-ink">Open Fullscreen ↗</a>
              </div>

              ${
                !showIframeOnMobile
                  ? `
                  <div class="sm:hidden p-4 rounded-xl border border-rule bg-ivory/70 space-y-3">
                    <p class="text-justify-clean text-xs text-slatewarm leading-relaxed">For the smoothest mobile experience without nested scrolling, launch the Streamlit app in a dedicated tab—or embed it inline below.</p>
                    <div class="flex flex-wrap gap-2">
                      <a href="${esc(liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md bg-ink text-ivory font-mono text-[11px]">Open Streamlit App ↗</a>
                      <button type="button" data-knn-mobile-embed="true" class="px-3.5 py-2 rounded-md border border-rulestrong bg-paper font-mono text-[11px] text-ink">Load Inline Anyway</button>
                    </div>
                  </div>
                `
                  : ''
              }

              <div class="${showIframeOnMobile ? 'block' : 'hidden sm:block'} rounded-xl overflow-hidden border border-rule bg-paper">
                <iframe
                  src="${esc(embedUrl)}"
                  title="Flooring Recommender KNN — Live Streamlit Application"
                  class="w-full h-[540px] border-0"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          `;
        }

        const { presets, points } = SITE_CONTENT.knnDemo;
        const preset = presets.find((x) => x.id === state.knnPresetId) || presets[0];

        const n = points.length;
        const meanCost = points.reduce((a, b) => a + b.cost, 0) / n;
        const meanM = points.reduce((a, b) => a + b.m, 0) / n;
        const stdCost = Math.sqrt(points.reduce((a, b) => a + Math.pow(b.cost - meanCost, 2), 0) / n) || 1;
        const stdM = Math.sqrt(points.reduce((a, b) => a + Math.pow(b.m - meanM, 2), 0) / n) || 1;

        const zCostQ = (preset.budget - meanCost) / stdCost;
        const zMQ = (10 - meanM) / stdM;
        const ceiling = preset.budget * 1.1;

        const evaluated = points
          .map((pt) => {
            const pass = preset.check(pt) && pt.cost <= ceiling;
            const zc = (pt.cost - meanCost) / stdCost;
            const zm = (pt.m - meanM) / stdM;
            const dist = Math.sqrt(3 * Math.pow(zc - zCostQ, 2) + 1 * Math.pow(zm - zMQ, 2));
            return { ...pt, pass, dist };
          })
          .sort((a, b) => a.dist - b.dist);

        const passed = evaluated.filter((pt) => pt.pass);
        const topK = passed.slice(0, Math.min(state.knnK, passed.length));

        return `
          <div class="sheet-editorial p-5 sm:p-7 space-y-5">
            ${headerToggle}

            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-2">
                ${presets
                  .map(
                    (pr) => `
                    <button
                      type="button"
                      data-knn-preset="${pr.id}"
                      class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                        pr.id === preset.id
                          ? 'bg-ink text-ivory border-ink font-bold'
                          : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                      }"
                    >${esc(pr.label)}</button>
                  `
                  )
                  .join('')}
              </div>

              <div class="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <span class="text-muted">K =</span>
                ${[1, 3, 5]
                  .map(
                    (kVal) => `
                    <button
                      type="button"
                      data-knn-k="${kVal}"
                      class="w-7 h-7 rounded border font-bold transition-colors ${
                        state.knnK === kVal
                          ? 'bg-gold text-ink border-golddark'
                          : 'bg-paper text-slatewarm border-rule hover:border-golddark'
                      }"
                    >${kVal}</button>
                  `
                  )
                  .join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div class="md:col-span-5 p-4 rounded-xl border border-rule bg-ivory/70 space-y-2.5 font-mono text-[11px]">
                <span class="text-[10px] uppercase tracking-wider text-golddark font-bold block">Stage 1 · Hard Filter</span>
                <p class="text-ink font-bold">${esc(preset.rule)}</p>
                <p class="text-slatewarm text-[10.5px]">Passed: <strong class="text-ink">${passed.length} / ${n}</strong> materials</p>
                <p class="text-justify-clean text-muted text-[10px]">Stage 2: StandardScaler (μ=${Math.round(meanCost)}k, σ=${Math.round(stdCost)}k) + Weighted Euclidean [3:1] Cost vs Maintenance (target M=10).</p>
                <button type="button" data-knn-view="live" class="mt-1 inline-block text-golddark font-bold underline underline-offset-4 hover:text-ink">
                  Load Live Streamlit App →
                </button>
              </div>

              <div class="md:col-span-7 space-y-2">
                ${
                  topK.length
                    ? topK
                        .map(
                          (item, idx) => `
                          <div class="p-3.5 rounded-xl border ${
                            idx === 0 ? 'border-gold bg-goldtint/45' : 'border-rule bg-paper'
                          } flex items-center justify-between gap-3">
                            <div class="min-w-0">
                              <div class="flex items-center gap-2">
                                <span class="font-mono text-[10px] font-bold text-golddark">#${idx + 1}</span>
                                <span class="font-sans font-bold text-sm text-ink truncate">${esc(item.label)}</span>
                                <span class="font-mono text-[9.5px] text-muted hidden sm:inline">· ${esc(item.cat)}</span>
                              </div>
                              <p class="font-mono text-[10px] text-slatewarm mt-1">
                                WR ${item.wr} · M ${item.m} · D ${item.d} · SR ${item.sr} · TR ${item.tr}
                              </p>
                            </div>
                            <div class="text-right shrink-0 font-mono">
                              <span class="text-xs font-bold text-ink block">Rp${item.cost}k/m²</span>
                              <span class="text-[10px] text-golddark">d = ${item.dist.toFixed(3)}</span>
                            </div>
                          </div>
                        `
                        )
                        .join('')
                    : `<p class="p-4 rounded-xl border border-rule bg-ivory text-xs text-slatewarm">No materials satisfied all hard constraints for this scenario.</p>`
                }
              </div>
            </div>
          </div>
        `;
      }

      if (p.interactiveType === 'exercise') {
        const st = SITE_CONTENT.exerciseStages.find((s) => s.id === state.exerciseStageId) || SITE_CONTENT.exerciseStages[0];
        const flexed = state.exerciseFlexed;
        const hip = flexed ? { x: 42, y: 58 } : { x: 50, y: 52 };
        const knee = flexed ? { x: 66, y: 66 } : { x: 54, y: 72 };
        const ankle = { x: 49, y: 90 };
        const shoulder = flexed ? { x: 56, y: 30 } : { x: 50, y: 26 };

        return `
          <div class="sheet-editorial p-5 sm:p-7 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
              <div>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Conceptual Pose-Estimation Pipeline</span>
                <p class="text-justify-clean text-xs text-slatewarm mt-0.5">Illustrative walkthrough distinguishing active MediaPipe prototype stages from planned work.</p>
              </div>
              <div class="inline-flex rounded-md border border-rule bg-ivory p-0.5 font-mono text-[10.5px]">
                <button type="button" data-ex-posture="upright" class="px-2.5 py-1 rounded ${!flexed ? 'bg-ink text-ivory font-bold' : 'text-slatewarm'}">Upright</button>
                <button type="button" data-ex-posture="flexed" class="px-2.5 py-1 rounded ${flexed ? 'bg-ink text-ivory font-bold' : 'text-slatewarm'}">Squat Flex</button>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              ${SITE_CONTENT.exerciseStages
                .map(
                  (s) => `
                  <button
                    type="button"
                    data-ex-stage="${s.id}"
                    class="p-3 rounded-lg border text-left transition-colors ${
                      s.id === st.id
                        ? 'bg-ink text-ivory border-ink'
                        : 'bg-paper text-slatewarm border-rule hover:border-golddark'
                    }"
                  >
                    <div class="flex items-center justify-between font-mono text-[9.5px]">
                      <span class="${s.id === st.id ? 'text-gold' : 'text-muted'}">${esc(s.step)}</span>
                      <span class="${s.planned ? 'text-amber-500' : 'text-emerald-500'}">${s.planned ? 'Planned' : 'Active'}</span>
                    </div>
                    <span class="font-sans font-bold text-xs block mt-1">${esc(s.name)}</span>
                  </button>
                `
                )
                .join('')}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div class="sm:col-span-4 rounded-xl bg-ink p-4 flex items-center justify-center">
                <svg viewBox="0 0 100 105" class="w-36 h-36">
                  <circle cx="${shoulder.x}" cy="${shoulder.y - 10}" r="6" fill="none" stroke="#F9F7F2" stroke-width="1.6" />
                  <line x1="${shoulder.x}" y1="${shoulder.y}" x2="${hip.x}" y2="${hip.y}" stroke="#F9F7F2" stroke-width="2" />
                  <line x1="${hip.x}" y1="${hip.y}" x2="${knee.x}" y2="${knee.y}" stroke="#B88E35" stroke-width="2.4" />
                  <line x1="${knee.x}" y1="${knee.y}" x2="${ankle.x}" y2="${ankle.y}" stroke="#B88E35" stroke-width="2.4" />
                  <circle cx="${shoulder.x}" cy="${shoulder.y}" r="3" fill="${st.joints.includes('shoulder') ? '#B88E35' : '#F9F7F2'}" />
                  <circle cx="${hip.x}" cy="${hip.y}" r="3.6" fill="${st.joints.includes('hip') ? '#B88E35' : '#F9F7F2'}" />
                  <circle cx="${knee.x}" cy="${knee.y}" r="3.6" fill="${st.joints.includes('knee') ? '#B88E35' : '#F9F7F2'}" />
                  <circle cx="${ankle.x}" cy="${ankle.y}" r="3" fill="${st.joints.includes('ankle') ? '#B88E35' : '#F9F7F2'}" />
                </svg>
              </div>
              <div class="sm:col-span-8 space-y-2">
                <div class="flex items-center gap-2 font-mono text-[10px] uppercase">
                  <span class="text-golddark font-bold">Stage ${esc(st.step)} · ${esc(st.name)}</span>
                  <span class="px-2 py-0.5 rounded border border-rule bg-ivory text-slatewarm">${st.planned ? 'Planned Work' : 'Active Exploration'}</span>
                </div>
                <p class="text-justify-clean text-sm text-slatewarm leading-relaxed">${esc(st.desc)}</p>
                <p class="font-mono text-[11px] text-ink">
                  Conceptual Geometry (${flexed ? 'Flexed' : 'Upright'}): Hip ≈ ${flexed ? '78°' : '168°'} · Knee ≈ ${flexed ? '84°' : '174°'}
                </p>
              </div>
            </div>
          </div>
        `;
      }

      const flow = SITE_CONTENT.lifeosFlows.find((f) => f.id === state.lifeosCmdId) || SITE_CONTENT.lifeosFlows[0];
      return `
        <div class="sheet-editorial p-5 sm:p-7 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Python CLI Workflow</span>
              <p class="text-justify-clean text-xs text-slatewarm mt-0.5">Select a command to inspect LifeOS’s current local CLI behavior vs. planned roadmap.</p>
            </div>
            <span class="font-mono text-[10px] text-muted uppercase">CLI-First Scope</span>
          </div>

          <div class="flex flex-wrap gap-2">
            ${SITE_CONTENT.lifeosFlows
              .map(
                (f) => `
                <button
                  type="button"
                  data-lifeos-cmd="${f.id}"
                  class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                    f.id === flow.id
                      ? 'bg-ink text-ivory border-ink font-bold'
                      : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                  }"
                >${esc(f.cmd)}</button>
              `
              )
              .join('')}
          </div>

          <div class="rounded-xl bg-ink text-ivory p-4 font-mono text-xs space-y-2">
            <div class="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
              <span>lifeos-cli — python</span>
              <span class="${flow.planned ? 'text-amber-400' : 'text-emerald-400'}">${flow.planned ? 'Planned Scope' : 'Current CLI'}</span>
            </div>
            <p class="text-gold break-all">${esc(flow.prompt)}</p>
            <p class="text-ivory/85">${esc(flow.out)}</p>
          </div>
        </div>
      `;
    }
