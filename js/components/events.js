import { SITE_CONTENT } from '../data/content.js';
import { state, runtime } from '../core/state.js';
import { isCoarsePointer } from '../config/constants.js';
import { copyText, scrollToSection } from '../core/utils.js';
import { selectWorkProject } from '../features/projects.js';
import { renderInteractivePlayground } from '../features/playground.js';
import { renderProjectDetailPage } from '../features/project-detail.js';
import { openProjectPage, showHomePage, syncRouteFromHash } from '../core/router.js';
import { orbitCanvas, orbitRafId, drawOrbit, findOrbitHit, resizeOrbitCanvas, syncOrbitLoop } from '../features/orbit.js';
import { selectOrbitNodeFromUI } from '../features/orbit-inspector.js';
import { meshEnabled, meshRafId, pointer, resizeMeshCanvas, drawMesh, syncMeshLoop } from '../effects/neural-background.js';
import { appendTerminalBlock } from './terminal.js';
import { currentPaletteFiltered, renderPalette, openPalette, closePalette } from './command-palette.js';

    /* =========================================================================
       CENTRALIZED EVENT BINDING & INITIALIZATION
       ========================================================================= */
    export function bindEvents() {
      document.addEventListener('click', (e) => {
        const goHome = e.target.closest('[data-go-home]');
        if (goHome) {
          e.preventDefault();
          showHomePage('#top', true);
          return;
        }

        const homeAnchor = e.target.closest('[data-home-anchor]');
        if (homeAnchor) {
          e.preventDefault();
          const href = homeAnchor.getAttribute('data-home-anchor') || '#top';
          const drawer = document.getElementById('mobileNavDrawer');
          const menuBtn = document.getElementById('mobileMenuBtn');
          if (drawer && !drawer.classList.contains('hidden')) {
            drawer.classList.add('hidden');
            if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
          }
          if (state.activeProjectId) {
            showHomePage(href, true);
          } else {
            try {
              if (window.location.hash !== href) window.history.pushState(null, '', href);
            } catch (err) {
              /* ignore history restrictions */
            }
            scrollToSection(href, true);
          }
          return;
        }

        const workBtn = e.target.closest('[data-work-select]');
        if (workBtn) {
          selectWorkProject(workBtn.getAttribute('data-work-select'), false);
          return;
        }

        const openProj = e.target.closest('[data-open-project]');
        if (openProj) {
          openProjectPage(openProj.getAttribute('data-open-project'), true);
          return;
        }

        const projTab = e.target.closest('[data-project-tab]');
        if (projTab && state.activeProjectId) {
          state.projectTab = projTab.getAttribute('data-project-tab');
          renderProjectDetailPage(state.activeProjectId, false);
          return;
        }

        const fynnCmd = e.target.closest('[data-fynn-cmd]');
        if (fynnCmd && state.activeProjectId) {
          state.fynnCmdId = fynnCmd.getAttribute('data-fynn-cmd');
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const knnView = e.target.closest('[data-knn-view]');
        if (knnView && state.activeProjectId) {
          state.knnViewMode = knnView.getAttribute('data-knn-view');
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const knnMobile = e.target.closest('[data-knn-mobile-embed]');
        if (knnMobile && state.activeProjectId) {
          state.knnMobileEmbed = true;
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const knnPreset = e.target.closest('[data-knn-preset]');
        if (knnPreset && state.activeProjectId) {
          state.knnPresetId = knnPreset.getAttribute('data-knn-preset');
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const knnK = e.target.closest('[data-knn-k]');
        if (knnK && state.activeProjectId) {
          state.knnK = parseInt(knnK.getAttribute('data-knn-k'), 10) || 3;
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const exStage = e.target.closest('[data-ex-stage]');
        if (exStage && state.activeProjectId) {
          state.exerciseStageId = exStage.getAttribute('data-ex-stage');
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const exPosture = e.target.closest('[data-ex-posture]');
        if (exPosture && state.activeProjectId) {
          state.exerciseFlexed = exPosture.getAttribute('data-ex-posture') === 'flexed';
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const lifeCmd = e.target.closest('[data-lifeos-cmd]');
        if (lifeCmd && state.activeProjectId) {
          state.lifeosCmdId = lifeCmd.getAttribute('data-lifeos-cmd');
          const mount = document.getElementById('projectPlaygroundMount');
          const p = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
          if (mount && p) mount.innerHTML = renderInteractivePlayground(p);
          return;
        }

        const orbCore = e.target.closest('[data-orbit-core]');
        if (orbCore) {
          selectOrbitNodeFromUI('core');
          return;
        }

        const orbTopic = e.target.closest('[data-orbit-topic]');
        if (orbTopic) {
          selectOrbitNodeFromUI('topic', orbTopic.getAttribute('data-orbit-topic'));
          return;
        }

        const orbTool = e.target.closest('[data-orbit-tool]');
        if (orbTool) {
          selectOrbitNodeFromUI(
            'tool',
            orbTool.getAttribute('data-orbit-parent'),
            orbTool.getAttribute('data-orbit-tool')
          );
          return;
        }

        const termCmd = e.target.closest('[data-term-cmd]');
        if (termCmd) {
          appendTerminalBlock(termCmd.getAttribute('data-term-cmd'));
          return;
        }

        const copyBtn = e.target.closest('[data-copy-email]');
        if (copyBtn) {
          copyText(SITE_CONTENT.contact.email, 'Email');
          return;
        }

        if (e.target.closest('[data-close-palette]')) {
          closePalette();
          return;
        }

        const palItem = e.target.closest('[data-palette-idx]');
        if (palItem) {
          const idx = parseInt(palItem.getAttribute('data-palette-idx'), 10);
          const item = currentPaletteFiltered[idx];
          closePalette();
          if (item && item.action) item.action();
          return;
        }
      });

      // Keyboard navigation on Selected Works index
      const workIndexList = document.getElementById('workIndexList');
      if (workIndexList) {
        workIndexList.addEventListener('keydown', (e) => {
          const keys = ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'];
          if (!keys.includes(e.key)) return;
          e.preventDefault();
          const list = SITE_CONTENT.projects;
          const idx = Math.max(0, list.findIndex((p) => p.id === state.selectedWorkId));
          let nextIdx = idx;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIdx = (idx + 1) % list.length;
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIdx = (idx - 1 + list.length) % list.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = list.length - 1;
          selectWorkProject(list[nextIdx].id, true);
        });
      }

      // Orbit Canvas pointer/touch interaction
      if (orbitCanvas) {
        orbitCanvas.addEventListener('mousemove', (e) => {
          if (isCoarsePointer) return;
          const rect = orbitCanvas.getBoundingClientRect();
          const hit = findOrbitHit(e.clientX - rect.left, e.clientY - rect.top);
          const nextKey = hit ? hit.key : null;
          orbitCanvas.style.cursor = hit ? 'pointer' : 'default';
          if (nextKey !== runtime.orbitHoverKey) {
            runtime.orbitHoverKey = nextKey;
            if (!orbitRafId) drawOrbit(0);
          }
        });

        orbitCanvas.addEventListener('mouseleave', () => {
          if (runtime.orbitHoverKey) {
            runtime.orbitHoverKey = null;
            if (!orbitRafId) drawOrbit(0);
          }
        });

        orbitCanvas.addEventListener('click', (e) => {
          const rect = orbitCanvas.getBoundingClientRect();
          const hit = findOrbitHit(e.clientX - rect.left, e.clientY - rect.top);
          if (!hit) return;
          selectOrbitNodeFromUI(hit.kind, hit.topicId, hit.toolName);
        });
      }

      // Pause Orbit button
      const pauseOrbitBtn = document.getElementById('pauseOrbitBtn');
      if (pauseOrbitBtn) {
        pauseOrbitBtn.addEventListener('click', () => {
          state.orbitPaused = !state.orbitPaused;
          pauseOrbitBtn.setAttribute('aria-pressed', String(state.orbitPaused));
          pauseOrbitBtn.textContent = state.orbitPaused ? 'Resume Orbit' : 'Pause Orbit';
          syncOrbitLoop();
        });
      }

      // Expandable Research Abstract
      const abstractBtn = document.getElementById('toggleAbstractBtn');
      const abstractPanel = document.getElementById('abstractPanel');
      const abstractLbl = document.getElementById('abstractToggleLabel');
      if (abstractBtn && abstractPanel && abstractLbl) {
        abstractBtn.addEventListener('click', () => {
          const open = abstractPanel.classList.toggle('hidden') === false;
          abstractBtn.setAttribute('aria-expanded', String(open));
          abstractLbl.textContent = open ? 'Collapse −' : 'Expand +';
        });
      }

      // Mobile Navigation Drawer
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileNavDrawer = document.getElementById('mobileNavDrawer');
      if (mobileMenuBtn && mobileNavDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
          const isOpen = mobileNavDrawer.classList.toggle('hidden') === false;
          mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }

      // Command Palette controls
      const openPaletteBtn = document.getElementById('openPaletteBtn');
      if (openPaletteBtn) openPaletteBtn.addEventListener('click', openPalette);

      const paletteInput = document.getElementById('paletteInput');
      if (paletteInput) {
        paletteInput.addEventListener('input', (e) => {
          state.cmdIndex = 0;
          renderPalette(e.target.value);
        });
        paletteInput.addEventListener('keydown', (e) => {
          if (!currentPaletteFiltered.length) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            state.cmdIndex = (state.cmdIndex + 1) % currentPaletteFiltered.length;
            renderPalette(paletteInput.value);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            state.cmdIndex = (state.cmdIndex - 1 + currentPaletteFiltered.length) % currentPaletteFiltered.length;
            renderPalette(paletteInput.value);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            const item = currentPaletteFiltered[state.cmdIndex];
            closePalette();
            if (item && item.action) item.action();
          }
        });
      }

      // Global shortcuts (⌘K / Ctrl+K / Escape)
      document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          const modal = document.getElementById('commandPalette');
          if (modal && !modal.classList.contains('hidden')) closePalette();
          else openPalette();
        } else if (e.key === 'Escape') {
          const modal = document.getElementById('commandPalette');
          if (modal && !modal.classList.contains('hidden')) closePalette();
          if (mobileNavDrawer && !mobileNavDrawer.classList.contains('hidden')) {
            mobileNavDrawer.classList.add('hidden');
            if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
          }
        }
      });

      // Desktop cursor tracking for subtle neural field proximity
      if (!isCoarsePointer) {
        window.addEventListener(
          'mousemove',
          (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
          },
          { passive: true }
        );
        window.addEventListener('mouseleave', () => {
          pointer.active = false;
        });
      }

      // Scroll-sync redraw for neural mesh when static / reduced motion
      window.addEventListener(
        'scroll',
        () => {
          if (meshEnabled && !meshRafId) drawMesh(0);
        },
        { passive: true }
      );

      // Debounced resize
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          resizeMeshCanvas();
          resizeOrbitCanvas();
        }, 120);
      });

      window.addEventListener('hashchange', syncRouteFromHash);
      document.addEventListener('visibilitychange', () => {
        syncMeshLoop();
        syncOrbitLoop();
      });
    }
