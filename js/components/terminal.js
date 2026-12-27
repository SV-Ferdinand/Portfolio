import { esc } from '../core/utils.js';

    /* =========================================================================
       06 · INTERACTIVE CONTACT TERMINAL
       ========================================================================= */
    const TERMINAL_RESPONSES = {
      whoami: {
        cmd: '$ whoami',
        lines: [
          'Suta Viriya Ferdinand Oey — Undergraduate AI Student @ Universitas Multimedia Nusantara (Indonesia).',
          'Focus: AI Agents, LLM Engineering, System Architecture, and Applied ML.',
        ],
      },
      email: {
        cmd: '$ contact --email',
        lines: [
          'Primary email: ferdinand72389@gmail.com',
          'Tip: Click the email button on the right to copy with one tap.',
        ],
      },
      links: {
        cmd: '$ links --profiles',
        lines: [
          'GitHub    → https://github.com/SV-Ferdinand',
          'Instagram → https://www.instagram.com/sv.ferdinand/',
          'LinkedIn  → [Pending URL]',
        ],
      },
      status: {
        cmd: '$ status --collab',
        lines: [
          'Status: Open for technical collaborations, research discussions, and AI engineering projects.',
          'Response channel: ferdinand72389@gmail.com',
        ],
      },
    };

    export function appendTerminalBlock(cmdKey) {
      const out = document.getElementById('terminalOutput');
      if (!out) return;
      if (cmdKey === 'clear') {
        out.innerHTML = `<p class="text-white/45">// terminal cleared — select any command below</p>`;
        return;
      }
      const entry = TERMINAL_RESPONSES[cmdKey];
      if (!entry) return;
      const block = document.createElement('div');
      block.className = 'space-y-1 fade-up';
      block.innerHTML = `
        <p class="text-gold font-bold">${esc(entry.cmd)}</p>
        ${entry.lines.map((l) => `<p class="text-ivory/85 break-words">${esc(l)}</p>`).join('')}
      `;
      out.appendChild(block);
      out.scrollTop = out.scrollHeight;
    }
