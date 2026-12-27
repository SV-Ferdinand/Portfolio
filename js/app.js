import { SITE_CONTENT } from './data/content.js';
import { bindProfileLocalPreview } from './features/profile.js';
import { initSectionTypewriters } from './effects/typewriter.js';
import { renderWorkIndex, renderWorkStage } from './features/projects.js';
import { scrollToSection } from './core/utils.js';
import { syncRouteFromHash } from './core/router.js';
import { runtime } from './core/state.js';
import { initOrbitModel, resizeOrbitCanvas, syncOrbitLoop } from './features/orbit.js';
import { renderExploreInspector } from './features/orbit-inspector.js';
import { resizeMeshCanvas, syncMeshLoop } from './effects/neural-background.js';
import { appendTerminalBlock } from './components/terminal.js';
import { bindEvents } from './components/events.js';
import { runSvfoIntro } from './effects/intro.js';

    document.addEventListener('DOMContentLoaded', () => {
      const abstractText = document.getElementById('abstractText');
      if (abstractText) abstractText.textContent = SITE_CONTENT.abstract;

      const gpaReadout = document.getElementById('gpaReadout');
      if (gpaReadout) gpaReadout.textContent = SITE_CONTENT.education.gpa;

      const footerYear = document.getElementById('footerYear');
      if (footerYear) footerYear.textContent = String(new Date().getFullYear());

      renderWorkIndex();
      renderWorkStage(false);
      bindProfileLocalPreview();
      initOrbitModel();
      renderExploreInspector();
      appendTerminalBlock('whoami');
      bindEvents();

      const exploreSection = document.getElementById('exploring');
      if ('IntersectionObserver' in window && exploreSection) {
        const obs = new IntersectionObserver(
          (entries) => {
            runtime.orbitVisible = entries[0].isIntersecting;
            syncOrbitLoop();
          },
          { threshold: 0.05 }
        );
        obs.observe(exploreSection);
      } else {
        runtime.orbitVisible = true;
      }

      resizeMeshCanvas();
      resizeOrbitCanvas();
      syncRouteFromHash();

      // Ensure direct section hash loads land flush beneath the sticky header
      const initialHash = window.location.hash || '';
      if (initialHash && !initialHash.startsWith('#project/')) {
        requestAnimationFrame(() => scrollToSection(initialHash, false));
      }

      // Run SVFO Neural Experience intro first (background loops start automatically once intro exits)
      runSvfoIntro(() => {
        syncMeshLoop();
        syncOrbitLoop();
        initSectionTypewriters();
      });
    });
