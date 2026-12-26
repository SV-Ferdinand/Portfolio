    /* =========================================================================
       3. SECTION RENDERERS
       ========================================================================= */

    /* Section 01: Hero */
    function renderHero() {
      const { identity } = SITE_CONTENT;
      document.getElementById('heroFullName').textContent = identity.name;
      document.getElementById('heroStatusBadge').textContent = identity.status;
      document.getElementById('heroLead').textContent = identity.lead;

      document.getElementById('heroSocialLinks').innerHTML = identity.links
        .map((l) => smartLink(l.label, l.url, 'Add URL'))
        .join('');

      document.getElementById('heroInterests').innerHTML = identity.interests
        .map((item) => `<span class="px-2 py-0.5 bg-linen border border-rule font-mono text-[10px] text-ink">${esc(item)}</span>`)
        .join('');
    }

    /* Section 02: About + Clickable Chronological Timeline */
    function renderAboutTimeline() {
      const { about } = SITE_CONTENT;
      document.getElementById('aboutIntro').innerHTML = about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
      document.getElementById('aboutPhilosophy').innerHTML = about.philosophy
        .map(
          (ph) => `
          <div class="p-3 bg-paper/80 border border-rule">
            <span class="font-mono text-[10px] text-golddark font-bold">${esc(ph.code)} // ${esc(ph.title.toUpperCase())}</span>
            <p class="text-xs text-slatewarm mt-1 leading-relaxed">${esc(ph.text)}</p>
          </div>
        `
        )
        .join('');

      const active = about.milestones.find((m) => m.id === state.activeMilestoneId) || about.milestones[0];

      document.getElementById('timelineNodes').innerHTML = about.milestones
        .map((m) => {
          const on = m.id === active.id;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${on}"
              data-milestone="${esc(m.id)}"
              class="text-left p-4 border transition-all ${
                on
                  ? 'bg-ink text-ivory border-ink'
                  : 'bg-paper/90 text-ink border-rule hover:border-golddark'
              }"
            >
              <div class="flex items-center justify-between gap-2 font-mono text-[10px] mb-1">
                <span class="${on ? 'text-gold' : 'text-golddark'} font-bold">${esc(m.step)}</span>
                <span class="${on ? 'text-ivory/65' : 'text-muted'}">${esc(m.period)}</span>
              </div>
              <p class="font-sans font-bold text-sm">${esc(m.title)}</p>
            </button>
          `;
        })
        .join('');

      document.getElementById('timelineDetail').innerHTML = `
        <div class="panel-enter space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
            <span class="text-golddark font-bold">${esc(active.step)} · ${esc(active.period.toUpperCase())}</span>
            <span class="text-muted">SELECTED MILESTONE</span>
          </div>
          <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">${esc(active.title)}</h3>
          <p class="text-sm font-medium text-ink leading-relaxed">${esc(active.summary)}</p>
          <p class="text-sm text-slatewarm leading-relaxed">${esc(active.details)}</p>
          <div class="flex flex-wrap gap-1.5 pt-2 border-t border-rule">
            ${active.focus
              .map((f) => `<span class="px-2.5 py-0.5 bg-linen border border-rule font-mono text-[10px] text-ink">${esc(f)}</span>`)
              .join('')}
          </div>
        </div>
      `;
    }

    /* Section 03: Unified Interactive Case Study Deck with 4 Project-Specific Visualizers */
    function renderFynnInteractiveSvg(activeSim, selectedNodeId) {
      const has = (id) => activeSim.activeNodes.includes(id);
      const box = (id) => {
        const isSel = id === selectedNodeId;
        const isFlow = has(id);
        return {
          fill: isSel ? '#151412' : isFlow ? '#F5EDD8' : '#FFFFFF',
          stroke: isSel ? '#B88E35' : isFlow ? '#B88E35' : '#BFB6A4',
          text: isSel ? '#F9F7F2' : '#151412',
          sub: isSel ? '#F5EDD8' : '#6E685E',
          w: isSel ? '2.4' : isFlow ? '1.8' : '1.1',
        };
      };
      const tg = box('tg');
      const mu = box('master');
      const rt = box('router');
      const llm = box('llm');
      const sh = box('sheets');

      return `
        <svg viewBox="0 0 460 176" class="w-full h-auto block" role="group" aria-label="Interactive Fynn AI n8n system architecture diagram">
          <defs>
            <marker id="arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1.5 L8 5 L0 8.5 z" fill="#B88E35" />
            </marker>
            <marker id="arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 1.5 L8 5 L0 8.5 z" fill="#BFB6A4" />
            </marker>
          </defs>

          <line x1="88" y1="88" x2="112" y2="88" stroke="${has('master') ? '#B88E35' : '#BFB6A4'}" stroke-width="${has('master') ? '2' : '1.2'}" class="${has('master') ? 'flow-active' : ''}" marker-end="url(#${has('master') ? 'arr-gold' : 'arr-muted'})" />
          <line x1="204" y1="88" x2="228" y2="88" stroke="${has('router') ? '#B88E35' : '#BFB6A4'}" stroke-width="${has('router') ? '2' : '1.2'}" class="${has('router') ? 'flow-active' : ''}" marker-end="url(#${has('router') ? 'arr-gold' : 'arr-muted'})" />
          <line x1="318" y1="74" x2="346" y2="44" stroke="${has('llm') ? '#B88E35' : '#BFB6A4'}" stroke-width="${has('llm') ? '2' : '1.2'}" class="${has('llm') ? 'flow-active' : ''}" marker-end="url(#${has('llm') ? 'arr-gold' : 'arr-muted'})" />
          <line x1="318" y1="102" x2="346" y2="130" stroke="${has('sheets') ? '#B88E35' : '#BFB6A4'}" stroke-width="${has('sheets') ? '2' : '1.2'}" class="${has('sheets') ? 'flow-active' : ''}" marker-end="url(#${has('sheets') ? 'arr-gold' : 'arr-muted'})" />
          <line x1="402" y1="68" x2="402" y2="104" stroke="${has('llm') && has('sheets') ? '#B88E35' : '#DCD5C7'}" stroke-width="1.4" stroke-dasharray="3 3" />

          <g data-fynn-node="tg" tabindex="0" role="button" aria-pressed="${selectedNodeId === 'tg'}" aria-label="Inspect Telegram Bot API node" class="cursor-pointer">
            <rect x="6" y="64" width="82" height="48" fill="${tg.fill}" stroke="${tg.stroke}" stroke-width="${tg.w}" />
            <text x="14" y="84" fill="${tg.text}" font-family="Space Mono" font-size="8.5" font-weight="700">Telegram</text>
            <text x="14" y="99" fill="${tg.sub}" font-family="Space Mono" font-size="7.5">Trigger</text>
          </g>

          <g data-fynn-node="master" tabindex="0" role="button" aria-pressed="${selectedNodeId === 'master'}" aria-label="Inspect Master_User provisioning node" class="cursor-pointer">
            <rect x="116" y="64" width="88" height="48" fill="${mu.fill}" stroke="${mu.stroke}" stroke-width="${mu.w}" />
            <text x="123" y="84" fill="${mu.text}" font-family="Space Mono" font-size="8.5" font-weight="700">Master_User</text>
            <text x="123" y="99" fill="${mu.sub}" font-family="Space Mono" font-size="7.5">Auth / Provision</text>
          </g>

          <g data-fynn-node="router" tabindex="0" role="button" aria-pressed="${selectedNodeId === 'router'}" aria-label="Inspect n8n Switch Router node" class="cursor-pointer">
            <rect x="232" y="64" width="86" height="48" fill="${rt.fill}" stroke="${rt.stroke}" stroke-width="${rt.w}" />
            <text x="239" y="84" fill="${rt.text}" font-family="Space Mono" font-size="8.5" font-weight="700">n8n Switch</text>
            <text x="239" y="99" fill="${rt.sub}" font-family="Space Mono" font-size="7.5">8 Cmd Rules</text>
          </g>

          <g data-fynn-node="llm" tabindex="0" role="button" aria-pressed="${selectedNodeId === 'llm'}" aria-label="Inspect 9Router and Gemini Multimodal node" class="cursor-pointer">
            <rect x="350" y="18" width="104" height="50" fill="${llm.fill}" stroke="${llm.stroke}" stroke-width="${llm.w}" />
            <text x="358" y="39" fill="${llm.text}" font-family="Space Mono" font-size="8.5" font-weight="700">9Router + LLM</text>
            <text x="358" y="54" fill="${llm.sub}" font-family="Space Mono" font-size="7.5">Vision / Text</text>
          </g>

          <g data-fynn-node="sheets" tabindex="0" role="button" aria-pressed="${selectedNodeId === 'sheets'}" aria-label="Inspect Google Drive and Sheets node" class="cursor-pointer">
            <rect x="350" y="108" width="104" height="50" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="${sh.w}" />
            <text x="358" y="129" fill="${sh.text}" font-family="Space Mono" font-size="8.5" font-weight="700">Drive/Sheets</text>
            <text x="358" y="144" fill="${sh.sub}" font-family="Space Mono" font-size="7.5">Ledger / Goals</text>
          </g>
        </svg>
      `;
    }

    function renderFynnInteractive() {
      const activeSim = SITE_CONTENT.fynnSimulator.find((s) => s.id === state.fynnScenarioId) || SITE_CONTENT.fynnSimulator[0];
      const activeNode = SITE_CONTENT.fynnNodes[state.fynnActiveNodeId] || SITE_CONTENT.fynnNodes.router;

      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-golddark font-bold">
              INTERACTIVE ARCHITECTURE &amp; FLOW TRACE
            </span>
            <span class="font-mono text-[10px] text-muted">CLICK COMMAND OR NODE</span>
          </div>

          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Trace Fynn AI command">
            ${SITE_CONTENT.fynnSimulator
              .map((s) => {
                const on = s.id === activeSim.id;
                return `
                  <button
                    type="button"
                    data-fynn-cmd="${esc(s.id)}"
                    aria-pressed="${on}"
                    class="px-2.5 py-1 font-mono text-[11px] border transition-colors ${
                      on ? 'bg-ink text-ivory border-ink' : 'bg-paper text-ink border-rule hover:border-golddark'
                    }"
                  >
                    ${esc(s.cmd)}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="bg-paper border border-rule p-3 space-y-2.5">
            ${renderFynnInteractiveSvg(activeSim, activeNode.id)}
            <div class="p-3 bg-ivory border-l-2 border-gold space-y-1">
              <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <span class="text-golddark font-bold">COMPONENT: ${esc(activeNode.name.toUpperCase())}</span>
                <span class="text-muted">LINKS: ${esc((activeNode.connectsTo || []).map((id) => SITE_CONTENT.fynnNodes[id]?.name || id).join(' · '))}</span>
              </div>
              <p class="text-xs text-ink font-medium">${esc(activeNode.role)}</p>
              <p class="text-[11px] text-slatewarm leading-relaxed">${esc(activeNode.detail)}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="bg-paper border border-rule p-3 space-y-2">
              <span class="font-mono text-[10px] uppercase text-muted block">WALKTHROUGH (${esc(activeSim.cmd)})</span>
              <div class="bg-linen px-2.5 py-1.5 font-mono text-[11px] text-ink">&gt; ${esc(activeSim.input)}</div>
              <div class="bg-goldtint/75 border-l-2 border-gold px-2.5 py-2 text-xs text-ink leading-relaxed">${esc(activeSim.reply)}</div>
            </div>
            <div class="bg-ink text-ivory p-3 space-y-1.5 overflow-x-auto">
              <span class="font-mono text-[10px] uppercase text-gold block">FLOW TRACE</span>
              <pre class="font-mono text-[10px] leading-relaxed text-ivory/90 whitespace-pre-wrap">${esc(activeSim.payload)}</pre>
            </div>
          </div>
        </div>
      `;
    }

    function renderExerciseInteractive() {
      const stages = SITE_CONTENT.exerciseStages;
      const active = stages.find((s) => s.id === state.exerciseStageId) || stages[0];
      const flexed = state.exercisePostureMode === 'flexed';

      const pts = flexed
        ? { head: [110, 44], shoulder: [104, 66], elbow: [132, 82], hip: [78, 114], knee: [122, 128], ankle: [94, 166], hipAngle: '78°', kneeAngle: '84°' }
        : { head: [104, 24], shoulder: [102, 48], elbow: [112, 82], hip: [98, 98], knee: [104, 134], ankle: [98, 168], hipAngle: '172°', kneeAngle: '174°' };

      const hl = (name) => active.highlightJoints.includes(name);

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-golddark font-bold">
              POSE-ESTIMATION PIPELINE VISUALIZER
            </span>
            <span class="px-2 py-0.5 border border-dashed border-rulestrong bg-paper font-mono text-[9.5px] text-muted">
              CONCEPTUAL EXPLAINER · NO FAKE METRICS
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="group" aria-label="Select pose pipeline stage">
            ${stages
              .map((st) => {
                const on = st.id === active.id;
                return `
                  <button
                    type="button"
                    data-ex-stage="${esc(st.id)}"
                    aria-pressed="${on}"
                    class="p-2 border text-left transition-colors ${
                      on ? 'bg-ink text-ivory border-ink' : 'bg-paper text-ink border-rule hover:border-golddark'
                    }"
                  >
                    <span class="font-mono text-[9px] ${on ? 'text-gold' : 'text-golddark'} block">${esc(st.step)} · ${st.isPlanned ? 'PLANNED' : 'ACTIVE'}</span>
                    <span class="font-mono text-[10.5px] font-bold leading-tight block mt-0.5">${esc(st.name.split(' ')[0])}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-paper border border-rule p-4 items-center">
            <div class="sm:col-span-5 flex flex-col items-center space-y-2">
              <svg viewBox="0 0 210 185" class="w-full max-w-[200px] h-auto bg-ivory border border-rule" role="img" aria-label="Conceptual human pose landmark schematic">
                <line x1="20" y1="168" x2="190" y2="168" stroke="#DCD5C7" stroke-width="1" stroke-dasharray="3 3" />
                <line x1="${pts.shoulder[0]}" y1="${pts.shoulder[1]}" x2="${pts.elbow[0]}" y2="${pts.elbow[1]}" stroke="#4D4942" stroke-width="2" />
                <line x1="${pts.shoulder[0]}" y1="${pts.shoulder[1]}" x2="${pts.hip[0]}" y2="${pts.hip[1]}" stroke="#151412" stroke-width="2.4" />
                <line x1="${pts.hip[0]}" y1="${pts.hip[1]}" x2="${pts.knee[0]}" y2="${pts.knee[1]}" stroke="${hl('hip') && hl('knee') ? '#B88E35' : '#151412'}" stroke-width="2.6" />
                <line x1="${pts.knee[0]}" y1="${pts.knee[1]}" x2="${pts.ankle[0]}" y2="${pts.ankle[1]}" stroke="${hl('knee') ? '#B88E35' : '#151412'}" stroke-width="2.6" />

                <circle cx="${pts.head[0]}" cy="${pts.head[1]}" r="9" fill="#FFFFFF" stroke="#151412" stroke-width="1.6" />
                <circle cx="${pts.shoulder[0]}" cy="${pts.shoulder[1]}" r="${hl('shoulder') ? 5 : 3.5}" fill="${hl('shoulder') ? '#B88E35' : '#151412'}" />
                <circle cx="${pts.hip[0]}" cy="${pts.hip[1]}" r="${hl('hip') ? 5.5 : 3.5}" fill="${hl('hip') ? '#B88E35' : '#151412'}" />
                <circle cx="${pts.knee[0]}" cy="${pts.knee[1]}" r="${hl('knee') ? 5.5 : 3.5}" fill="${hl('knee') ? '#B88E35' : '#151412'}" />
                <circle cx="${pts.ankle[0]}" cy="${pts.ankle[1]}" r="${hl('ankle') ? 5 : 3.5}" fill="${hl('ankle') ? '#B88E35' : '#151412'}" />

                <text x="12" y="22" fill="#6E685E" font-family="Space Mono" font-size="8">HIP: ${pts.hipAngle}</text>
                <text x="12" y="34" fill="#6E685E" font-family="Space Mono" font-size="8">KNEE: ${pts.kneeAngle}</text>
              </svg>

              <div class="inline-flex border border-rule bg-ivory p-0.5" role="group" aria-label="Toggle conceptual posture frame">
                <button
                  type="button"
                  data-ex-posture="upright"
                  aria-pressed="${!flexed}"
                  class="px-2.5 py-1 font-mono text-[10px] ${!flexed ? 'bg-ink text-ivory' : 'text-slatewarm hover:text-ink'}"
                >
                  Upright Frame
                </button>
                <button
                  type="button"
                  data-ex-posture="flexed"
                  aria-pressed="${flexed}"
                  class="px-2.5 py-1 font-mono text-[10px] ${flexed ? 'bg-ink text-ivory' : 'text-slatewarm hover:text-ink'}"
                >
                  Flexed Frame
                </button>
              </div>
            </div>

            <div class="sm:col-span-7 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-[10px] text-golddark font-bold">STAGE ${esc(active.step)}</span>
                <span class="px-2 py-0.5 font-mono text-[9.5px] border ${
                  active.isPlanned ? 'border-dashed border-rulestrong text-muted bg-ivory' : 'border-gold/60 bg-goldtint text-golddark font-bold'
                }">${esc(active.maturity)}</span>
              </div>
              <h4 class="font-sans font-bold text-lg text-ink">${esc(active.name)}</h4>
              <p class="text-xs text-ink leading-relaxed">${esc(active.summary)}</p>
              <p class="text-xs text-slatewarm leading-relaxed">${esc(active.detail)}</p>
            </div>
          </div>

          <div class="p-3 bg-paper border border-dashed border-rulestrong font-mono text-[10px] text-slatewarm leading-relaxed">
            STATUS BOUNDARY: Stages 01–03 reflect active local MediaPipe &amp; Python ML experimentation. Stage 04 is planned research—no finalized accuracy benchmark is claimed.
          </div>
        </div>
      `;
    }

    function renderLifeosInteractive() {
      const flows = SITE_CONTENT.lifeosFlows;
      const active = flows.find((f) => f.id === state.lifeosCmdId) || flows[0];

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-golddark font-bold">
              PYTHON CLI WORKFLOW VISUALIZER
            </span>
            <span class="px-2 py-0.5 border border-rule bg-paper font-mono text-[9.5px] ${
              active.isPlanned ? 'text-muted border-dashed' : 'text-golddark font-bold'
            }">
              ${esc(active.scope)}
            </span>
          </div>

          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Select LifeOS CLI command">
            ${flows
              .map((f) => {
                const on = f.id === active.id;
                return `
                  <button
                    type="button"
                    data-lifeos-cmd="${esc(f.id)}"
                    aria-pressed="${on}"
                    class="px-2.5 py-1 border font-mono text-[11px] transition-colors ${
                      on
                        ? 'bg-ink text-ivory border-ink'
                        : f.isPlanned
                          ? 'bg-ivory text-muted border-dashed border-rulestrong hover:border-golddark'
                          : 'bg-paper text-ink border-rule hover:border-golddark'
                    }"
                  >
                    ${esc(f.cmd)}
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="bg-ink text-ivory border border-ink p-4 space-y-2 font-mono text-[11px]">
            <div class="flex items-center justify-between text-[9.5px] text-ivory/60 border-b border-white/10 pb-2">
              <span>lifeos-cli // python</span>
              <span class="text-gold">${active.isPlanned ? 'ROADMAP ONLY' : 'CURRENT CLI'}</span>
            </div>
            <p class="text-gold break-all">${esc(active.prompt)}</p>
            <p class="text-ivory/90">&rarr; ${esc(active.output)}</p>
          </div>

          <div class="bg-paper border border-rule p-4 space-y-3">
            <span class="font-mono text-[10px] uppercase tracking-wider text-muted block">EXECUTION FLOW</span>
            <div class="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
              ${active.pipeline
                .map(
                  (step, idx) => `
                  <span class="px-2.5 py-1 border ${
                    active.isPlanned ? 'border-dashed border-rulestrong bg-ivory text-muted' : 'border-gold/60 bg-goldtint/70 text-ink font-bold'
                  }">${esc(step)}</span>
                  ${idx < active.pipeline.length - 1 ? '<span class="text-golddark font-bold">&rarr;</span>' : ''}
                `
                )
                .join('')}
            </div>
            <p class="text-xs text-slatewarm leading-relaxed">${esc(active.detail)}</p>
          </div>
        </div>
      `;
    }

    function renderKnnInteractive(project) {
      const liveUrl = safeUrl(project?.liveUrl) || 'https://flooring-recommender-knn.streamlit.app/';
      const embedSrc = embedUrl(liveUrl);
      const isLive = state.knnViewMode === 'live';

      const modeHeader = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-golddark font-bold">
            ${isLive ? 'LIVE STREAMLIT APP (ON-DEMAND)' : 'INTERACTIVE KNN CONCEPT VISUALIZER'}
          </span>
          <div class="inline-flex border border-rule bg-paper p-0.5" role="group" aria-label="Switch KNN demo view">
            <button
              type="button"
              data-knn-view="concept"
              aria-pressed="${!isLive}"
              class="px-2.5 py-1 font-mono text-[10.5px] transition-colors ${!isLive ? 'bg-ink text-ivory' : 'text-slatewarm hover:text-ink'}"
            >
              KNN Concept
            </button>
            <button
              type="button"
              data-knn-view="live"
              aria-pressed="${isLive}"
              class="px-2.5 py-1 font-mono text-[10.5px] transition-colors ${isLive ? 'bg-gold text-ink font-bold' : 'text-slatewarm hover:text-ink'}"
            >
              Live Streamlit App
            </button>
          </div>
        </div>
      `;

      if (isLive) {
        return `
          <div class="space-y-3 panel-enter">
            ${modeHeader}

            <div class="bg-paper border border-rule overflow-hidden">
              <div class="px-3 py-2 border-b border-rule bg-linen/70 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <span class="text-slatewarm">flooring-recommender-knn.streamlit.app · 26 records</span>
                <a
                  href="${esc(liveUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-golddark font-bold underline underline-offset-2 hover:text-ink"
                >
                  Open Fullscreen ↗
                </a>
              </div>

              ${
                !state.knnMobileEmbedForced
                  ? `<div class="sm:hidden p-5 bg-ivory/80 text-center space-y-3">
                       <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold block">MOBILE VIEW RECOMMENDED</span>
                       <p class="text-xs text-slatewarm leading-relaxed">
                         Opening the Streamlit app in a full browser tab avoids nested scrolling on smaller screens.
                       </p>
                       <div class="flex flex-wrap items-center justify-center gap-2">
                         <a
                           href="${esc(liveUrl)}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="chamfer px-4 py-2 bg-ink text-ivory font-mono text-[11px] hover:bg-golddark transition-colors"
                         >
                           Open Live App ↗
                         </a>
                         <button
                           type="button"
                           data-knn-mobile-embed="true"
                           class="px-3 py-2 border border-rule bg-paper font-mono text-[11px] text-ink hover:border-golddark"
                         >
                           Embed Here
                         </button>
                       </div>
                     </div>`
                  : ''
              }

              <div class="${state.knnMobileEmbedForced ? 'block' : 'hidden sm:block'} relative bg-ivory">
                <div class="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                  <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">CONNECTING TO STREAMLIT CLOUD</span>
                  <p class="text-xs text-slatewarm mt-1 max-w-xs">
                    Free-tier instances may take ~10–30 seconds to wake from sleep mode.
                  </p>
                </div>
                <iframe
                  src="${esc(embedSrc)}"
                  title="Flooring Recommender KNN — Live Streamlit App"
                  loading="lazy"
                  class="relative z-10 w-full h-[460px] border-0 bg-paper"
                ></iframe>
              </div>
            </div>

            <div class="p-3 bg-paper border border-rule flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-[10px] text-slatewarm">If the embed is sleeping or blocked by browser settings, open it directly.</span>
              <button
                type="button"
                data-knn-view="concept"
                class="px-3 py-1 border border-rule bg-ivory font-mono text-[10.5px] text-ink hover:border-golddark"
              >
                ← Back to KNN Concept
              </button>
            </div>
          </div>
        `;
      }

      const { presets, points } = SITE_CONTENT.knnDemo;
      const preset = presets.find((pr) => pr.id === state.knnPresetId) || presets[0];
      const ceiling = Math.round(preset.budget * 1.1);
      const k = state.knnK;

      /* Fit StandardScaler dynamically across all 26 flooring materials */
      const nTotal = points.length || 1;
      const costMean = points.reduce((acc, p) => acc + p.cost, 0) / nTotal;
      const mMean = points.reduce((acc, p) => acc + p.m, 0) / nTotal;
      const costStd = Math.sqrt(points.reduce((acc, p) => acc + Math.pow(p.cost - costMean, 2), 0) / nTotal) || 1;
      const mStd = Math.sqrt(points.reduce((acc, p) => acc + Math.pow(p.m - mMean, 2), 0) / nTotal) || 1;

      const zqCost = (preset.budget - costMean) / costStd;
      const zqM = (10 - mMean) / mStd;

      const evaluated = points.map((pt) => {
        const eligible = preset.check(pt) && pt.cost <= ceiling;
        const zCost = (pt.cost - costMean) / costStd;
        const zM = (pt.m - mMean) / mStd;
        const dist = Math.sqrt(3 * Math.pow(zCost - zqCost, 2) + 1 * Math.pow(zM - zqM, 2));
        return { ...pt, eligible, dist };
      });

      const eligiblePoints = evaluated.filter((pt) => pt.eligible).sort((a, b) => a.dist - b.dist);
      const nearest = eligiblePoints.slice(0, Math.min(k, eligiblePoints.length));
      const nearestRank = Object.fromEntries(nearest.map((n, idx) => [n.id, idx + 1]));

      const mapX = (cost) => 42 + ((Math.min(1280, Math.max(250, cost)) - 250) / 1030) * 318;
      const mapY = (mVal) => 176 - ((mVal - 3) / 7.5) * 144;
      const qx = mapX(preset.budget);
      const qy = mapY(10);
      const ceilX = Math.min(362, mapX(ceiling));

      return `
        <div class="space-y-4 panel-enter">
          ${modeHeader}

          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5" role="group" aria-label="Select room and budget scenario">
              ${presets
                .map((pr) => {
                  const on = pr.id === preset.id;
                  return `
                    <button
                      type="button"
                      data-knn-preset="${esc(pr.id)}"
                      aria-pressed="${on}"
                      class="px-2.5 py-1 border font-mono text-[10.5px] transition-colors ${
                        on ? 'bg-ink text-ivory border-ink' : 'bg-paper text-ink border-rule hover:border-golddark'
                      }"
                    >
                      ${esc(pr.label)}
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="inline-flex items-center gap-1 border border-rule bg-paper p-0.5" role="group" aria-label="Select K neighbors">
              ${[1, 3, 5]
                .map(
                  (kv) => `
                  <button
                    type="button"
                    data-knn-k="${esc(kv)}"
                    aria-pressed="${kv === k}"
                    class="px-2 py-0.5 font-mono text-[10.5px] ${kv === k ? 'bg-gold text-ink font-bold' : 'text-slatewarm hover:text-ink'}"
                  >
                    K=${kv}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="bg-paper border border-rule p-3 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] text-muted border-b border-rule pb-2">
              <span>STAGE 1 FILTER: <strong class="text-ink">${esc(preset.ruleLabel)}</strong></span>
              <span class="text-golddark font-bold">WEIGHTS [3.0 COST : 1.0 M]</span>
            </div>

            <svg viewBox="0 0 380 206" class="w-full h-auto block bg-ivory/75 border border-rule" role="img" aria-label="Hybrid Hard Filter and 3:1 Weighted KNN 26-Material Flooring Chart">
              <line x1="42" y1="176" x2="364" y2="176" stroke="#151412" stroke-width="1.2" />
              <line x1="42" y1="20" x2="42" y2="176" stroke="#151412" stroke-width="1.2" />
              <text x="202" y="196" text-anchor="middle" fill="#6E685E" font-family="Space Mono" font-size="8.2">EST. INSTALLED COST MIDPOINT (Rp310k – Rp1.24M / m²) →</text>
              <text x="14" y="100" text-anchor="middle" fill="#6E685E" font-family="Space Mono" font-size="8.2" transform="rotate(-90 14 100)">MAINTENANCE SCORE (HIGHER = EASIER) →</text>

              <!-- 1.10x Budget Ceiling Line -->
              <line x1="${ceilX}" y1="22" x2="${ceilX}" y2="176" stroke="#876217" stroke-width="1.2" stroke-dasharray="4 3" />
              <text x="${Math.min(356, ceilX - 4)}" y="170" text-anchor="end" fill="#876217" font-family="Space Mono" font-size="7.5">1.10× CEILING (Rp${ceiling}k)</text>

              ${nearest
                .map(
                  (n) => `
                  <line x1="${qx}" y1="${qy}" x2="${mapX(n.cost)}" y2="${mapY(n.m)}" stroke="#B88E35" stroke-width="1.8" class="flow-active" />
                `
                )
                .join('')}

              ${evaluated
                .map((pt) => {
                  const rank = nearestRank[pt.id];
                  const px = mapX(pt.cost);
                  const py = mapY(pt.m);
                  if (!pt.eligible) {
                    return `
                      <g opacity="0.32">
                        <circle cx="${px}" cy="${py}" r="3.2" fill="#DCD5C7" stroke="#6E685E" stroke-width="0.9" />
                      </g>
                    `;
                  }
                  return `
                    <g>
                      <circle cx="${px}" cy="${py}" r="${rank ? 6.5 : 4}" fill="${rank ? '#B88E35' : '#FFFFFF'}" stroke="#151412" stroke-width="${rank ? '1.8' : '1.1'}" />
                      ${
                        rank
                          ? `<text x="${px}" y="${py + 3}" text-anchor="middle" fill="#151412" font-family="Space Mono" font-size="8" font-weight="700">${rank}</text>`
                          : ''
                      }
                    </g>
                  `;
                })
                .join('')}

              <!-- Query Vector [budget, M=10] -->
              <g>
                <rect x="${qx - 5.5}" y="${qy - 5.5}" width="11" height="11" fill="#151412" stroke="#B88E35" stroke-width="2" transform="rotate(45 ${qx} ${qy})" />
                <text x="${qx}" y="${qy - 10}" text-anchor="middle" fill="#151412" font-family="Space Mono" font-size="7.8" font-weight="700">QUERY [Rp${preset.budget}k, M=10]</text>
              </g>
            </svg>

            <div class="p-3 bg-ivory border-l-2 border-gold space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="font-mono text-[10px] text-golddark font-bold">
                  PASSED FILTER: ${eligiblePoints.length} / ${points.length} · TOP ${nearest.length} NEAREST
                </p>
                <span class="font-mono text-[9.5px] text-muted">26 MATERIALS · COST = MATERIAL + LABOR + ADHESIVE MIDPOINTS</span>
              </div>
              <div class="space-y-1.5">
                ${nearest
                  .map(
                    (n, idx) => `
                    <div class="flex flex-wrap items-center justify-between gap-1 font-mono text-[10.5px] text-ink">
                      <span><strong>#${idx + 1} ${esc(n.label)}</strong> <span class="text-muted">(${esc(n.category)} · ~Rp${n.cost}k · M=${n.m})</span></span>
                      <span class="text-golddark font-bold">d = ${n.dist.toFixed(3)}</span>
                    </div>
                  `
                  )
                  .join('')}
              </div>
              <p class="text-[11px] text-slatewarm pt-1 border-t border-rule">${esc(preset.note)}</p>
            </div>
          </div>

          <div class="p-3 bg-paper border border-rule flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[10px] text-slatewarm">Explore all 26 materials with custom sliders in the live app:</span>
            <button
              type="button"
              data-knn-view="live"
              class="px-3 py-1 bg-goldtint border border-gold font-mono text-[10.5px] font-bold text-ink hover:bg-ink hover:text-ivory transition-colors"
            >
              Load Live Streamlit App →
            </button>
          </div>
        </div>
      `;
    }

    function renderProjectInteractiveStage(p, focusSelector = null) {
      const mount = document.getElementById('projectInteractiveMount');
      if (!mount) return;
      if (p.interactiveType === 'fynn') mount.innerHTML = renderFynnInteractive();
      else if (p.interactiveType === 'exercise') mount.innerHTML = renderExerciseInteractive();
      else if (p.interactiveType === 'lifeos') mount.innerHTML = renderLifeosInteractive();
      else mount.innerHTML = renderKnnInteractive(p);

      if (focusSelector) {
        const el = mount.querySelector(focusSelector);
        if (el) el.focus();
      }
    }

    function renderProjectDeck() {
      const projects = SITE_CONTENT.projects;
      const p = projects[state.projectIndex] || projects[(state.projectIndex = 0)];
      if (!p) return;
      document.getElementById('deckCounter').textContent = `0${state.projectIndex + 1} / 0${projects.length}`;

      document.getElementById('projectIndexStrip').innerHTML = projects
        .map((item, idx) => {
          const active = idx === state.projectIndex;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active}"
              data-select-project="${esc(idx)}"
              class="group text-left p-3.5 border transition-all ${
                active
                  ? 'bg-ink text-ivory border-ink'
                  : 'bg-paper/90 text-ink border-rule hover:border-golddark hover:-translate-y-0.5'
              }"
            >
              <div class="flex items-center justify-between gap-2 font-mono text-[10px] mb-1">
                <span class="${active ? 'text-gold' : 'text-golddark'} font-bold">${esc(item.index)}</span>
                <span class="truncate ${active ? 'text-ivory/75' : 'text-muted'}">${esc(item.statusLabel)}</span>
              </div>
              <p class="font-sans font-bold text-sm truncate">${esc(item.shortTitle)}</p>
              <p class="font-mono text-[10px] truncate mt-1 ${active ? 'text-ivory/65' : 'text-slatewarm'}">${esc(item.stack.slice(0, 3).join(' · '))}</p>
            </button>
          `;
        })
        .join('');

      document.getElementById('projectDeckStage').innerHTML = `
        <article class="sheet border-t-2 border-t-gold panel-enter overflow-hidden">
          <div class="px-5 sm:px-8 py-3.5 bg-ivory/85 border-b border-rule flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
              <span class="font-bold text-golddark">PROJECT ${esc(p.index)}</span>
              <span class="text-rulestrong">/</span>
              <span class="text-slatewarm">${esc(p.category)}</span>
            </div>
            ${statusChip(p.statusKey, p.statusLabel)}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-6 p-6 sm:p-8 space-y-5 lg:border-r border-rule">
              <div class="space-y-2">
                <h3 class="font-sans font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.12] text-ink">
                  ${esc(p.title)}
                </h3>
                <p class="text-sm sm:text-[15px] text-slatewarm leading-relaxed">${esc(p.summary)}</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-rule">
                <div class="space-y-1">
                  <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">PROBLEM</span>
                  <p class="text-xs sm:text-[13px] text-slatewarm leading-relaxed">${esc(p.problem)}</p>
                </div>
                <div class="space-y-1">
                  <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">OBJECTIVE &amp; SOLUTION</span>
                  <p class="text-xs sm:text-[13px] text-slatewarm leading-relaxed">${esc(p.objective)}</p>
                </div>
              </div>

              <div class="space-y-2 pt-2 border-t border-rule">
                <span class="font-mono text-[10px] uppercase tracking-wider text-muted block">KEY IMPLEMENTATIONS</span>
                <ul class="space-y-1.5 text-xs sm:text-[13px] text-slatewarm list-disc pl-4 marker:text-gold">
                  ${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}
                </ul>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                ${p.stack
                  .map((t) => `<span class="px-2 py-0.5 bg-linen border border-rule font-mono text-[10px] text-ink">${esc(t)}</span>`)
                  .join('')}
              </div>

              <div class="pt-3 border-t border-rule flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  data-open-drawer="${esc(p.id)}"
                  class="chamfer px-5 py-2.5 bg-ink text-ivory font-mono text-xs hover:bg-golddark transition-colors"
                >
                  Full 12-Point Case Study →
                </button>
                <button
                  type="button"
                  data-jump-dep="${esc(p.id)}"
                  class="px-3.5 py-2 border border-rule bg-paper font-mono text-xs text-ink hover:border-golddark hover:text-golddark transition-colors"
                >
                  Inspect Stack Map
                </button>
                ${p.liveUrl ? smartLink('Live Demo', p.liveUrl) : ''}
                ${smartLink('GitHub Repo', p.githubUrl, 'Placeholder')}
              </div>
            </div>

            <div id="projectInteractiveMount" class="lg:col-span-6 p-6 sm:p-8 bg-ivory/65 flex flex-col justify-between"></div>
          </div>
        </article>
      `;

      renderProjectInteractiveStage(p);
    }

    /* Section 04: Interactive Technology Dependency Map */
    function renderDependencyMap(restoreFocusId = null) {
      const mapKeys = Object.keys(SITE_CONTENT.dependencyMaps);
      const currentMap = SITE_CONTENT.dependencyMaps[state.depProjectId] || SITE_CONTENT.dependencyMaps['fynn-ai'];
      if (!currentMap?.nodes?.length) return;
      if (!currentMap.nodes.some((n) => n.id === state.depNodeId)) {
        state.depNodeId = currentMap.nodes[0].id;
      }
      const activeNode = currentMap.nodes.find((n) => n.id === state.depNodeId) || currentMap.nodes[0];
      const edges = currentMap.edges || [];

      const siblingIds = new Set();
      edges.forEach(([a, b]) => {
        if (a === activeNode.id) siblingIds.add(b);
        if (b === activeNode.id) siblingIds.add(a);
      });
      const siblingNodes = currentMap.nodes.filter((n) => siblingIds.has(n.id));

      document.getElementById('depProjectTabs').innerHTML = mapKeys
        .map((key) => {
          const m = SITE_CONTENT.dependencyMaps[key];
          const on = key === state.depProjectId;
          return `
            <button
              type="button"
              data-dep-proj="${esc(key)}"
              aria-pressed="${on}"
              class="px-3 py-1.5 border font-mono text-[11px] transition-colors ${
                on ? 'bg-ink text-ivory border-ink' : 'bg-paper/90 text-slatewarm border-rule hover:border-golddark hover:text-ink'
              }"
            >
              ${esc(m.projectName)}
            </button>
          `;
        })
        .join('');

      document.querySelectorAll('[data-dep-view]').forEach((btn) => {
        const on = btn.getAttribute('data-dep-view') === state.depView;
        btn.setAttribute('aria-pressed', String(on));
        btn.className = `px-2.5 py-1 font-mono text-[11px] transition-colors ${on ? 'bg-ink text-ivory' : 'text-slatewarm hover:text-ink'}`;
      });
      document.getElementById('depMapWrap').classList.toggle('hidden', state.depView !== 'map');
      document.getElementById('depListWrap').classList.toggle('hidden', state.depView !== 'list');

      const cx = 270;
      const cy = 185;
      const rx = 188;
      const ry = 132;
      const count = currentMap.nodes.length;

      const positioned = currentMap.nodes.map((node, i) => {
        const angle = -Math.PI / 2 + (i * (Math.PI * 2)) / count;
        return {
          ...node,
          x: cx + Math.cos(angle) * rx,
          y: cy + Math.sin(angle) * ry,
        };
      });
      const posById = Object.fromEntries(positioned.map((n) => [n.id, n]));

      document.getElementById('depMapWrap').innerHTML = `
        <div class="space-y-3">
          <div class="flex items-center justify-between font-mono text-[10px] text-muted">
            <span>CENTRAL HUB: <strong class="text-ink">${esc(currentMap.projectName.toUpperCase())}</strong></span>
            <span>GOLD LINES = ACTIVE DEPENDENCIES</span>
          </div>
          <svg viewBox="0 0 540 370" class="w-full h-auto block bg-ivory/70 border border-rule" role="group" aria-label="Technology dependency map for ${esc(currentMap.projectName)}">
            <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#DCD5C7" stroke-width="1" stroke-dasharray="3 4" />

            ${edges
              .map(([fromId, toId]) => {
                const a = posById[fromId];
                const b = posById[toId];
                if (!a || !b) return '';
                const hot = fromId === activeNode.id || toId === activeNode.id;
                return `
                  <line
                    x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
                    stroke="${hot ? '#B88E35' : '#DCD5C7'}"
                    stroke-width="${hot ? '2.1' : '0.9'}"
                    class="${hot ? 'flow-active' : ''}"
                  />
                `;
              })
              .join('')}

            ${positioned
              .map((n) => {
                const hot = n.id === activeNode.id;
                return `
                  <line
                    x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}"
                    stroke="${hot ? '#876217' : '#BFB6A4'}"
                    stroke-width="${hot ? '2' : '0.8'}"
                    stroke-dasharray="${hot ? 'none' : '2 3'}"
                  />
                `;
              })
              .join('')}

            <g>
              <circle cx="${cx}" cy="${cy}" r="42" fill="#151412" stroke="#B88E35" stroke-width="2" />
              <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="#F9F7F2" font-family="Space Grotesk" font-size="11" font-weight="700">${esc(currentMap.projectName)}</text>
              <text x="${cx}" y="${cy + 12}" text-anchor="middle" fill="#B88E35" font-family="Space Mono" font-size="8">${esc(currentMap.centerSub)}</text>
            </g>

            ${positioned
              .map((n) => {
                const hot = n.id === activeNode.id;
                const linked = siblingIds.has(n.id);
                const w = Math.max(106, n.name.length * 6.8 + 20);
                return `
                  <g
                    data-dep-node="${esc(n.id)}"
                    tabindex="0"
                    role="button"
                    aria-pressed="${hot}"
                    aria-label="Inspect ${esc(n.name)}"
                    class="cursor-pointer"
                  >
                    <rect
                      x="${n.x - w / 2}" y="${n.y - 16}" width="${w}" height="32"
                      fill="${hot ? '#151412' : linked ? '#F5EDD8' : '#FFFFFF'}"
                      stroke="${hot || linked ? '#B88E35' : '#151412'}"
                      stroke-width="${hot ? '2.2' : linked ? '1.6' : '1.1'}"
                    />
                    <text
                      x="${n.x}" y="${n.y + 3.5}"
                      text-anchor="middle"
                      fill="${hot ? '#F9F7F2' : '#151412'}"
                      font-family="Space Mono"
                      font-size="9.5"
                      font-weight="700"
                    >${esc(n.name)}</text>
                  </g>
                `;
              })
              .join('')}
          </svg>
        </div>
      `;

      document.getElementById('depListWrap').innerHTML = `
        <div class="space-y-2">
          <p class="font-mono text-[10px] uppercase tracking-wider text-muted mb-2">
            COMPACT TECHNOLOGY LIST — ${esc(currentMap.projectName)}
          </p>
          <div class="divide-y divide-rule border border-rule bg-paper">
            ${currentMap.nodes
              .map((n) => {
                const hot = n.id === activeNode.id;
                return `
                  <button
                    type="button"
                    data-dep-node="${esc(n.id)}"
                    class="w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                      hot ? 'bg-goldtint/70 text-ink' : 'hover:bg-ivory text-slatewarm'
                    }"
                  >
                    <span class="font-mono text-xs font-bold text-ink">${esc(n.name)}</span>
                    <span class="font-mono text-[10px] text-golddark">${esc(n.group)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;

      document.getElementById('depInspector').innerHTML = `
        <div class="panel-enter space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-rule pb-3">
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-golddark font-bold">${esc(activeNode.group)}</span>
            <span class="px-2 py-0.5 bg-linen border border-rule font-mono text-[10px] text-ink">${esc((activeNode.usedInProjects || [activeNode.project]).join(' · '))}</span>
          </div>

          <h3 class="font-sans font-bold text-2xl text-ink">${esc(activeNode.name)}</h3>

          <div class="space-y-3.5 text-sm">
            <div>
              <p class="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">ROLE &amp; SYSTEM CONTRIBUTION</p>
              <p class="text-slatewarm leading-relaxed">${esc(activeNode.purpose)}</p>
              ${activeNode.contribution ? `<p class="text-xs text-ink mt-1.5 font-medium">${esc(activeNode.contribution)}</p>` : ''}
            </div>

            ${
              siblingNodes.length
                ? `<div>
                     <p class="font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">CONNECTED TECHNOLOGIES</p>
                     <div class="flex flex-wrap gap-1.5">
                       ${siblingNodes
                         .map(
                           (sn) => `
                           <button type="button" data-dep-node="${esc(sn.id)}" class="px-2 py-0.5 bg-goldtint border border-gold/50 font-mono text-[10px] text-ink hover:bg-ink hover:text-ivory transition-colors">
                             ↔ ${esc(sn.name)}
                           </button>
                         `
                         )
                         .join('')}
                     </div>
                   </div>`
                : ''
            }

            <div class="p-3.5 bg-ivory border border-rule">
              <p class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold mb-1">WHY IT WAS SELECTED</p>
              <p class="text-xs sm:text-sm text-ink leading-relaxed">${esc(activeNode.whyChosen)}</p>
            </div>
          </div>
        </div>

        <div class="pt-4 mt-4 border-t border-rule flex flex-wrap gap-1.5">
          ${currentMap.nodes
            .map((n) => {
              const hot = n.id === activeNode.id;
              return `
                <button
                  type="button"
                  data-dep-node="${esc(n.id)}"
                  class="px-2 py-1 border font-mono text-[10px] transition-colors ${
                    hot ? 'bg-ink text-ivory border-ink' : 'bg-ivory text-slatewarm border-rule hover:border-golddark'
                  }"
                >
                  ${esc(n.name)}
                </button>
              `;
            })
            .join('')}
        </div>
      `;

      if (restoreFocusId && state.depView === 'map') {
        const target = [...document.querySelectorAll('#depMapWrap g[data-dep-node]')].find((el) => el.dataset.depNode === restoreFocusId);
        if (target) target.focus();
      }
    }

    /* Section 05: Research & Publication */
    function renderResearch() {
      const pub = SITE_CONTENT.publication;
      document.getElementById('researchContainer').innerHTML = `
        <article class="sheet p-6 sm:p-8 border-t-2 border-t-gold space-y-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-3 space-y-3 border-b lg:border-b-0 lg:border-r border-rule pb-5 lg:pb-0 lg:pr-6 font-mono text-xs">
              <div>
                <span class="text-[10px] uppercase text-muted block">YEAR</span>
                <span class="font-bold text-ink">${esc(pub.year)}</span>
              </div>
              <div>
                <span class="text-[10px] uppercase text-muted block">PUBLICATION</span>
                <span class="text-golddark font-bold">${esc(pub.venue)}</span>
              </div>
              <div>
                <span class="text-[10px] uppercase text-muted block">OFFICIAL AUTHORSHIP</span>
                <span class="text-ink font-bold">${esc(pub.officialAuthorship)}</span>
              </div>
              <div>
                <span class="text-[10px] uppercase text-muted block">TEAM ROLE</span>
                <span class="text-ink">${esc(pub.teamRole)}</span>
              </div>
            </div>

            <div class="lg:col-span-9 space-y-5">
              <h3 class="font-serif text-2xl sm:text-3xl leading-[1.2] text-ink">
                “${esc(pub.title)}”
              </h3>

              <div class="space-y-2">
                <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold block">MY RESEARCH CONTRIBUTIONS</span>
                <ul class="space-y-1.5 text-sm text-slatewarm list-disc pl-5 marker:text-gold">
                  ${pub.contributions.map((c) => `<li>${esc(c)}</li>`).join('')}
                </ul>
              </div>

              <div class="border border-rule bg-ivory/80">
                <button
                  type="button"
                  data-toggle-abstract="true"
                  aria-expanded="${state.abstractOpen}"
                  class="w-full px-4 py-3 flex items-center justify-between gap-2 font-mono text-xs text-ink hover:text-golddark transition-colors"
                >
                  <span class="font-bold">PUBLICATION ABSTRACT</span>
                  <span class="text-golddark">${state.abstractOpen ? 'Hide −' : 'Expand +'}</span>
                </button>
                ${
                  state.abstractOpen
                    ? `<div class="px-4 pb-4 pt-2 border-t border-rule text-xs sm:text-sm text-slatewarm leading-relaxed panel-enter">
                         ${esc(pub.abstract)}
                       </div>`
                    : ''
                }
              </div>

              <div class="flex flex-wrap items-center gap-4 pt-1">
                ${smartLink(`DOI: ${pub.doiDisplay}`, pub.doiUrl, 'Pending DOI')}
              </div>
            </div>
          </div>
        </article>
      `;
    }

    /* Section 06: Campus Leadership & Education */
    function renderCampusAndEducation() {
      const { leadership, education } = SITE_CONTENT;

      document.getElementById('leadershipCard').innerHTML = `
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
            <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">CAMPUS LEADERSHIP</span>
            <span class="px-2.5 py-0.5 bg-linen border border-dashed border-rulestrong font-mono text-[10px] text-ink">${esc(leadership.statusBadge)}</span>
          </div>

          <div>
            <h3 class="font-sans font-bold text-2xl text-ink">${esc(leadership.position)}</h3>
            <p class="font-mono text-xs text-golddark mt-1">${esc(leadership.organization)} · ${esc(leadership.generation)}</p>
          </div>

          <p class="text-sm text-slatewarm leading-relaxed">${esc(leadership.note)}</p>

          <div class="space-y-2">
            <span class="font-mono text-[10px] uppercase tracking-wider text-muted block">PLANNED PROGRAM AREAS</span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${leadership.programs
                .map(
                  (pr, i) => `
                  <div class="p-3 bg-ivory/80 border border-rule">
                    <span class="font-mono text-[10px] text-golddark font-bold">0${i + 1} · ${esc(pr.name)}</span>
                    <p class="text-xs text-slatewarm mt-0.5">${esc(pr.note)}</p>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;

      document.getElementById('educationCard').innerHTML = `
        <div class="space-y-5">
          <div class="flex items-center justify-between border-b border-rule pb-3 font-mono text-[10px] uppercase tracking-wider">
            <span class="text-golddark font-bold">EDUCATION</span>
            <span class="text-muted">${esc(education.location)}</span>
          </div>

          <div>
            <h3 class="font-sans font-bold text-2xl text-ink leading-tight">${esc(education.institution)}</h3>
            <p class="text-sm text-slatewarm mt-1.5">${esc(education.program)}</p>
          </div>

          <div class="p-5 bg-ivory border border-rule space-y-2">
            <div class="flex items-baseline justify-between gap-2">
              <span class="font-mono text-[10px] uppercase tracking-wider text-muted">${esc(education.gpaLabel)}</span>
              <span class="font-mono text-[10px] text-golddark font-bold">SCALE / ${esc(education.gpaScale)}</span>
            </div>
            <p class="font-sans font-bold text-3xl text-ink tracking-tight">${esc(education.gpaValue)} <span class="font-mono text-sm font-normal text-muted">/ ${esc(education.gpaScale)}</span></p>
            <p class="text-[11px] text-slatewarm leading-relaxed">${esc(education.gpaNote)}</p>
          </div>
        </div>

        <div class="pt-4 mt-5 border-t border-rule font-mono text-[10px] text-muted flex items-center justify-between">
          <span>STATUS: UNDERGRADUATE</span>
          <span class="text-golddark">ARTIFICIAL INTELLIGENCE</span>
        </div>
      `;
    }

    /* Section 07: Currently Exploring (Orbital + Neural Branch) */
    function renderExploreReadout(restoreTreeFocusId = null) {
      const item = SITE_CONTENT.exploring.find((x) => x.id === state.activeExploreId) || SITE_CONTENT.exploring[0];
      if (!item) return;
      document.getElementById('exploreIndex').textContent = `NODE ${item.code} / 04`;
      document.getElementById('exploreTitle').textContent = item.label;
      document.getElementById('exploreDesc').textContent = item.desc;

      const related = (item.relatedIds || [])
        .map((rid) => SITE_CONTENT.exploring.find((x) => x.id === rid))
        .filter(Boolean);
      document.getElementById('exploreRelatedConcepts').innerHTML = `
        <span class="font-mono text-[10px] text-muted mr-1">CONNECTS TO:</span>
        ${related
          .map(
            (rel) => `
            <button
              type="button"
              data-explore-pick="${esc(rel.id)}"
              class="px-2 py-0.5 bg-goldtint/80 border border-gold/40 font-mono text-[10px] text-ink hover:bg-ink hover:text-ivory transition-colors"
            >
              ↔ ${esc(rel.label)}
            </button>
          `
          )
          .join('')}
      `;

      document.getElementById('exploreQuestionsWrap').innerHTML = `
        <button
          type="button"
          data-toggle-explore-q="true"
          aria-expanded="${state.exploreQuestionsOpen}"
          class="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-ink hover:text-golddark transition-colors"
        >
          <span class="font-bold">CURRENT QUESTIONS</span>
          <span class="text-golddark">${state.exploreQuestionsOpen ? 'Hide −' : 'Expand +'}</span>
        </button>
        ${
          state.exploreQuestionsOpen
            ? `<ul class="px-4 pb-3.5 pt-1.5 border-t border-rule space-y-1.5 text-xs text-slatewarm list-disc pl-6 marker:text-gold panel-enter">
                 ${(item.questions || []).map((q) => `<li>${esc(q)}</li>`).join('')}
               </ul>`
            : ''
        }
      `;

      document.getElementById('exploreLinkedProjects').innerHTML = item.linkedProjects
        .map((pid) => {
          const projIdx = SITE_CONTENT.projects.findIndex((p) => p.id === pid);
          const proj = SITE_CONTENT.projects[projIdx];
          if (!proj) return '';
          return `
            <button
              type="button"
              data-jump-project="${esc(projIdx)}"
              class="px-3 py-1.5 border border-rule bg-ivory font-mono text-[11px] text-ink hover:border-golddark hover:text-golddark transition-colors"
            >
              ${esc(proj.index)} · ${esc(proj.shortTitle)} →
            </button>
          `;
        })
        .join('');

      document.getElementById('exploreNodeStrip').innerHTML = SITE_CONTENT.exploring
        .map((node) => {
          const on = node.id === item.id;
          return `
            <button
              type="button"
              data-explore-pick="${esc(node.id)}"
              aria-pressed="${on}"
              class="px-2.5 py-2 border font-mono text-[11px] text-center transition-colors ${
                on ? 'bg-ink text-ivory border-ink' : 'bg-paper text-ink border-rule hover:border-golddark'
              }"
            >
              ${esc(node.short)}
            </button>
          `;
        })
        .join('');

      if (state.exploreMode === 'tree') renderNeuralTreeSvg(restoreTreeFocusId);
    }

    function renderNeuralTreeSvg(restoreFocusId = null) {
      const activeId = state.activeExploreId;
      const activeObj = SITE_CONTENT.exploring.find((x) => x.id === activeId);
      const relatedSet = new Set((activeObj && activeObj.relatedIds) || []);
      const hubs = [
        { id: 'hub-intel', label: 'AI & Models', x: 195, y: 92, children: ['ai-agents', 'llm-eng'] },
        { id: 'hub-eng', label: 'Systems & ML', x: 195, y: 212, children: ['sys-arch', 'ml'] },
      ];
      const leaves = {
        'ai-agents': { x: 372, y: 54 },
        'llm-eng': { x: 372, y: 126 },
        'sys-arch': { x: 372, y: 186 },
        'ml': { x: 372, y: 256 },
      };
      const activeHub = hubs.find((h) => h.children.includes(activeId));

      document.getElementById('neuralTreeSvgMount').innerHTML = `
        <svg viewBox="0 0 540 310" class="w-full h-auto block" role="group" aria-label="Neural branch visualization of four exploration domains">
          ${hubs
            .map((h) => {
              const hot = activeHub && activeHub.id === h.id;
              return `
                <path d="M 102 152 C 142 152, 142 ${h.y}, ${h.x - 44} ${h.y}" fill="none" stroke="${hot ? '#B88E35' : '#BFB6A4'}" stroke-width="${hot ? '2.2' : '1.2'}" class="${hot ? 'flow-active' : ''}" />
              `;
            })
            .join('')}

          ${hubs
            .map((h) =>
              h.children
                .map((cid) => {
                  const pos = leaves[cid];
                  const hot = cid === activeId;
                  return `
                    <path d="M ${h.x + 48} ${h.y} C 288 ${h.y}, 300 ${pos.y}, ${pos.x - 8} ${pos.y}" fill="none" stroke="${hot ? '#B88E35' : '#CFC7B8'}" stroke-width="${hot ? '2.4' : '1.2'}" class="${hot ? 'flow-active' : ''}" />
                  `;
                })
                .join('')
            )
            .join('')}

          ${(activeObj && activeObj.relatedIds ? activeObj.relatedIds : [])
            .map((rid) => {
              const p1 = leaves[activeId];
              const p2 = leaves[rid];
              if (!p1 || !p2) return '';
              return `<path d="M ${p1.x + 156} ${p1.y} C 542 ${p1.y}, 542 ${p2.y}, ${p2.x + 156} ${p2.y}" fill="none" stroke="#B88E35" stroke-width="1.4" stroke-dasharray="3 3" />`;
            })
            .join('')}

          <g>
            <rect x="12" y="130" width="90" height="44" fill="#151412" />
            <text x="57" y="150" text-anchor="middle" fill="#F9F7F2" font-family="Space Mono" font-size="10" font-weight="700">CORE LAB</text>
            <text x="57" y="164" text-anchor="middle" fill="#B88E35" font-family="Space Mono" font-size="8">4 DOMAINS</text>
          </g>

          ${hubs
            .map((h) => {
              const hot = activeHub && activeHub.id === h.id;
              return `
                <g>
                  <rect x="${h.x - 44}" y="${h.y - 18}" width="92" height="36" fill="${hot ? '#F5EDD8' : '#FFFFFF'}" stroke="${hot ? '#B88E35' : '#151412'}" stroke-width="${hot ? '1.8' : '1.1'}" />
                  <text x="${h.x + 2}" y="${h.y + 4}" text-anchor="middle" fill="#151412" font-family="Space Mono" font-size="9.5" font-weight="700">${h.label}</text>
                </g>
              `;
            })
            .join('')}

          ${SITE_CONTENT.exploring
            .map((t) => {
              const pos = leaves[t.id];
              const hot = t.id === activeId;
              const rel = relatedSet.has(t.id);
              return `
                <g data-explore-pick="${esc(t.id)}" tabindex="0" role="button" aria-label="Inspect ${esc(t.label)}" class="cursor-pointer">
                  <rect x="${pos.x - 6}" y="${pos.y - 19}" width="162" height="38" fill="${hot ? '#151412' : rel ? '#F5EDD8' : '#FFFFFF'}" stroke="${hot || rel ? '#B88E35' : '#DCD5C7'}" stroke-width="${hot ? '2' : rel ? '1.5' : '1.2'}" />
                  <circle cx="${pos.x + 8}" cy="${pos.y}" r="3.5" fill="${hot || rel ? '#B88E35' : '#BFB6A4'}" />
                  <text x="${pos.x + 20}" y="${pos.y + 3.5}" fill="${hot ? '#F9F7F2' : '#151412'}" font-family="Space Mono" font-size="10" font-weight="700">${esc(t.label)}</text>
                </g>
              `;
            })
            .join('')}
        </svg>
      `;

      if (restoreFocusId) {
        const el = [...document.querySelectorAll('#neuralTreeSvgMount g[data-explore-pick]')].find((n) => n.dataset.explorePick === restoreFocusId);
        if (el) el.focus();
      }
    }

    /* Section 08: Contact Terminal & Direct Card */
    function runTerminalCommand(cmd) {
      const { identity, contact } = SITE_CONTENT;
      if (cmd === 'clear') {
        state.terminalHistory = [];
        renderTerminal();
        return;
      }

      const outputs = {
        whoami: [
          `Name      : ${identity.name}`,
          `Education : Artificial Intelligence Undergraduate, UMN (Indonesia)`,
          `Focus     : ${identity.interests.join(', ')}`,
        ],
        email: [
          `Primary Email : ${contact.email}`,
          `Action        : Use "Copy Email" or "Send Email" on the right panel.`,
        ],
        links: [
          `GitHub    : ${contact.github}`,
          `Instagram : ${contact.instagram}`,
          `LinkedIn  : ${contact.linkedin || '[Placeholder — URL pending]'}`,
        ],
        status: [
          `Availability : ${contact.collabNote}`,
          `Location     : Tangerang, Indonesia (WIB / UTC+7)`,
        ],
      };

      const cmdLabel = {
        whoami: '$ whoami',
        email: '$ contact --email',
        links: '$ links --profiles',
        status: '$ status --collab',
      }[cmd] || `$ ${cmd}`;

      state.terminalHistory.push({ cmd: cmdLabel, lines: outputs[cmd] || ['Unknown command.'] });
      if (state.terminalHistory.length > 6) state.terminalHistory.shift();
      renderTerminal();
    }

    function renderTerminal() {
      const out = document.getElementById('terminalOutput');
      if (!out) return;
      if (!state.terminalHistory.length) {
        out.innerHTML = `<p class="text-ivory/60">// Terminal cleared. Click any command below to inspect contact info.</p>`;
        return;
      }
      out.innerHTML = state.terminalHistory
        .map(
          (entry) => `
          <div class="space-y-1 panel-enter">
            <p class="text-gold font-bold">${esc(entry.cmd)}</p>
            ${entry.lines.map((line) => `<p class="text-ivory/90 pl-3">${esc(line)}</p>`).join('')}
          </div>
        `
        )
        .join('');
      out.scrollTop = out.scrollHeight;
    }

    function renderContactDirect() {
      const { contact } = SITE_CONTENT;
      document.getElementById('contactDirectCard').innerHTML = `
        <div class="space-y-5">
          <div class="border-b border-rule pb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
            <span class="text-golddark font-bold">DIRECT CHANNELS</span>
            <span class="text-muted">ONE-CLICK ACCESS</span>
          </div>

          <div class="p-4 bg-ivory border border-rule space-y-2.5">
            <span class="font-mono text-[10px] uppercase text-muted block">EMAIL ADDRESS</span>
            <p class="font-mono text-xs sm:text-sm font-bold text-ink break-all">${esc(contact.email)}</p>
            <div class="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                data-copy-email="true"
                class="chamfer px-4 py-2 bg-ink text-ivory font-mono text-[11px] hover:bg-golddark transition-colors"
              >
                Copy Email
              </button>
              <a
                href="mailto:${esc(contact.email)}"
                class="px-4 py-2 border border-rule bg-paper font-mono text-[11px] text-ink hover:border-golddark hover:text-golddark transition-colors"
              >
                Send Email ↗
              </a>
            </div>
          </div>

          <div class="space-y-2">
            <span class="font-mono text-[10px] uppercase text-muted block">PROFILES</span>
            <div class="grid grid-cols-1 gap-2">
              <a href="${esc(safeUrl(contact.github))}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 border border-rule bg-paper flex items-center justify-between font-mono text-xs text-ink hover:border-golddark transition-colors">
                <span>GitHub (@SV-Ferdinand)</span>
                <span class="text-golddark">↗</span>
              </a>
              <a href="${esc(safeUrl(contact.instagram))}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 border border-rule bg-paper flex items-center justify-between font-mono text-xs text-ink hover:border-golddark transition-colors">
                <span>Instagram (@sv.ferdinand)</span>
                <span class="text-golddark">↗</span>
              </a>
              ${
                contact.linkedin
                  ? `<a href="${esc(safeUrl(contact.linkedin))}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 border border-rule bg-paper flex items-center justify-between font-mono text-xs text-ink hover:border-golddark transition-colors"><span>LinkedIn</span><span class="text-golddark">↗</span></a>`
                  : ''
              }
            </div>
          </div>
        </div>

        <p class="text-xs text-slatewarm border-t border-rule pt-4 leading-relaxed">${esc(contact.collabNote)}</p>
      `;
    }

