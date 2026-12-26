    /* =========================================================================
       5. GLOBAL INTERACTIVE NEURAL FIELD CANVAS
       ========================================================================= */
    const meshCanvas = document.getElementById('globalNeuralCanvas');
    const meshCtx = meshCanvas?.getContext('2d') || null;
    let meshNodes = [];
    let meshPulses = [];
    let meshEnabled = !prefersReduced;
    let meshRafId = null;
    const pointer = { x: null, y: null };

    function initMeshNodes(w, h) {
      const mobile = w < 640 || isCoarsePointer;
      const count = mobile ? 22 : Math.min(54, Math.max(30, Math.floor((w * h) / 28000)));
      meshNodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * (mobile ? 0.16 : 0.24),
        vy: (Math.random() - 0.5) * (mobile ? 0.16 : 0.24),
        r: 1.4 + Math.random() * 2.1,
        alpha: 0.22 + Math.random() * 0.35,
        gold: idx % 5 === 0,
      }));
    }

    function resizeMeshCanvas() {
      if (!meshCtx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      meshCanvas.width = w * dpr;
      meshCanvas.height = h * dpr;
      meshCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initMeshNodes(w, h);
      drawMeshFrame(w, h, false);
    }

    function drawMeshFrame(w, h, step) {
      if (!meshCtx) return;
      meshCtx.clearRect(0, 0, w, h);
      const maxDist = w < 640 ? 115 : 155;

      // Update nodes
      if (step) {
        for (const n of meshNodes) {
          n.x += n.vx * step;
          n.y += n.vy * step;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          if (pointer.x !== null && !isCoarsePointer) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 24 && d < 160) {
              n.x += (dx / d) * 0.18 * step;
              n.y += (dy / d) * 0.18 * step;
            }
          }
        }
      }

      // Draw connecting lines
      for (let i = 0; i < meshNodes.length; i++) {
        const a = meshNodes[i];
        for (let j = i + 1; j < meshNodes.length; j++) {
          const b = meshNodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const ratio = 1 - d / maxDist;
            const nearPointer =
              pointer.x !== null &&
              Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) < 140;
            meshCtx.beginPath();
            meshCtx.moveTo(a.x, a.y);
            meshCtx.lineTo(b.x, b.y);
            meshCtx.strokeStyle =
              nearPointer || (a.gold && b.gold)
                ? `rgba(184, 142, 53, ${ratio * 0.34})`
                : `rgba(21, 20, 18, ${ratio * 0.085})`;
            meshCtx.lineWidth = nearPointer ? 1.15 : 0.75;
            meshCtx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of meshNodes) {
        const nearPointer = pointer.x !== null && Math.hypot(n.x - pointer.x, n.y - pointer.y) < 130;
        meshCtx.beginPath();
        meshCtx.arc(n.x, n.y, nearPointer ? n.r + 1 : n.r, 0, Math.PI * 2);
        meshCtx.fillStyle = n.gold || nearPointer ? `rgba(184, 142, 53, ${Math.min(0.75, n.alpha + 0.25)})` : `rgba(21, 20, 18, ${n.alpha * 0.65})`;
        meshCtx.fill();
      }

      // Subtle click ripple pulses
      for (let i = meshPulses.length - 1; i >= 0; i--) {
        const p = meshPulses[i];
        if (step) {
          p.r += 2.2 * step;
          p.a *= Math.pow(0.94, step);
        }
        if (p.a < 0.015) {
          meshPulses.splice(i, 1);
          continue;
        }
        meshCtx.beginPath();
        meshCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        meshCtx.strokeStyle = `rgba(184, 142, 53, ${p.a})`;
        meshCtx.lineWidth = 1.2;
        meshCtx.stroke();
      }
    }

    // Elapsed time in 60 Hz frames, capped so a stalled tab does not jump
    const frames = (now, last) => (last ? Math.min(now - last, 50) / (1000 / 60) : 1);
    let meshLast = 0;
    let orbitLast = 0;

    function animateMesh(now) {
      if (!meshEnabled || document.hidden) {
        meshRafId = null;
        return;
      }
      drawMeshFrame(window.innerWidth, window.innerHeight, frames(now, meshLast));
      meshLast = now;
      meshRafId = requestAnimationFrame(animateMesh);
    }

    function syncMeshLoop() {
      const btn = document.getElementById('toggleMeshBtn');
      if (btn) {
        btn.setAttribute('aria-pressed', String(meshEnabled));
        btn.textContent = meshEnabled ? 'Field: On' : 'Field: Static';
      }
      if (meshEnabled && !document.hidden && meshCtx) {
        if (!meshRafId) meshRafId = requestAnimationFrame(animateMesh);
      } else if (meshRafId) {
        cancelAnimationFrame(meshRafId);
        meshRafId = null;
      }
      if (!meshRafId) meshLast = 0;
    }

    /* =========================================================================
       6. ORBITAL EXPLORATION CANVAS (SECTION 07)
       ========================================================================= */
    const orbitCanvas = document.getElementById('orbitCanvas');
    const orbitCtx = orbitCanvas?.getContext('2d') || null;
    let orbitRafId = null;
    let orbitVisible = false;
    let orbitHoverId = null;
    const planetCoords = {};
    const orbitAngles = new Map(); // runtime state; SITE_CONTENT stays unchanged

    function resizeOrbitCanvas() {
      if (!orbitCtx) return;
      const parent = orbitCanvas.parentElement;
      if (!parent || parent.offsetWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      orbitCanvas.width = w * dpr;
      orbitCanvas.height = h * dpr;
      orbitCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawOrbitFrame(w, h, false);
    }

    function drawOrbitFrame(w, h, step) {
      if (!orbitCtx) return;
      Object.keys(planetCoords).forEach((id) => delete planetCoords[id]);
      orbitCtx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const maxRx = Math.min(w * 0.4, 210);
      const maxRy = Math.min(h * 0.38, 128);
      const ringScales = { 1: 0.62, 2: 1.0 };

      // Draw elliptical orbit paths
      [0.62, 1.0].forEach((s) => {
        orbitCtx.beginPath();
        orbitCtx.ellipse(cx, cy, maxRx * s, maxRy * s, 0, 0, Math.PI * 2);
        orbitCtx.strokeStyle = 'rgba(21, 20, 18, 0.14)';
        orbitCtx.lineWidth = 1;
        orbitCtx.setLineDash([3, 4]);
        orbitCtx.stroke();
        orbitCtx.setLineDash([]);
      });

      // Central core hub
      orbitCtx.beginPath();
      orbitCtx.arc(cx, cy, 28, 0, Math.PI * 2);
      orbitCtx.fillStyle = '#151412';
      orbitCtx.fill();
      orbitCtx.strokeStyle = '#B88E35';
      orbitCtx.lineWidth = 1.8;
      orbitCtx.stroke();

      orbitCtx.font = '700 9.5px "Space Mono", monospace';
      orbitCtx.textAlign = 'center';
      orbitCtx.textBaseline = 'middle';
      orbitCtx.fillStyle = '#F9F7F2';
      orbitCtx.fillText('AI+SYS', cx, cy);

      const shouldMove = step && !state.orbitPaused && !prefersReduced && !orbitHoverId;
      const coordsThisFrame = {};

      SITE_CONTENT.exploring.forEach((t) => {
        const angle = (orbitAngles.get(t.id) ?? t.angle ?? 0) + (shouldMove ? (t.speed || 0) * step : 0);
        orbitAngles.set(t.id, angle);
        const rx = maxRx * (ringScales[t.ring] || 1);
        const ry = maxRy * (ringScales[t.ring] || 1);
        coordsThisFrame[t.id] = { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
      });

      const activeExploreObj = SITE_CONTENT.exploring.find((t) => t.id === state.activeExploreId);
      const relatedSet = new Set((activeExploreObj && activeExploreObj.relatedIds) || []);
      if (activeExploreObj && coordsThisFrame[activeExploreObj.id]) {
        const pA = coordsThisFrame[activeExploreObj.id];
        relatedSet.forEach((rid) => {
          const pB = coordsThisFrame[rid];
          if (!pB) return;
          orbitCtx.beginPath();
          orbitCtx.moveTo(pA.x, pA.y);
          orbitCtx.lineTo(pB.x, pB.y);
          orbitCtx.strokeStyle = 'rgba(184, 142, 53, 0.45)';
          orbitCtx.lineWidth = 1.25;
          orbitCtx.setLineDash([4, 4]);
          orbitCtx.stroke();
          orbitCtx.setLineDash([]);
        });
      }

      SITE_CONTENT.exploring.forEach((t) => {
        const { x: px, y: py } = coordsThisFrame[t.id];
        const isActive = t.id === state.activeExploreId;
        const isRelated = relatedSet.has(t.id);
        const isHover = t.id === orbitHoverId;
        const radius = isActive ? 13 : isHover ? 11 : isRelated ? 10 : 9;

        planetCoords[t.id] = { x: px, y: py, r: radius + 16 };

        if (isActive) {
          orbitCtx.beginPath();
          orbitCtx.moveTo(cx, cy);
          orbitCtx.lineTo(px, py);
          orbitCtx.strokeStyle = 'rgba(184, 142, 53, 0.55)';
          orbitCtx.lineWidth = 1.2;
          orbitCtx.setLineDash([3, 3]);
          orbitCtx.stroke();
          orbitCtx.setLineDash([]);

          orbitCtx.beginPath();
          orbitCtx.arc(px, py, radius + 6, 0, Math.PI * 2);
          orbitCtx.strokeStyle = 'rgba(184, 142, 53, 0.45)';
          orbitCtx.lineWidth = 1.2;
          orbitCtx.stroke();
        }

        orbitCtx.beginPath();
        orbitCtx.arc(px, py, radius, 0, Math.PI * 2);
        orbitCtx.fillStyle = isActive ? '#B88E35' : isRelated ? '#F5EDD8' : isHover ? '#151412' : '#FFFFFF';
        orbitCtx.fill();
        orbitCtx.strokeStyle = isRelated ? '#B88E35' : '#151412';
        orbitCtx.lineWidth = 1.5;
        orbitCtx.stroke();

        orbitCtx.font = isActive ? '700 10.5px "Space Mono", monospace' : '400 10px "Space Mono", monospace';
        const textW = orbitCtx.measureText((t.short || t.id)).width + 14;
        const labelY = py - radius - 14;
        orbitCtx.fillStyle = isActive ? '#151412' : 'rgba(255, 255, 255, 0.94)';
        orbitCtx.fillRect(px - textW / 2, labelY - 9, textW, 18);
        orbitCtx.strokeStyle = isActive || isRelated ? '#B88E35' : '#DCD5C7';
        orbitCtx.lineWidth = 1;
        orbitCtx.strokeRect(px - textW / 2, labelY - 9, textW, 18);

        orbitCtx.fillStyle = isActive ? '#F9F7F2' : '#151412';
        orbitCtx.fillText((t.short || t.id), px, labelY + 0.5);
      });
    }

    function animateOrbit(now) {
      if (state.exploreMode !== 'orbit' || state.orbitPaused || prefersReduced || !orbitVisible || document.hidden) {
        orbitRafId = null;
        return;
      }
      const rect = orbitCanvas.parentElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) drawOrbitFrame(rect.width, rect.height, frames(now, orbitLast));
      orbitLast = now;
      orbitRafId = requestAnimationFrame(animateOrbit);
    }

    function syncOrbitLoop() {
      const shouldRun = state.exploreMode === 'orbit' && !state.orbitPaused && !prefersReduced && orbitVisible && !document.hidden;
      if (shouldRun) {
        if (!orbitRafId) orbitRafId = requestAnimationFrame(animateOrbit);
      } else if (orbitRafId) {
        cancelAnimationFrame(orbitRafId);
        orbitRafId = null;
      }
      if (!orbitRafId) orbitLast = 0;
    }

    function hitTestOrbit(clientX, clientY) {
      if (!orbitCanvas) return null;
      const rect = orbitCanvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (const id of Object.keys(planetCoords)) {
        const p = planetCoords[id];
        if (Math.hypot(x - p.x, y - p.y) <= p.r) return id;
      }
      return null;
    }

