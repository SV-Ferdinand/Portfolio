import { prefersReduced } from '../config/constants.js';
import { esc } from '../core/utils.js';

    /* =========================================================================
       SECTION HEADER TYPEWRITER ENGINE (SLOWED EDITORIAL CADENCE, ZERO SHIFT)
       ========================================================================= */
    function parseTypewriterSegments(el) {
      const segs = [];
      el.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          const text = node.textContent.replace(/\s+/g, ' ');
          if (text) segs.push({ text, cls: '' });
        } else if (node.nodeType === 1) {
          const text = node.textContent.replace(/\s+/g, ' ');
          if (text) segs.push({ text, cls: node.className || '' });
        }
      });
      if (segs.length) {
        segs[0].text = segs[0].text.replace(/^\s+/, '');
        segs[segs.length - 1].text = segs[segs.length - 1].text.replace(/\s+$/, '');
      }
      return segs.filter((s) => s.text.length > 0);
    }

    function prepareTypewriter(el) {
      if (!el || prefersReduced || el.dataset.twPrepared === 'true') return;
      const segments = parseTypewriterSegments(el);
      if (!segments.length) return;

      const originalHTML = el.innerHTML;
      const fullText = segments.map((s) => s.text).join('');
      el._twOriginalHTML = originalHTML;
      el._twSegments = segments;
      el._twFullText = fullText;
      el._twTotal = fullText.length;
      el.dataset.twPrepared = 'true';
      el.dataset.twState = 'ready';
      el.classList.add('relative');

      // Invisible flow copy reserves exact height/wrapping so typing causes zero layout jump
      el.innerHTML =
        `<span class="sr-only">${esc(fullText)}</span>` +
        `<span aria-hidden="true" class="invisible select-none block">${originalHTML}</span>` +
        `<span aria-hidden="true" class="tw-live absolute inset-0 block"></span>`;
    }

    export function playTypewriter(el) {
      if (!el || prefersReduced) return;
      if (el.dataset.twPrepared !== 'true') prepareTypewriter(el);
      if (el.dataset.twState === 'running' || el.dataset.twState === 'done') return;

      const live = el.querySelector('.tw-live');
      const segs = el._twSegments || [];
      const fullText = el._twFullText || '';
      const total = el._twTotal || 0;
      if (!live || !total) return;

      el.dataset.twState = 'running';
      const fastMode = el.getAttribute('data-typewriter') === 'fast';
      // Deliberate, readable editorial typing pace
      const baseStepMs = fastMode
        ? Math.max(44, Math.min(62, Math.round(1650 / total)))
        : Math.max(68, Math.min(92, Math.round(2100 / total)));

      let count = 0;

      const renderCount = (chars, idle) => {
        let remaining = chars;
        let html = '';
        let caretPlaced = false;
        const caret = `<span class="tw-caret${idle ? ' tw-caret-idle' : ''}" aria-hidden="true"></span>`;

        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          if (remaining <= 0) break;
          const take = Math.min(seg.text.length, remaining);
          const slice = esc(seg.text.slice(0, take));
          remaining -= take;
          const attachHere = remaining === 0 && !caretPlaced;
          if (attachHere) caretPlaced = true;
          html += seg.cls
            ? `<span class="${esc(seg.cls)}">${slice}${attachHere ? caret : ''}</span>`
            : `${slice}${attachHere ? caret : ''}`;
        }

        if (!caretPlaced) html += caret;
        live.innerHTML = html;
      };

      renderCount(0, true);

      const tick = () => {
        count += 1;
        if (count < total) {
          renderCount(count, false);
          const ch = fullText[count - 1];
          const pause =
            ch === '.' || ch === '—'
              ? baseStepMs * 2.5
              : ch === '&' || ch === ' '
              ? baseStepMs * 1.25
              : baseStepMs;
          el._twTimer = setTimeout(tick, Math.round(pause));
        } else {
          renderCount(total, true);
          el._twTimer = setTimeout(() => {
            el.innerHTML = el._twOriginalHTML;
            el.dataset.twState = 'done';
          }, 1150);
        }
      };

      el._twTimer = setTimeout(tick, 220);
    }

    export function initSectionTypewriters() {
      const targets = Array.from(document.querySelectorAll('#homeView [data-typewriter]')).filter(
        (el) => el.offsetParent !== null
      );
      if (!targets.length || prefersReduced) return;

      targets.forEach(prepareTypewriter);

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                playTypewriter(entry.target);
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2, rootMargin: '0px 0px -6% 0px' }
        );
        targets.forEach((el) => obs.observe(el));
      } else {
        targets.forEach(playTypewriter);
      }
    }
