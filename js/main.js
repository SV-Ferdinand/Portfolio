    /* =========================================================================
       7. GLOBAL EVENTS, OBSERVERS & BOOTSTRAP
       ========================================================================= */
    function setupObservers() {
      // Scroll reveal
      const reveals = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window && !prefersReduced) {
        const revObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                revObs.unobserve(e.target);
              }
            });
          },
          { threshold: 0 }
        );
        reveals.forEach((el) => revObs.observe(el));
        document.documentElement.classList.add('js-reveal');
      }

      // Active navigation highlight + orbit visibility pause
      if ('IntersectionObserver' in window) {
        const sections = document.querySelectorAll('main section[id]');
        const navLinks = document.querySelectorAll('header nav .nav-link');
        const navObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
              }
            });
          },
          { rootMargin: '-30% 0px -55% 0px' }
        );
        sections.forEach((s) => navObs.observe(s));

        const exploreSec = document.getElementById('exploring');
        const orbitObs = new IntersectionObserver(
          (entries) => {
            orbitVisible = entries[0].isIntersecting;
            syncOrbitLoop();
          },
          { threshold: 0.05 }
        );
        if (exploreSec) orbitObs.observe(exploreSec);
      } else {
        orbitVisible = true;
      }
    }

    function bindEvents() {
      // Reading progress hairline
      window.addEventListener(
        'scroll',
        () => {
          const doc = document.documentElement;
          const scrollable = doc.scrollHeight - window.innerHeight;
          const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
          const bar = document.getElementById('readingProgressBar');
          if (bar) bar.style.width = `${pct}%`;
        },
        { passive: true }
      );

      // Debounced resize
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          resizeMeshCanvas();
          if (state.exploreMode === 'orbit') resizeOrbitCanvas();
        }, 140);
      });

      // Pause loops on hidden tab
      document.addEventListener('visibilitychange', () => {
        syncMeshLoop();
        syncOrbitLoop();
      });

      // Desktop-only pointer reactions for Neural Field + subtle spatial Hero telemetry
      if (!isCoarsePointer) {
        const heroTel = document.getElementById('heroFieldTelemetry');
        window.addEventListener(
          'mousemove',
          (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            if (heroTel && window.scrollY < window.innerHeight) {
              heroTel.textContent = `FIELD [${String(e.clientX).padStart(4, '0')}, ${String(e.clientY).padStart(4, '0')}] · ${meshNodes.length} NODES`;
            }
            if (!meshEnabled) drawMeshFrame(window.innerWidth, window.innerHeight, false);
          },
          { passive: true }
        );
        window.addEventListener('mouseleave', () => {
          pointer.x = null;
          pointer.y = null;
          if (heroTel) heroTel.textContent = 'FIELD ACTIVE · MOVE OR CLICK';
        });
      }

      // Subtle neural pulse on background click
      document.addEventListener('click', (e) => {
        if (meshEnabled && !e.target.closest('button, a, input, aside, [role="button"]')) {
          meshPulses.push({ x: e.clientX, y: e.clientY, r: 8, a: 0.32 });
        }
      });

      // Orbit canvas pointer & click
      orbitCanvas?.addEventListener('mousemove', (e) => {
        if (isCoarsePointer) return;
        const hit = hitTestOrbit(e.clientX, e.clientY);
        orbitHoverId = hit;
        orbitCanvas.style.cursor = hit ? 'pointer' : 'default';
      });
      orbitCanvas?.addEventListener('mouseleave', () => {
        orbitHoverId = null;
      });
      orbitCanvas?.addEventListener('click', (e) => {
        const hit = hitTestOrbit(e.clientX, e.clientY);
        if (hit) {
          state.activeExploreId = hit;
          renderExploreReadout();
          const rect = orbitCanvas.parentElement.getBoundingClientRect();
          drawOrbitFrame(rect.width, rect.height, false);
        }
      });

      // Top bar toggles
      document.getElementById('toggleMeshBtn').addEventListener('click', () => {
        meshEnabled = !meshEnabled;
        syncMeshLoop();
      });

      document.getElementById('openPaletteBtn').addEventListener('click', openPalette);

      const mobileBtn = document.getElementById('mobileMenuBtn');
      const mobileDrawer = document.getElementById('mobileNavDrawer');
      mobileBtn.addEventListener('click', () => {
        const open = !mobileDrawer.classList.contains('hidden');
        mobileDrawer.classList.toggle('hidden', open);
        mobileBtn.setAttribute('aria-expanded', String(!open));
        mobileBtn.textContent = open ? 'Menu' : 'Close';
      });
      mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.add('hidden');
          mobileBtn.setAttribute('aria-expanded', 'false');
          mobileBtn.textContent = 'Menu';
        });
      });

      const closeMenu = () => {
        mobileDrawer.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.textContent = 'Menu';
      };
      // Close the menu once the viewport is wide enough to hide its button
      window.addEventListener('resize', () => {
        if (!mobileBtn.offsetParent) closeMenu();
      });

      // Project Prev / Next
      document.getElementById('prevProjectBtn').addEventListener('click', () => {
        const len = SITE_CONTENT.projects.length;
        state.projectIndex = (state.projectIndex - 1 + len) % len;
        renderProjectDeck();
      });
      document.getElementById('nextProjectBtn').addEventListener('click', () => {
        const len = SITE_CONTENT.projects.length;
        state.projectIndex = (state.projectIndex + 1) % len;
        renderProjectDeck();
      });

      // Pause orbit button
      document.getElementById('pauseOrbitBtn').addEventListener('click', (e) => {
        state.orbitPaused = !state.orbitPaused;
        e.currentTarget.setAttribute('aria-pressed', String(state.orbitPaused));
        e.currentTarget.textContent = state.orbitPaused ? 'Resume Orbit' : 'Pause Orbit';
        syncOrbitLoop();
      });

      // Command palette live search
      document.getElementById('paletteInput').addEventListener('input', () => {
        state.cmdIndex = 0;
        renderPaletteList();
      });

      // Delegated Click Handler
      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-trigger-palette]')) {
          openPalette();
          return;
        }

        const milestoneBtn = e.target.closest('[data-milestone]');
        if (milestoneBtn) {
          state.activeMilestoneId = milestoneBtn.getAttribute('data-milestone');
          renderAboutTimeline();
          return;
        }

        const selectProj = e.target.closest('[data-select-project]');
        if (selectProj) {
          state.projectIndex = parseInt(selectProj.getAttribute('data-select-project'), 10) || 0;
          renderProjectDeck();
          return;
        }

        const jumpProj = e.target.closest('[data-jump-project]');
        if (jumpProj) {
          state.projectIndex = parseInt(jumpProj.getAttribute('data-jump-project'), 10);
          renderProjectDeck();
          goTo('#projects');
          return;
        }

        const openDrawerBtn = e.target.closest('[data-open-drawer]');
        if (openDrawerBtn) {
          openCaseStudyDrawer(openDrawerBtn.getAttribute('data-open-drawer'));
          return;
        }

        if (e.target.closest('[data-close-drawer]')) {
          closeCaseStudyDrawer();
          return;
        }

        if (e.target.closest('[data-close-palette]')) {
          closePalette();
          return;
        }

        const palItem = e.target.closest('[data-palette-idx]');
        if (palItem) {
          const items = getFilteredPaletteItems();
          const chosen = items[parseInt(palItem.getAttribute('data-palette-idx'), 10)];
          closePalette();
          if (chosen) chosen.action();
          return;
        }

        const fynnCmd = e.target.closest('[data-fynn-cmd]');
        if (fynnCmd) {
          state.fynnScenarioId = fynnCmd.getAttribute('data-fynn-cmd');
          const simObj = SITE_CONTENT.fynnSimulator.find((s) => s.id === state.fynnScenarioId);
          if (simObj && simObj.focusNode) state.fynnActiveNodeId = simObj.focusNode;
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const fynnNode = e.target.closest('[data-fynn-node]');
        if (fynnNode) {
          const nid = fynnNode.getAttribute('data-fynn-node');
          state.fynnActiveNodeId = nid;
          const fromKey = e.detail === 0;
          renderProjectInteractiveStage(
            SITE_CONTENT.projects[state.projectIndex],
            fromKey ? `g[data-fynn-node="${CSS.escape(nid)}"]` : null
          );
          return;
        }

        const exStage = e.target.closest('[data-ex-stage]');
        if (exStage) {
          state.exerciseStageId = exStage.getAttribute('data-ex-stage');
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const exPosture = e.target.closest('[data-ex-posture]');
        if (exPosture) {
          state.exercisePostureMode = exPosture.getAttribute('data-ex-posture');
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const lifeosCmd = e.target.closest('[data-lifeos-cmd]');
        if (lifeosCmd) {
          state.lifeosCmdId = lifeosCmd.getAttribute('data-lifeos-cmd');
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const knnPreset = e.target.closest('[data-knn-preset]');
        if (knnPreset) {
          state.knnPresetId = knnPreset.getAttribute('data-knn-preset');
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const knnK = e.target.closest('[data-knn-k]');
        if (knnK) {
          state.knnK = parseInt(knnK.getAttribute('data-knn-k'), 10);
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const knnView = e.target.closest('[data-knn-view]');
        if (knnView) {
          state.knnViewMode = knnView.getAttribute('data-knn-view');
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        if (e.target.closest('[data-knn-mobile-embed]')) {
          state.knnMobileEmbedForced = true;
          renderProjectInteractiveStage(SITE_CONTENT.projects[state.projectIndex]);
          return;
        }

        const jumpDep = e.target.closest('[data-jump-dep]');
        if (jumpDep) {
          state.depProjectId = jumpDep.getAttribute('data-jump-dep');
          renderDependencyMap();
          goTo('#stack');
          return;
        }

        const depProj = e.target.closest('[data-dep-proj]');
        if (depProj) {
          state.depProjectId = depProj.getAttribute('data-dep-proj');
          renderDependencyMap();
          return;
        }

        const depView = e.target.closest('[data-dep-view]');
        if (depView) {
          state.depView = depView.getAttribute('data-dep-view');
          renderDependencyMap();
          return;
        }

        const depNode = e.target.closest('[data-dep-node]');
        if (depNode) {
          const nid = depNode.getAttribute('data-dep-node');
          state.depNodeId = nid;
          renderDependencyMap(e.detail === 0 ? nid : null);
          return;
        }

        if (e.target.closest('[data-toggle-abstract]')) {
          state.abstractOpen = !state.abstractOpen;
          renderResearch();
          return;
        }

        if (e.target.closest('[data-toggle-explore-q]')) {
          state.exploreQuestionsOpen = !state.exploreQuestionsOpen;
          renderExploreReadout();
          return;
        }

        const exploreModeBtn = e.target.closest('[data-explore-mode]');
        if (exploreModeBtn) {
          state.exploreMode = exploreModeBtn.getAttribute('data-explore-mode');
          document.querySelectorAll('[data-explore-mode]').forEach((b) => {
            const on = b.getAttribute('data-explore-mode') === state.exploreMode;
            b.setAttribute('aria-pressed', String(on));
            b.className = `px-3.5 py-1.5 font-mono text-[11px] transition-colors ${on ? 'bg-ink text-ivory' : 'text-slatewarm hover:text-ink'}`;
          });
          document.getElementById('orbitViewWrap').classList.toggle('hidden', state.exploreMode !== 'orbit');
          document.getElementById('treeViewWrap').classList.toggle('hidden', state.exploreMode !== 'tree');
          if (state.exploreMode === 'tree') renderNeuralTreeSvg();
          else resizeOrbitCanvas();
          syncOrbitLoop();
          return;
        }

        const explorePick = e.target.closest('[data-explore-pick]');
        if (explorePick) {
          const eid = explorePick.getAttribute('data-explore-pick');
          state.activeExploreId = eid;
          renderExploreReadout(e.detail === 0 && state.exploreMode === 'tree' ? eid : null);
          if (state.exploreMode === 'orbit') {
            const rect = orbitCanvas.parentElement.getBoundingClientRect();
            drawOrbitFrame(rect.width, rect.height, false);
          }
          return;
        }

        const termBtn = e.target.closest('[data-term-cmd]');
        if (termBtn) {
          runTerminalCommand(termBtn.getAttribute('data-term-cmd'));
          return;
        }

        if (e.target.closest('[data-copy-email]')) {
          copyText(SITE_CONTENT.contact.email, 'Email');
          return;
        }
      });

      // Global Keyboard Navigation
      document.addEventListener('keydown', (e) => {
        const paletteOpen = !document.getElementById('commandPalette').classList.contains('hidden');
        const drawerOpen = !document.getElementById('caseStudyDrawer').classList.contains('hidden');

        // Open/close Command Palette with Cmd/Ctrl + K
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (paletteOpen) closePalette();
          else if (!drawerOpen) openPalette();
          return;
        }

        if (e.key === 'Escape') {
          if (paletteOpen) closePalette();
          else if (drawerOpen) closeCaseStudyDrawer();
          else if (!mobileDrawer.classList.contains('hidden')) {
            mobileDrawer.classList.add('hidden');
            mobileBtn.setAttribute('aria-expanded', 'false');
            mobileBtn.textContent = 'Menu';
          }
          return;
        }

        if (paletteOpen) {
          trapFocus(document.getElementById('commandPalette'), e);
          const items = getFilteredPaletteItems();
          if (e.key === 'ArrowDown' && items.length) {
            e.preventDefault();
            state.cmdIndex = (state.cmdIndex + 1) % items.length;
            renderPaletteList();
          } else if (e.key === 'ArrowUp' && items.length) {
            e.preventDefault();
            state.cmdIndex = (state.cmdIndex - 1 + items.length) % items.length;
            renderPaletteList();
          } else if (e.key === 'Enter' && items[state.cmdIndex]) {
            e.preventDefault();
            const chosen = items[state.cmdIndex];
            closePalette();
            chosen.action();
          }
          return;
        }

        if (drawerOpen) {
          trapFocus(document.getElementById('caseStudyPanel'), e);
          return;
        }

        // Keyboard activation for SVG node buttons
        if (e.key === 'Enter' || e.key === ' ') {
          const svgNode = e.target.closest('g[data-fynn-node], g[data-dep-node], g[data-explore-pick]');
          if (svgNode) {
            e.preventDefault();
            svgNode.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }));
            return;
          }
        }

        // Left / Right arrows cycle projects when Projects section is in view
        if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey &&
            (e.target === document.body || e.target.closest('[data-select-project]'))) {
          const projRect = document.getElementById('projects').getBoundingClientRect();
          if (projRect.top < window.innerHeight * 0.7 && projRect.bottom > window.innerHeight * 0.25) {
            const len = SITE_CONTENT.projects.length;
            state.projectIndex = e.key === 'ArrowRight' ? (state.projectIndex + 1) % len : (state.projectIndex - 1 + len) % len;
            renderProjectDeck();
          }
        }
      });
    }

    /* Bootstrap */
    window.addEventListener('DOMContentLoaded', () => {
      document.getElementById('footerYear').textContent = new Date().getFullYear();

      // One failing section must not stop the rest of the page
      const safely = (fn) => {
        try { fn(); } catch (err) { console.error(err); }
      };
      [renderHero, renderAboutTimeline, renderProjectDeck, renderDependencyMap, renderResearch,
        renderCampusAndEducation, renderExploreReadout, renderContactDirect,
        () => runTerminalCommand('whoami'), setupObservers, bindEvents,
        resizeMeshCanvas, syncMeshLoop, resizeOrbitCanvas, syncOrbitLoop].forEach(safely);
    });
