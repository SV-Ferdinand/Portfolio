import { prefersReduced, isCoarsePointer } from '../config/constants.js';
import { runtime } from '../core/state.js';
import { syncOrbitLoop } from '../features/orbit.js';
import { syncMeshLoop } from './neural-background.js';

    /* =========================================================================
       SVFO NEURAL EXPERIENCE — 4-PHASE INTRODUCTORY SEQUENCE
       ========================================================================= */
    export function runSvfoIntro(onComplete) {
      const overlay = document.getElementById('svfoIntro');
      const canvas = document.getElementById('introNeuralCanvas');
      if (!overlay) {
        onComplete();
        return;
      }

      // Skip intro automatically on direct project routes or deep section hashes
      const h = window.location.hash || '';
      if (h.startsWith('#project/') || (h && h !== '#top')) {
        runtime.introActive = false;
        overlay.classList.add('intro-done');
        onComplete();
        return;
      }

      runtime.introActive = true;
      // Pause background canvases while opaque intro is active so only one rAF loop runs
      syncMeshLoop();
      syncOrbitLoop();

      const letters = Array.from(overlay.querySelectorAll('.intro-letter'));
      const eyebrow = document.getElementById('introEyebrow');
      const subline = document.getElementById('introSubline');
      const loaderWrap = document.getElementById('introLoaderWrap');
      const phaseLabel = document.getElementById('introPhaseLabel');
      const pctLabel = document.getElementById('introPctLabel');
      const nodeTel = document.getElementById('introNodeTelemetry');
      const sigTop = document.getElementById('introSigTop');
      const sigBot = document.getElementById('introSigBot');
      const loaderNodes = Array.from(overlay.querySelectorAll('[data-node]'));
      const loaderHalos = Array.from(overlay.querySelectorAll('[data-node-halo]'));
      const loaderEdges = Array.from(overlay.querySelectorAll('[data-edge]'));

      let finished = false;
      let introRaf = null;
      let introResizeTimer = null;

      const onIntroVisibility = () => {
        if (finished) return;
        if (document.hidden) {
          if (introRaf) {
            cancelAnimationFrame(introRaf);
            introRaf = null;
          }
        } else if (!introRaf && !prefersReduced) {
          lastTs = 0;
          introRaf = requestAnimationFrame(stepIntro);
        }
      };

      const onIntroResize = () => {
        clearTimeout(introResizeTimer);
        introResizeTimer = setTimeout(() => {
          if (finished) return;
          const nw = window.innerWidth;
          const nh = window.innerHeight;
          // Ignore tiny mobile address-bar height jitters that do not change width
          if (nw === iw && Math.abs(nh - ih) < 70) return;
          resizeIntroCanvas();
        }, 120);
      };

      const teardown = () => {
        if (finished) return;
        finished = true;
        runtime.introActive = false;
        clearTimeout(introResizeTimer);
        if (introRaf) {
          cancelAnimationFrame(introRaf);
          introRaf = null;
        }
        window.removeEventListener('resize', onIntroResize);
        document.removeEventListener('visibilitychange', onIntroVisibility);
        overlay.classList.add('intro-exiting');
        // Resume portfolio canvases cleanly as the intro curtain opens
        syncMeshLoop();
        syncOrbitLoop();
        // Trigger Hero typewriter cleanly as the curtain opens
        setTimeout(() => onComplete(), 160);
        setTimeout(() => {
          overlay.classList.add('intro-done');
          overlay.setAttribute('aria-hidden', 'true');
        }, 760);
      };

      // Accessible Reduced-Motion Path
      if (prefersReduced) {
        letters.forEach((l) => l.classList.add('is-visible', 'is-peak'));
        if (eyebrow) eyebrow.classList.add('is-visible');
        if (subline) subline.classList.add('is-visible');
        if (loaderWrap) loaderWrap.classList.add('is-visible');
        loaderNodes.forEach((n) => n.classList.add('is-active'));
        loaderHalos.forEach((hEl) => hEl.classList.add('is-active'));
        loaderEdges.forEach((eEl) => eEl.classList.add('is-active'));
        if (phaseLabel) phaseLabel.textContent = '04 · Entering Environment';
        if (pctLabel) pctLabel.textContent = '100%';
        setTimeout(teardown, 550);
        return;
      }

      // Pre-render a single reusable offscreen radial glow sprite (zero per-frame gradient allocation)
      const glowSprite = document.createElement('canvas');
      glowSprite.width = 48;
      glowSprite.height = 48;
      const gCtx = glowSprite.getContext('2d');
      if (gCtx) {
        const rg = gCtx.createRadialGradient(24, 24, 1, 24, 24, 24);
        rg.addColorStop(0, 'rgba(184, 142, 53, 0.36)');
        rg.addColorStop(0.55, 'rgba(184, 142, 53, 0.12)');
        rg.addColorStop(1, 'rgba(184, 142, 53, 0)');
        gCtx.fillStyle = rg;
        gCtx.fillRect(0, 0, 48, 48);
      }

      // Build Structured Neural Substrate around SVFO identity
      const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;
      let iw = 0;
      let ih = 0;
      let idpr = 1;
      let isMobileIntro = false;
      let isLowPowerIntro = false;
      let iNodes = [];
      let iEdges = [];
      let iSignals = [];

      const buildIntroNetwork = () => {
        isMobileIntro = iw < 768 || isCoarsePointer;
        const hwCores = navigator.hardwareConcurrency || 4;
        isLowPowerIntro = isMobileIntro && hwCores <= 4;

        const count = isLowPowerIntro ? 14 : isMobileIntro ? 18 : 36;
        const maxLinks = isMobileIntro ? 3 : 4;
        const cx = iw * 0.5;
        const cy = ih * 0.47;
        const minRing = Math.min(iw, ih) * (isMobileIntro ? 0.17 : 0.18);
        const maxRing = Math.hypot(iw, ih) * 0.48;
        const innerCount = Math.floor(count * 0.42);
        const outerCount = Math.max(1, count - innerCount);

        iNodes = [];
        for (let i = 0; i < count; i++) {
          const layer = i < innerCount ? 0 : 1;
          const slotIdx = layer === 0 ? i : i - innerCount;
          const baseA = (Math.PI * 2 * slotIdx) / (layer === 0 ? innerCount : outerCount);
          const jitterA = (((i * 37) % 100) / 100) * 0.34 - 0.17;
          const rNorm =
            layer === 0
              ? 0.18 + (((i * 29) % 100) / 100) * 0.24
              : 0.44 + (((i * 53) % 100) / 100) * 0.52;
          const rad = minRing + (maxRing - minRing) * rNorm;
          const angle = baseA + jitterA;
          const x = Math.max(24, Math.min(iw - 24, cx + Math.cos(angle) * rad * (isMobileIntro ? 0.92 : 1.15)));
          const y = Math.max(24, Math.min(ih - 24, cy + Math.sin(angle) * rad * 0.78));
          const distNorm = Math.min(1, Math.hypot(x - cx, y - cy) / maxRing);
          iNodes.push({
            x,
            y,
            vx: Math.cos(angle + 1.3) * (layer === 0 ? 5.2 : 3.2),
            vy: Math.sin(angle + 1.3) * (layer === 0 ? 5.2 : 3.2),
            r: layer === 0 ? 2.4 : 1.75,
            activateAt: 0.15 + distNorm * 0.68,
            phase: i * 0.7,
          });
        }

        iEdges = [];
        const linkDist = isMobileIntro ? 160 : 195;
        const linkDistSq = linkDist * linkDist;
        for (let i = 0; i < iNodes.length; i++) {
          let links = 0;
          for (let j = i + 1; j < iNodes.length; j++) {
            const dx = iNodes[i].x - iNodes[j].x;
            const dy = iNodes[i].y - iNodes[j].y;
            if (dx * dx + dy * dy < linkDistSq && links < maxLinks) {
              iEdges.push({ a: i, b: j, activateAt: Math.max(iNodes[i].activateAt, iNodes[j].activateAt) });
              links++;
            }
          }
        }

        iSignals = [];
        const targetSigs = isLowPowerIntro ? 5 : isMobileIntro ? 7 : 18;
        const sigCount = Math.min(targetSigs, iEdges.length);
        for (let s = 0; s < sigCount; s++) {
          iSignals.push({
            edgeIdx: Math.floor((s * iEdges.length) / Math.max(1, sigCount)),
            t: (s * 0.19) % 1,
            speed: 0.55 + (s % 4) * 0.14,
            dir: s % 2 === 0 ? 1 : -1,
          });
        }
      };

      const resizeIntroCanvas = () => {
        if (!canvas || !ctx) return;
        iw = window.innerWidth;
        ih = window.innerHeight;
        const mobile = iw < 768 || isCoarsePointer;
        const hwCores = navigator.hardwareConcurrency || 4;
        // Scale canvas backing density on mobile to prevent 4x–9x overdraw on high-DPR screens
        const maxDpr = mobile ? (hwCores <= 4 ? 1.25 : 1.5) : 2;
        idpr = Math.min(window.devicePixelRatio || 1, maxDpr);
        canvas.width = Math.round(iw * idpr);
        canvas.height = Math.round(ih * idpr);
        ctx.setTransform(idpr, 0, 0, idpr, 0, 0);
        buildIntroNetwork();
      };
      resizeIntroCanvas();
      window.addEventListener('resize', onIntroResize, { passive: true });
      document.addEventListener('visibilitychange', onIntroVisibility);

      // Track genuine font/document readiness so completion waits naturally if needed (capped tightly)
      let fontsReady = false;
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          fontsReady = true;
        });
      } else {
        fontsReady = true;
      }

      // Neural Loader SVG pathway coordinates for moving signal dots
      const topPath = [
        { x: 22, y: 27 },
        { x: 92, y: 12 },
        { x: 180, y: 27 },
        { x: 268, y: 12 },
        { x: 338, y: 27 },
      ];
      const botPath = [
        { x: 22, y: 27 },
        { x: 92, y: 42 },
        { x: 180, y: 27 },
        { x: 268, y: 42 },
        { x: 338, y: 27 },
      ];
      const phaseTexts = [
        '01 · Initializing Neural Substrate',
        '02 · Resolving Identity // SVFO',
        '03 · Activating Computational Graph',
        '04 · Entering Environment',
      ];
      const loaderNodeStages = loaderNodes.map((n) => parseInt(n.getAttribute('data-node'), 10));
      const loaderHaloStages = loaderHalos.map((hEl) => parseInt(hEl.getAttribute('data-node-halo'), 10));
      const loaderEdgeStages = loaderEdges.map((eEl) => parseInt(eEl.getAttribute('data-edge'), 10));

      const interpPath = (pts, u, out) => {
        const clamped = u < 0 ? 0 : u > 1 ? 1 : u;
        const segs = pts.length - 1;
        const scaled = clamped * segs;
        const idx = Math.min(segs - 1, Math.floor(scaled));
        const localT = scaled - idx;
        out.x = pts[idx].x + (pts[idx + 1].x - pts[idx].x) * localT;
        out.y = pts[idx].y + (pts[idx + 1].y - pts[idx].y) * localT;
      };

      // Pre-allocated scratch coordinates to avoid per-frame object creation
      const scratchTop = { x: 22, y: 27 };
      const scratchBot = { x: 22, y: 27 };

      const totalDuration = 2.45; // Crisp 4-phase sequence (~2.45s + smooth exit)
      let elapsed = 0;
      let lastTs = 0;
      let revealedChars = 0;
      let eyebrowShown = false;
      let loaderShown = false;
      let sublineShown = false;
      let peakShown = false;
      let lastStage = -1;
      let lastEdgeAll = false;
      let lastPct = -1;
      let lastPhaseIdx = -1;
      let lastActiveNodes = -1;
      let lastSigUpdate = -1;

      const stepIntro = (now) => {
        introRaf = null;
        if (finished || document.hidden) return;
        if (!lastTs) lastTs = now;
        const dt = Math.min((now - lastTs) / 1000, 0.05);
        lastTs = now;
        elapsed += dt;

        // Progress smoothly advances to 96% until fonts are ready (or caps wait at 3.2s)
        const rawProgress = Math.min(1, elapsed / totalDuration);
        const progress = !fontsReady && elapsed < 3.2 ? Math.min(0.96, rawProgress) : rawProgress;
        const pct = Math.round(progress * 100);

        // Phase 2: Reveal SVFO letters & metadata from the single rAF timeline (no scattered timeouts)
        if (revealedChars < letters.length && elapsed >= 0.28 + revealedChars * 0.085) {
          letters[revealedChars].classList.add('is-visible');
          revealedChars++;
        }
        if (!eyebrowShown && elapsed >= 0.38) {
          eyebrowShown = true;
          if (eyebrow) eyebrow.classList.add('is-visible');
        }
        if (!loaderShown && elapsed >= 0.5) {
          loaderShown = true;
          if (loaderWrap) loaderWrap.classList.add('is-visible');
        }
        if (!sublineShown && elapsed >= 0.6) {
          sublineShown = true;
          if (subline) subline.classList.add('is-visible');
        }

        // Phase 4: Final peak illumination on SVFO wordmark
        if (!peakShown && progress >= 0.92) {
          peakShown = true;
          for (let i = 0; i < letters.length; i++) letters[i].classList.add('is-peak');
        }

        // Update 7-Node Neural Loading Indicator ONLY when stage changes
        const activeStage = progress > 0.06 ? Math.floor(progress * 4.99) : -1;
        const edgeAll = progress >= 0.96;
        if (activeStage !== lastStage || edgeAll !== lastEdgeAll) {
          lastStage = activeStage;
          lastEdgeAll = edgeAll;
          for (let i = 0; i < loaderNodes.length; i++) {
            loaderNodes[i].classList.toggle('is-active', loaderNodeStages[i] <= activeStage);
          }
          for (let i = 0; i < loaderHalos.length; i++) {
            loaderHalos[i].classList.toggle('is-active', loaderHaloStages[i] <= activeStage);
          }
          for (let i = 0; i < loaderEdges.length; i++) {
            loaderEdges[i].classList.toggle('is-active', loaderEdgeStages[i] < activeStage || edgeAll);
          }
        }

        // Throttle SVG signal dot attribute writes slightly on mobile while staying smooth
        if (sigTop && sigBot && (!isMobileIntro || elapsed - lastSigUpdate >= 0.032)) {
          lastSigUpdate = elapsed;
          interpPath(topPath, progress, scratchTop);
          interpPath(botPath, progress - 0.05, scratchBot);
          const sigAlpha = progress > 0.04 && progress < 0.99 ? 0.95 : 0;
          sigTop.setAttribute('cx', scratchTop.x.toFixed(1));
          sigTop.setAttribute('cy', scratchTop.y.toFixed(1));
          sigTop.setAttribute('opacity', String(sigAlpha));
          sigBot.setAttribute('cx', scratchBot.x.toFixed(1));
          sigBot.setAttribute('cy', scratchBot.y.toFixed(1));
          sigBot.setAttribute('opacity', String(sigAlpha * 0.85));
        }

        if (pct !== lastPct) {
          lastPct = pct;
          if (pctLabel) pctLabel.textContent = `${String(pct).padStart(2, '0')}%`;
        }

        const phaseIdx = progress < 0.22 ? 0 : progress < 0.5 ? 1 : progress < 0.88 ? 2 : 3;
        if (phaseIdx !== lastPhaseIdx) {
          lastPhaseIdx = phaseIdx;
          if (phaseLabel) phaseLabel.textContent = phaseTexts[phaseIdx];
        }

        // Render Dark Minimal Neural Network Canvas (Batched paths + zero per-frame gradient allocations)
        if (ctx && iw > 0 && ih > 0) {
          ctx.clearRect(0, 0, iw, ih);
          let activeNodeCount = 0;

          for (let i = 0; i < iNodes.length; i++) {
            const n = iNodes[i];
            n.x += n.vx * dt;
            n.y += n.vy * dt;
            if (progress >= n.activateAt) activeNodeCount++;
          }

          if (activeNodeCount !== lastActiveNodes) {
            lastActiveNodes = activeNodeCount;
            if (nodeTel) {
              nodeTel.textContent = `NODES ${String(activeNodeCount).padStart(2, '0')} / ${String(iNodes.length).padStart(2, '0')}`;
            }
          }

          // Subtle concentric identity perimeter ring around SVFO
          const cx = iw * 0.5;
          const cy = ih * 0.47;
          const ringAlpha = Math.min(0.14, progress * 0.16);
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, Math.min(iw, ih) * 0.22, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(184, 142, 53, ${ringAlpha})`;
          ctx.lineWidth = 0.9;
          ctx.setLineDash([2, 6]);
          ctx.stroke();
          ctx.restore();

          // Batched Neural Connection Edges (2 strokes total instead of per-edge strokes)
          const emerge = Math.min(1, progress * 3.2);
          ctx.beginPath();
          for (let i = 0; i < iEdges.length; i++) {
            const e = iEdges[i];
            if (progress >= e.activateAt) continue;
            const na = iNodes[e.a];
            const nb = iNodes[e.b];
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
          }
          ctx.strokeStyle = `rgba(249, 247, 242, ${0.075 * emerge})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();

          ctx.beginPath();
          for (let i = 0; i < iEdges.length; i++) {
            const e = iEdges[i];
            if (progress < e.activateAt) continue;
            const na = iNodes[e.a];
            const nb = iNodes[e.b];
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
          }
          ctx.strokeStyle = `rgba(184, 142, 53, ${0.22 + progress * 0.18})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();

          // Draw Traveling Neural Signals (Tapered batched segments on mobile, zero gradient churn)
          if (progress > 0.14 && iSignals.length > 0) {
            ctx.lineCap = 'round';
            if (isMobileIntro) {
              // Outer faint tail pass
              ctx.beginPath();
              for (let s = 0; s < iSignals.length; s++) {
                const sig = iSignals[s];
                sig.t += dt * sig.speed;
                if (sig.t >= 1) {
                  sig.t -= 1;
                  sig.edgeIdx = (sig.edgeIdx + 3) % iEdges.length;
                }
                const e = iEdges[sig.edgeIdx];
                if (!e) continue;
                const na = sig.dir > 0 ? iNodes[e.a] : iNodes[e.b];
                const nb = sig.dir > 0 ? iNodes[e.b] : iNodes[e.a];
                const tTail = sig.t > 0.16 ? sig.t - 0.16 : 0;
                const tMid = sig.t > 0.07 ? sig.t - 0.07 : 0;
                ctx.moveTo(na.x + (nb.x - na.x) * tTail, na.y + (nb.y - na.y) * tTail);
                ctx.lineTo(na.x + (nb.x - na.x) * tMid, na.y + (nb.y - na.y) * tMid);
              }
              ctx.strokeStyle = 'rgba(184, 142, 53, 0.34)';
              ctx.lineWidth = 1.3;
              ctx.stroke();

              // Bright leading tail pass
              ctx.beginPath();
              for (let s = 0; s < iSignals.length; s++) {
                const sig = iSignals[s];
                const e = iEdges[sig.edgeIdx];
                if (!e) continue;
                const na = sig.dir > 0 ? iNodes[e.a] : iNodes[e.b];
                const nb = sig.dir > 0 ? iNodes[e.b] : iNodes[e.a];
                const tMid = sig.t > 0.07 ? sig.t - 0.07 : 0;
                ctx.moveTo(na.x + (nb.x - na.x) * tMid, na.y + (nb.y - na.y) * tMid);
                ctx.lineTo(na.x + (nb.x - na.x) * sig.t, na.y + (nb.y - na.y) * sig.t);
              }
              ctx.strokeStyle = 'rgba(216, 178, 92, 0.85)';
              ctx.lineWidth = 1.6;
              ctx.stroke();

              // Signal head dots pass
              ctx.beginPath();
              for (let s = 0; s < iSignals.length; s++) {
                const sig = iSignals[s];
                const e = iEdges[sig.edgeIdx];
                if (!e) continue;
                const na = sig.dir > 0 ? iNodes[e.a] : iNodes[e.b];
                const nb = sig.dir > 0 ? iNodes[e.b] : iNodes[e.a];
                const sx = na.x + (nb.x - na.x) * sig.t;
                const sy = na.y + (nb.y - na.y) * sig.t;
                ctx.moveTo(sx + 1.9, sy);
                ctx.arc(sx, sy, 1.9, 0, Math.PI * 2);
              }
              ctx.fillStyle = '#F5EDD8';
              ctx.fill();
            } else {
              for (let s = 0; s < iSignals.length; s++) {
                const sig = iSignals[s];
                sig.t += dt * sig.speed;
                if (sig.t >= 1) {
                  sig.t -= 1;
                  sig.edgeIdx = (sig.edgeIdx + 3) % iEdges.length;
                }
                const e = iEdges[sig.edgeIdx];
                if (!e) continue;
                const na = sig.dir > 0 ? iNodes[e.a] : iNodes[e.b];
                const nb = sig.dir > 0 ? iNodes[e.b] : iNodes[e.a];
                const sx = na.x + (nb.x - na.x) * sig.t;
                const sy = na.y + (nb.y - na.y) * sig.t;
                const tTail = sig.t > 0.18 ? sig.t - 0.18 : 0;
                const tx = na.x + (nb.x - na.x) * tTail;
                const ty = na.y + (nb.y - na.y) * tTail;

                const g = ctx.createLinearGradient(tx, ty, sx, sy);
                g.addColorStop(0, 'rgba(184, 142, 53, 0)');
                g.addColorStop(1, 'rgba(216, 178, 92, 0.85)');
                ctx.beginPath();
                ctx.moveTo(tx, ty);
                ctx.lineTo(sx, sy);
                ctx.strokeStyle = g;
                ctx.lineWidth = 1.6;
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(sx, sy, 2.0, 0, Math.PI * 2);
                ctx.fillStyle = '#F5EDD8';
                ctx.fill();
              }
            }
          }

          // Draw Neural Nodes (Batched unlit dots + pre-rendered glow sprite for lit nodes)
          const peakBoost = progress >= 0.9 ? 1.2 : 0;
          const unlitAlpha = 0.24 * Math.min(1, progress * 3);

          ctx.beginPath();
          for (let i = 0; i < iNodes.length; i++) {
            const n = iNodes[i];
            if (progress >= n.activateAt) continue;
            ctx.moveTo(n.x + n.r, n.y);
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          }
          ctx.fillStyle = `rgba(249, 247, 242, ${unlitAlpha})`;
          ctx.fill();

          for (let i = 0; i < iNodes.length; i++) {
            const n = iNodes[i];
            if (progress < n.activateAt) continue;
            const pulse = 0.8 + Math.sin(elapsed * 2.4 + n.phase) * 0.2;
            const hr = n.r * ((isMobileIntro ? 2.8 : 3.4) + peakBoost);

            ctx.globalAlpha = pulse;
            ctx.drawImage(glowSprite, n.x - hr, n.y - hr, hr * 2, hr * 2);
            ctx.globalAlpha = 1;

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r * 1.15, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(232, 197, 110, ${0.88 * pulse})`;
            ctx.fill();
          }
        }

        if (progress >= 1 && elapsed >= totalDuration + 0.22) {
          teardown();
          return;
        }

        introRaf = requestAnimationFrame(stepIntro);
      };

      introRaf = requestAnimationFrame(stepIntro);
    }
