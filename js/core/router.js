import { SITE_CONTENT } from '../data/content.js';
import { state } from './state.js';
import { renderWorkIndex, renderWorkStage } from '../features/projects.js';
import { renderProjectDetailPage } from '../features/project-detail.js';
import { scrollToSection } from './utils.js';
import { resizeOrbitCanvas, syncOrbitLoop } from '../features/orbit.js';

    export function openProjectPage(projectId, pushHash = true) {
      const p = SITE_CONTENT.projects.find((x) => x.id === projectId);
      if (!p) return;
      state.activeProjectId = p.id;
      state.selectedWorkId = p.id;
      state.projectTab = 'overview';

      document.getElementById('homeView').classList.add('hidden');
      document.getElementById('projectView').classList.remove('hidden');
      renderProjectDetailPage(p.id, true);
      syncOrbitLoop();

      if (pushHash) {
        const targetHash = `#project/${p.id}`;
        if (window.location.hash !== targetHash) {
          try {
            window.history.pushState(null, '', targetHash);
          } catch (e) {
            window.location.hash = targetHash;
          }
        }
      }
      window.scrollTo(0, 0);
    }

    export function showHomePage(scrollTarget = '', pushHash = true) {
      state.activeProjectId = null;
      document.getElementById('projectView').classList.add('hidden');
      document.getElementById('homeView').classList.remove('hidden');

      renderWorkIndex();
      renderWorkStage(false);
      resizeOrbitCanvas();
      syncOrbitLoop();

      if (pushHash && window.location.hash.startsWith('#project/')) {
        const nextHash = scrollTarget || '#top';
        try {
          window.history.pushState(null, '', nextHash);
        } catch (e) {
          window.location.hash = nextHash;
        }
      }

      if (scrollTarget) {
        requestAnimationFrame(() => {
          scrollToSection(scrollTarget, false);
        });
      }
    }

    export function syncRouteFromHash() {
      const h = window.location.hash || '';
      const match = h.match(/^#project\/([a-z0-9-]+)$/i);
      if (match) {
        const exists = SITE_CONTENT.projects.some((p) => p.id === match[1]);
        if (exists) {
          openProjectPage(match[1], false);
          return;
        }
      }
      if (state.activeProjectId) {
        showHomePage('', false);
      }
    }
