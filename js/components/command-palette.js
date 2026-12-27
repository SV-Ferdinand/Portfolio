import { SITE_CONTENT } from '../data/content.js';
import { state } from '../core/state.js';
import { esc, copyText } from '../core/utils.js';
import { openProjectPage, showHomePage } from '../core/router.js';

    /* =========================================================================
       QUICK JUMP COMMAND PALETTE (⌘K)
       ========================================================================= */
    function getPaletteItems() {
      return [
        ...SITE_CONTENT.projects.map((p) => ({
          group: 'Project',
          label: `${p.index} — ${p.shortTitle}`,
          meta: p.statusLabel,
          action: () => openProjectPage(p.id, true),
        })),
        { group: 'Section', label: '01 Profile', meta: '#top', action: () => showHomePage('#top', true) },
        { group: 'Section', label: '02 Selected Works', meta: '#work', action: () => showHomePage('#work', true) },
        { group: 'Section', label: '03 Exploring Orbit', meta: '#exploring', action: () => showHomePage('#exploring', true) },
        { group: 'Section', label: '04 Research & Publication', meta: '#research', action: () => showHomePage('#research', true) },
        { group: 'Section', label: '05 Campus & Education', meta: '#campus', action: () => showHomePage('#campus', true) },
        { group: 'Section', label: '06 Contact Terminal', meta: '#contact', action: () => showHomePage('#contact', true) },
        {
          group: 'Action',
          label: 'Copy Email (ferdinand72389@gmail.com)',
          meta: 'Clipboard',
          action: () => copyText(SITE_CONTENT.contact.email, 'Email'),
        },
      ];
    }

    export let currentPaletteFiltered = [];

    export function renderPalette(query = '') {
      const list = document.getElementById('paletteList');
      if (!list) return;
      const q = query.trim().toLowerCase();
      currentPaletteFiltered = getPaletteItems().filter(
        (item) =>
          !q ||
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q)
      );
      if (state.cmdIndex >= currentPaletteFiltered.length) state.cmdIndex = 0;

      if (!currentPaletteFiltered.length) {
        list.innerHTML = `<p class="px-4 py-6 text-center font-mono text-xs text-muted">No matching items.</p>`;
        return;
      }

      list.innerHTML = currentPaletteFiltered
        .map(
          (item, idx) => `
          <button
            type="button"
            data-palette-idx="${idx}"
            class="w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
              idx === state.cmdIndex ? 'bg-goldtint/70 text-ink' : 'bg-paper text-slatewarm hover:bg-ivory'
            }"
          >
            <span class="flex items-center gap-2.5 min-w-0">
              <span class="font-mono text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-rule bg-ivory text-golddark shrink-0">${esc(item.group)}</span>
              <span class="font-sans text-sm font-medium truncate text-ink">${esc(item.label)}</span>
            </span>
            <span class="font-mono text-[10px] text-muted shrink-0">${esc(item.meta)}</span>
          </button>
        `
        )
        .join('');
    }

    export function openPalette() {
      const modal = document.getElementById('commandPalette');
      const input = document.getElementById('paletteInput');
      if (!modal || !input) return;
      state.lastFocus = document.activeElement;
      state.cmdIndex = 0;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      input.value = '';
      renderPalette('');
      setTimeout(() => input.focus(), 10);
    }

    export function closePalette() {
      const modal = document.getElementById('commandPalette');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
        state.lastFocus.focus();
      }
    }
