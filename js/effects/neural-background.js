import { prefersReduced, isCoarsePointer } from '../config/constants.js';
import { runtime } from '../core/state.js';

    /* =========================================================================
       TRANSPARENT, SCROLL-SYNCED ATMOSPHERIC NEURAL MESH (CALM, NO PULSES)
       ========================================================================= */
    const meshCanvas = document.getElementById('globalNeuralCanvas');

    const meshCtx = meshCanvas ? meshCanvas.getContext('2d') : null;

    export const meshEnabled = true;

    let meshW = 0;

    let meshH = 0;

    let meshDpr = 1;

    let meshNodes = [];

    export let meshRafId = null;

    let lastMeshTs = 0;

    let meshClock = 0;

    export const pointer = { x: -9999, y: -9999, active: false };

    function initMeshNodes() {
      const mobile = meshW < 640 || isCoarsePointer;
      const count = mobile
        ? Math.max(22, Math.min(28, Math.round((meshW * meshH) / 14500)))
        : Math.max(42, Math.min(58, Math.round((meshW * meshH) / 22500)));

      meshNodes = [];
      for (let i = 0; i < count; i++) {
        const gold = i % 5 === 0;
        const speed = mobile ? 4.5 : 6.2;
        const angle = Math.random() * Math.PI * 2;
        meshNodes.push({
          x: Math.random() * meshW,
          y: Math.random() * meshH,
          vx: Math.cos(angle) * (0.35 + Math.random() * 0.65) * speed,
          vy: Math.sin(angle) * (0.35 + Math.random() * 0.65) * speed,
          r: gold ? 2.1 + Math.random() * 0.7 : 1.3 + Math.random() * 1.1,
          gold,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    export function resizeMeshCanvas() {
      if (!meshCanvas || !meshCtx) return;
      meshW = window.innerWidth;
      meshH = window.innerHeight;
      meshDpr = Math.min(window.devicePixelRatio || 1, 2);
      meshCanvas.width = Math.round(meshW * meshDpr);
      meshCanvas.height = Math.round(meshH * meshDpr);
      meshCtx.setTransform(meshDpr, 0, 0, meshDpr, 0, 0);
      initMeshNodes();
      drawMesh(0);
    }

    export function drawMesh(dt = 0) {
      if (!meshCtx || meshW <= 0 || meshH <= 0) return;
      meshCtx.clearRect(0, 0, meshW, meshH);
      if (!meshEnabled) return;

      const mobile = meshW < 640 || isCoarsePointer;
      const maxDist = mobile ? 132 : 168;
      const maxDistSq = maxDist * maxDist;
      const pad = 28;
      const wrapH = meshH + pad * 2;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      const screenCoords = new Array(meshNodes.length);
      for (let i = 0; i < meshNodes.length; i++) {
        const n = meshNodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -pad) n.x += meshW + pad * 2;
        else if (n.x > meshW + pad) n.x -= meshW + pad * 2;

        let sy = ((n.y - scrollY + pad) % wrapH + wrapH) % wrapH - pad;
        screenCoords[i] = { x: n.x, y: sy };
      }

      meshCtx.lineWidth = 0.85;
      for (let i = 0; i < meshNodes.length; i++) {
        const a = meshNodes[i];
        const pa = screenCoords[i];
        for (let j = i + 1; j < meshNodes.length; j++) {
          const b = meshNodes[j];
          const pb = screenCoords[j];
          const dx = pa.x - pb.x;
          const dy = pa.y - pb.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > maxDistSq) continue;

          const falloff = 1 - Math.sqrt(dSq) / maxDist;
          const isGoldEdge = a.gold || b.gold;
          const alpha = falloff * (isGoldEdge ? 0.115 : 0.068);
          meshCtx.beginPath();
          meshCtx.moveTo(pa.x, pa.y);
          meshCtx.lineTo(pb.x, pb.y);
          meshCtx.strokeStyle = isGoldEdge
            ? `rgba(184, 142, 53, ${alpha})`
            : `rgba(21, 20, 18, ${alpha})`;
          meshCtx.stroke();
        }
      }

      if (!mobile && pointer.active) {
        const pDist = 148;
        const pDistSq = pDist * pDist;
        for (let i = 0; i < meshNodes.length; i++) {
          const p = screenCoords[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > pDistSq) continue;
          const alpha = (1 - Math.sqrt(dSq) / pDist) * 0.14;
          meshCtx.beginPath();
          meshCtx.moveTo(p.x, p.y);
          meshCtx.lineTo(pointer.x, pointer.y);
          meshCtx.strokeStyle = `rgba(184, 142, 53, ${alpha})`;
          meshCtx.stroke();
        }
      }

      for (let i = 0; i < meshNodes.length; i++) {
        const n = meshNodes[i];
        const p = screenCoords[i];
        const pulse = 0.85 + Math.sin(meshClock * 0.9 + n.phase) * 0.15;

        if (n.gold) {
          meshCtx.beginPath();
          meshCtx.arc(p.x, p.y, n.r * 2.5, 0, Math.PI * 2);
          meshCtx.fillStyle = `rgba(184, 142, 53, ${0.065 * pulse})`;
          meshCtx.fill();
        }

        meshCtx.beginPath();
        meshCtx.arc(p.x, p.y, n.r, 0, Math.PI * 2);
        meshCtx.fillStyle = n.gold
          ? `rgba(184, 142, 53, ${0.34 * pulse})`
          : `rgba(21, 20, 18, ${0.18 * pulse})`;
        meshCtx.fill();
      }
    }

    function animateMesh(now) {
      meshRafId = null;
      if (document.hidden || !meshEnabled || prefersReduced) return;
      if (!lastMeshTs) lastMeshTs = now;
      const dt = Math.min((now - lastMeshTs) / 1000, 0.05);
      lastMeshTs = now;

      meshClock += dt;
      drawMesh(dt);
      meshRafId = requestAnimationFrame(animateMesh);
    }

    export function syncMeshLoop() {
      const shouldRun = !document.hidden && !runtime.introActive && meshEnabled && !prefersReduced;
      if (shouldRun && !meshRafId) {
        lastMeshTs = 0;
        meshRafId = requestAnimationFrame(animateMesh);
      } else if (!shouldRun && meshRafId) {
        cancelAnimationFrame(meshRafId);
        meshRafId = null;
      }
      if (!shouldRun && !runtime.introActive) {
        drawMesh(0);
      }
    }
