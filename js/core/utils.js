import { prefersReduced } from '../config/constants.js';

    export function esc(s) {
      return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    export function statusDot(key, label) {
      const dotClass =
        key === 'operational'
          ? 'bg-emerald-600'
          : key === 'deployed'
          ? 'bg-gold'
          : 'bg-rulestrong';
      return `
        <span class="inline-flex items-center gap-1.5 max-w-full font-mono text-[10px] uppercase tracking-[0.08em] text-slatewarm leading-snug">
          <span class="w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}"></span>
          <span class="break-words">${esc(label)}</span>
        </span>
      `;
    }

    export function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-2');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.add('opacity-0', 'translate-y-2'), 2300);
    }

    export function copyText(text, label) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`${label} copied: ${text}`);
      } catch (e) {
        showToast(text);
      }
    }

    export function scrollToSection(selector, smooth = true) {
      const header = document.querySelector('header');
      const headerH = header ? Math.round(header.getBoundingClientRect().height) : 64;
      const behavior = smooth && !prefersReduced ? 'smooth' : 'auto';
      if (!selector || selector === '#top') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const targetEl = document.querySelector(selector);
      if (!targetEl) return;
      const targetTop = Math.max(0, Math.round(targetEl.getBoundingClientRect().top + window.scrollY - headerH));
      window.scrollTo({ top: targetTop, behavior });
    }
