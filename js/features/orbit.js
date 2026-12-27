import { SITE_CONTENT } from '../data/content.js';
import { state, runtime } from '../core/state.js';
import { prefersReduced } from '../config/constants.js';

    /* =========================================================================
       03 · 3D TWO-RING SOLAR-SYSTEM ORBIT + AI+SYS ACTIVATION + INSPECTOR
       ========================================================================= */
    export const orbitCanvas = document.getElementById('orbitCanvas');

    const orbitCtx = orbitCanvas ? orbitCanvas.getContext('2d') : null;

    let orbitW = 0;

    let orbitH = 0;

    let orbitDpr = 1;

    let orbitVisible = false;

    export let orbitRafId = null;

    let lastOrbitTs = 0;

    let orbitClock = 0;

    let orbitAngle = 0.35;

    let orbitTopics = [];

    let orbitTools = [];

    let orbitParticles = [];

    let orbitPulses = [];

    let orbitArrivalGlows = new Map();

    let orbitHitTargets = [];

    let orbitSystemWave = {
      active: false,
      elapsed: 0,
      duration: 3.45,
      topicTriggered: new Set(),
      toolsTriggered: new Set(),
    };

    export function initOrbitModel() {
      const topics = SITE_CONTENT.exploring;
      const sector = (Math.PI * 2) / topics.length;
      orbitTopics = [];
      orbitTools = [];

      topics.forEach((topic, tIdx) => {
        const baseAngle = -Math.PI / 2 + tIdx * sector;
        orbitTopics.push({
          id: topic.id,
          key: `topic:${topic.id}`,
          label: topic.label,
          short: topic.short,
          baseAngle,
          phase: tIdx * 1.4,
        });

        const count = topic.tools.length;
        const span = sector * 0.72;
        topic.tools.forEach((tool, idx) => {
          const offset = count === 1 ? 0 : -span / 2 + (span * idx) / (count - 1);
          orbitTools.push({
            id: `${topic.id}::${tool.name}`,
            key: `tool:${topic.id}::${tool.name}`,
            topicId: topic.id,
            name: tool.name,
            short: tool.short || tool.name,
            baseAngle: baseAngle + offset,
            phase: tIdx * 1.7 + idx * 0.9,
          });
        });
      });

      orbitParticles = [];
      for (let i = 0; i < 18; i++) {
        orbitParticles.push({
          ring: i % 2 === 0 ? 'outer' : 'inner',
          angle: (Math.PI * 2 * i) / 18 + (i % 3) * 0.17,
          // All orbital particles follow a consistent clockwise velocity
          speed: i % 2 === 0 ? 0.048 : 0.068,
          size: i % 3 === 0 ? 1.55 : 1.15,
          alpha: 0.18 + (i % 4) * 0.05,
        });
      }
    }

    function getOrbitMetrics(w, h) {
      const compact = w < 460;
      const cx = w * 0.5;
      const cy = h * (compact ? 0.52 : 0.51);
      // Balanced radii & gentler tilt so both rings stay open, dimensional, and never recessed behind the core
      const outerR = Math.min(w * (compact ? 0.415 : 0.41), h * (compact ? 0.45 : 0.49));
      const innerR = outerR * (compact ? 0.56 : 0.54);
      const elev = compact ? 0.78 : 0.72; // ~45deg mobile / ~41deg desktop for clear open readability
      const roll = compact ? -0.07 : -0.09; // subtle architectural diagonal tilt
      const camDist = outerR * (compact ? 5.4 : 5.8); // restrained foreshortening without distortion
      return {
        compact,
        cx,
        cy,
        outerR,
        innerR,
        elev,
        sinE: Math.sin(elev),
        cosE: Math.cos(elev),
        sinR: Math.sin(roll),
        cosR: Math.cos(roll),
        camDist,
        baseCoreR: compact ? 16 : 21,
        coreHitR: compact ? 20 : 26,
      };
    }

    // Viewer-accurate 3D projection:
    // +X = right, +Y = down on screen, +Z = toward viewer (front/bottom of tilted ring)
    // Increasing angle moves Right (0) -> Bottom/Front (pi/2) -> Left (pi) -> Top/Back (3pi/2) = CLOCKWISE
    function projectOrbitPoint(px, pyPlane, m) {
      const syUnrolled = pyPlane * m.sinE;
      const depth = pyPlane * m.cosE;
      const rx = px * m.cosR - syUnrolled * m.sinR;
      const ry = px * m.sinR + syUnrolled * m.cosR;
      const scale = m.camDist / Math.max(120, m.camDist - depth);
      return {
        x: m.cx + rx * scale,
        y: m.cy + ry * scale,
        z: depth,
        scale,
      };
    }

    function getOrbitRingPoint(radius, angle, m) {
      const px = Math.cos(angle) * radius;
      const pyPlane = Math.sin(angle) * radius;
      return projectOrbitPoint(px, pyPlane, m);
    }

    function spawnDirectionalPulse(fromKey, toKey, delaySec = 0, durationSec = 0.68, isSystem = false) {
      if (prefersReduced) return;
      orbitPulses.push({
        fromKey,
        toKey,
        elapsed: -delaySec,
        duration: durationSec,
        isSystem,
        originBurst: true,
      });
    }

    export function triggerToolToTopicPulse(topicId, toolName) {
      orbitSystemWave.active = false;
      orbitPulses = [];
      spawnDirectionalPulse(`tool:${topicId}::${toolName}`, `topic:${topicId}`, 0, 0.68, false);
    }

    export function triggerTopicToToolsPulses(topicId) {
      orbitSystemWave.active = false;
      orbitPulses = [];
      const tools = orbitTools.filter((t) => t.topicId === topicId);
      tools.forEach((tool, idx) => {
        spawnDirectionalPulse(`topic:${topicId}`, tool.key, idx * 0.055, 0.72, false);
      });
    }

    export function triggerFullSystemActivation() {
      orbitPulses = [];
      orbitArrivalGlows.clear();
      orbitSystemWave = {
        active: !prefersReduced,
        elapsed: 0,
        duration: 3.45,
        topicTriggered: new Set(),
        toolsTriggered: new Set(),
      };
      if (prefersReduced) {
        orbitArrivalGlows.set('core:ai-sys', 1);
        orbitTopics.forEach((t) => orbitArrivalGlows.set(t.key, 0.9));
        orbitTools.forEach((t) => orbitArrivalGlows.set(t.key, 0.85));
      } else {
        orbitArrivalGlows.set('core:ai-sys', 1);
      }
    }

    function drawProjectedRingHalf(radius, m, isFront, strokeStyle, lineWidth, dashed) {
      const steps = 72;
      orbitCtx.save();
      orbitCtx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const a = (Math.PI * 2 * i) / steps;
        const p = getOrbitRingPoint(radius, a, m);
        const match = isFront ? p.z >= 0 : p.z < 0;
        if (match) {
          if (!started) {
            orbitCtx.moveTo(p.x, p.y);
            started = true;
          } else {
            orbitCtx.lineTo(p.x, p.y);
          }
        } else {
          started = false;
        }
      }
      orbitCtx.strokeStyle = strokeStyle;
      orbitCtx.lineWidth = lineWidth;
      if (dashed) orbitCtx.setLineDash(dashed);
      orbitCtx.stroke();
      orbitCtx.restore();
    }

    function resolveLabelCollisions(labels, w, h, compact) {
      const padX = compact ? 8 : 10;
      const topLimit = compact ? 26 : 30;
      const bottomLimit = h - (compact ? 24 : 14);

      labels.forEach((lbl) => {
        lbl.w = lbl.textW + lbl.padH * 2;
        lbl.h = compact ? 19 : 21;
        lbl.x = Math.max(padX + lbl.w / 2, Math.min(w - padX - lbl.w / 2, lbl.x));
        lbl.y = Math.max(topLimit + lbl.h / 2, Math.min(bottomLimit - lbl.h / 2, lbl.y));
      });

      for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < labels.length; i++) {
          for (let j = i + 1; j < labels.length; j++) {
            const a = labels[i];
            const b = labels[j];
            const dx = Math.abs(a.x - b.x);
            const dy = Math.abs(a.y - b.y);
            const minX = (a.w + b.w) / 2 + 4;
            const minY = (a.h + b.h) / 2 + 3;
            if (dx < minX && dy < minY) {
              const push = (minY - dy) / 2 + 1;
              if (a.y <= b.y) {
                a.y -= push;
                b.y += push;
              } else {
                a.y += push;
                b.y -= push;
              }
              a.y = Math.max(topLimit + a.h / 2, Math.min(bottomLimit - a.h / 2, a.y));
              b.y = Math.max(topLimit + b.h / 2, Math.min(bottomLimit - b.h / 2, b.y));
            }
          }
        }
      }
    }

    function drawOrbitPill(lbl) {
      const x = lbl.x - lbl.w / 2;
      const y = lbl.y - lbl.h / 2;
      const r = 4;

      orbitCtx.save();
      orbitCtx.globalAlpha = lbl.alpha;
      orbitCtx.beginPath();
      orbitCtx.moveTo(x + r, y);
      orbitCtx.lineTo(x + lbl.w - r, y);
      orbitCtx.quadraticCurveTo(x + lbl.w, y, x + lbl.w, y + r);
      orbitCtx.lineTo(x + lbl.w, y + lbl.h - r);
      orbitCtx.quadraticCurveTo(x + lbl.w, y + lbl.h, x + lbl.w - r, y + lbl.h);
      orbitCtx.lineTo(x + r, y + lbl.h);
      orbitCtx.quadraticCurveTo(x, y + lbl.h, x, y + lbl.h - r);
      orbitCtx.lineTo(x, y + r);
      orbitCtx.quadraticCurveTo(x, y, x + r, y);
      orbitCtx.closePath();

      orbitCtx.fillStyle = lbl.bg;
      orbitCtx.fill();
      orbitCtx.strokeStyle = lbl.border;
      orbitCtx.lineWidth = lbl.strong ? 1.25 : 0.9;
      orbitCtx.stroke();

      orbitCtx.font = lbl.font;
      orbitCtx.fillStyle = lbl.color;
      orbitCtx.textAlign = 'center';
      orbitCtx.textBaseline = 'middle';
      orbitCtx.fillText(lbl.text, lbl.x, lbl.y + 0.5);
      orbitCtx.restore();

      lbl.rect = { x, y, w: lbl.w, h: lbl.h };
    }

    export function drawOrbit(dt = 0) {
      if (!orbitCtx || orbitW <= 0 || orbitH <= 0) return;

      const m = getOrbitMetrics(orbitW, orbitH);
      orbitCtx.clearRect(0, 0, orbitW, orbitH);

      // Update arrival glow decays
      orbitArrivalGlows.forEach((val, key) => {
        const next = val - dt * 1.15;
        if (next <= 0.01) orbitArrivalGlows.delete(key);
        else orbitArrivalGlows.set(key, next);
      });

      // Update AI + SYS Full-Network Activation sequence
      let systemHoldIntensity = 0;
      if (orbitSystemWave.active) {
        orbitSystemWave.elapsed += dt;
        const t = orbitSystemWave.elapsed;
        if (t < 0.7) {
          orbitTopics.forEach((topic, idx) => {
            if (t >= idx * 0.08 && !orbitSystemWave.topicTriggered.has(topic.id)) {
              orbitSystemWave.topicTriggered.add(topic.id);
              spawnDirectionalPulse('core:ai-sys', topic.key, 0, 0.52, true);
            }
          });
        }
        if (t >= 0.42 && t < 1.55) {
          orbitTopics.forEach((topic, tIdx) => {
            if (t >= 0.42 + tIdx * 0.09 && !orbitSystemWave.toolsTriggered.has(topic.id)) {
              orbitSystemWave.toolsTriggered.add(topic.id);
              orbitTools
                .filter((tl) => tl.topicId === topic.id)
                .forEach((tl, j) => {
                  spawnDirectionalPulse(topic.key, tl.key, j * 0.035, 0.58, true);
                });
            }
          });
        }
        if (t >= 1.1 && t < 2.25) {
          systemHoldIntensity = Math.min(1, (t - 1.1) / 0.35);
        } else if (t >= 2.25 && t < orbitSystemWave.duration) {
          systemHoldIntensity = Math.max(0, 1 - (t - 2.25) / (orbitSystemWave.duration - 2.25));
        } else if (t >= orbitSystemWave.duration) {
          orbitSystemWave.active = false;
          systemHoldIntensity = 0;
        }
      } else if (state.orbitSelectionKind === 'core' && (state.orbitPaused || prefersReduced)) {
        systemHoldIntensity = 0.75;
      }

      // Compute exact 3D-projected positions for core, inner topics, and outer tools
      const posMap = new Map();
      const corePos = projectOrbitPoint(0, 0, m);
      posMap.set('core:ai-sys', { ...corePos, r3: 0, angle: 0 });

      const topicPosList = orbitTopics.map((topic) => {
        const a = topic.baseAngle + orbitAngle;
        const p = getOrbitRingPoint(m.innerR, a, m);
        const item = { ...topic, ...p, angle: a, r3: m.innerR };
        posMap.set(topic.key, item);
        return item;
      });

      const toolPosList = orbitTools.map((tool) => {
        const a = tool.baseAngle + orbitAngle;
        const p = getOrbitRingPoint(m.outerR, a, m);
        const item = { ...tool, ...p, angle: a, r3: m.outerR };
        posMap.set(tool.key, item);
        return item;
      });

      const isCoreMode = state.orbitSelectionKind === 'core';
      const activeTopicId = state.activeExploreId;
      const activeToolKey = `tool:${state.activeExploreId}::${state.activeToolName}`;

      const drawConnector = (a, b, highlighted, strong, isFrontPass) => {
        const midZ = (a.z + b.z) * 0.5;
        if (isFrontPass ? midZ < 0 : midZ >= 0) return;
        orbitCtx.save();
        orbitCtx.beginPath();
        orbitCtx.moveTo(a.x, a.y);
        orbitCtx.lineTo(b.x, b.y);
        if (strong) {
          orbitCtx.strokeStyle = `rgba(184, 142, 53, ${0.62 + systemHoldIntensity * 0.28})`;
          orbitCtx.lineWidth = 1.6;
        } else if (highlighted) {
          orbitCtx.strokeStyle = 'rgba(184, 142, 53, 0.44)';
          orbitCtx.lineWidth = 1.25;
        } else {
          orbitCtx.strokeStyle = isFrontPass ? 'rgba(21, 20, 18, 0.14)' : 'rgba(21, 20, 18, 0.095)';
          orbitCtx.lineWidth = 0.85;
        }
        orbitCtx.stroke();
        orbitCtx.restore();
      };

      const drawParticlesPass = (isFrontPass) => {
        orbitParticles.forEach((pt) => {
          const r = pt.ring === 'outer' ? m.outerR : m.innerR;
          const a = pt.angle + orbitClock * pt.speed;
          const p = getOrbitRingPoint(r, a, m);
          if (isFrontPass ? p.z < 0 : p.z >= 0) return;
          orbitCtx.save();
          orbitCtx.beginPath();
          orbitCtx.arc(p.x, p.y, pt.size * p.scale, 0, Math.PI * 2);
          orbitCtx.fillStyle = `rgba(184, 142, 53, ${pt.alpha * (isFrontPass ? 1.15 : 0.65)})`;
          orbitCtx.fill();
          orbitCtx.restore();
        });
      };

      const drawNodesPass = (isFrontPass) => {
        toolPosList.forEach((tool) => {
          if (isFrontPass ? tool.z < 0 : tool.z >= 0) return;
          const inActiveTopic = !isCoreMode && tool.topicId === activeTopicId;
          const isSelected = state.orbitSelectionKind === 'tool' && tool.key === activeToolKey;
          const isHovered = runtime.orbitHoverKey === tool.key;
          const arrival = orbitArrivalGlows.get(tool.key) || 0;
          const sysGlow = isCoreMode ? systemHoldIntensity : 0;
          const depthRatio = (tool.z / (m.outerR * m.cosE || 1) + 1) * 0.5;
          // Higher minimum visibility so rear technology nodes remain crisp and easy to see
          const baseAlpha = 0.72 + Math.max(0, Math.min(1, depthRatio)) * 0.28;
          const breathe = Math.sin(orbitClock * 1.9 + tool.phase) * 0.5 + 0.5;

          const baseR = (isSelected ? 6.0 : inActiveTopic || isHovered ? 4.8 : 3.8) * tool.scale;

          orbitCtx.save();
          if (isSelected || arrival > 0.05 || sysGlow > 0.1 || isHovered) {
            const haloR = baseR + 5.5 + (arrival + sysGlow) * 5 + breathe * 1.6;
            const g = orbitCtx.createRadialGradient(tool.x, tool.y, baseR * 0.5, tool.x, tool.y, haloR);
            const intensity = Math.min(0.45, (isSelected ? 0.34 : 0.16) + arrival * 0.32 + sysGlow * 0.25);
            g.addColorStop(0, `rgba(184, 142, 53, ${intensity})`);
            g.addColorStop(1, 'rgba(184, 142, 53, 0)');
            orbitCtx.beginPath();
            orbitCtx.arc(tool.x, tool.y, haloR, 0, Math.PI * 2);
            orbitCtx.fillStyle = g;
            orbitCtx.fill();
          }

          orbitCtx.beginPath();
          orbitCtx.arc(tool.x, tool.y, baseR, 0, Math.PI * 2);
          if (isSelected) {
            orbitCtx.fillStyle = '#B88E35';
            orbitCtx.strokeStyle = '#151412';
            orbitCtx.lineWidth = 1.6;
          } else if (arrival > 0.12 || sysGlow > 0.2 || isHovered) {
            orbitCtx.fillStyle = '#D2A94B';
            orbitCtx.strokeStyle = '#876217';
            orbitCtx.lineWidth = 1.2;
          } else if (inActiveTopic) {
            orbitCtx.fillStyle = `rgba(21, 20, 18, ${0.88 * baseAlpha + 0.1})`;
            orbitCtx.strokeStyle = '#B88E35';
            orbitCtx.lineWidth = 1.25;
          } else {
            orbitCtx.fillStyle = `rgba(77, 73, 66, ${0.74 * baseAlpha})`;
            orbitCtx.strokeStyle = `rgba(249, 247, 242, ${0.95 * baseAlpha})`;
            orbitCtx.lineWidth = 1.0;
          }
          orbitCtx.fill();
          orbitCtx.stroke();
          orbitCtx.restore();
        });

        topicPosList.forEach((topic) => {
          if (isFrontPass ? topic.z < 0 : topic.z >= 0) return;
          const isSelectedTopic = !isCoreMode && topic.id === activeTopicId;
          const isHovered = runtime.orbitHoverKey === topic.key;
          const arrival = orbitArrivalGlows.get(topic.key) || 0;
          const sysGlow = isCoreMode ? systemHoldIntensity : 0;
          const depthRatio = (topic.z / (m.innerR * m.cosE || 1) + 1) * 0.5;
          const baseAlpha = 0.78 + Math.max(0, Math.min(1, depthRatio)) * 0.22;
          const breathe = Math.sin(orbitClock * 1.5 + topic.phase) * 0.5 + 0.5;

          const baseR = (isSelectedTopic ? 8.4 : isHovered ? 7.4 : 6.7) * topic.scale;

          orbitCtx.save();
          if (isSelectedTopic || arrival > 0.05 || sysGlow > 0.1 || isHovered) {
            const haloR = baseR + 8 + (arrival + sysGlow) * 6 + breathe * 2;
            const g = orbitCtx.createRadialGradient(topic.x, topic.y, baseR * 0.4, topic.x, topic.y, haloR);
            const intensity = Math.min(0.5, (isSelectedTopic ? 0.34 : 0.16) + arrival * 0.34 + sysGlow * 0.3);
            g.addColorStop(0, `rgba(184, 142, 53, ${intensity})`);
            g.addColorStop(1, 'rgba(184, 142, 53, 0)');
            orbitCtx.beginPath();
            orbitCtx.arc(topic.x, topic.y, haloR, 0, Math.PI * 2);
            orbitCtx.fillStyle = g;
            orbitCtx.fill();
          }

          orbitCtx.beginPath();
          orbitCtx.arc(topic.x, topic.y, baseR, 0, Math.PI * 2);
          if (isSelectedTopic) {
            orbitCtx.fillStyle = '#151412';
            orbitCtx.strokeStyle = '#B88E35';
            orbitCtx.lineWidth = 2.0;
          } else if (arrival > 0.12 || sysGlow > 0.2 || isHovered) {
            orbitCtx.fillStyle = '#876217';
            orbitCtx.strokeStyle = '#F5EDD8';
            orbitCtx.lineWidth = 1.6;
          } else {
            orbitCtx.fillStyle = `rgba(255, 255, 255, ${0.98 * baseAlpha})`;
            orbitCtx.strokeStyle = `rgba(21, 20, 18, ${0.72 * baseAlpha})`;
            orbitCtx.lineWidth = 1.45;
          }
          orbitCtx.fill();
          orbitCtx.stroke();

          if (isSelectedTopic || arrival > 0.2 || sysGlow > 0.25) {
            orbitCtx.beginPath();
            orbitCtx.arc(topic.x, topic.y, baseR * 0.34, 0, Math.PI * 2);
            orbitCtx.fillStyle = '#E8C56E';
            orbitCtx.fill();
          }
          orbitCtx.restore();
        });
      };

      // PASS 1: Back half (higher contrast for clear computational readability)
      const ringBoost = systemHoldIntensity * 0.28;
      drawProjectedRingHalf(m.outerR, m, false, `rgba(21, 20, 18, ${0.18 + ringBoost * 0.4})`, 1.1, [3, 4]);
      drawProjectedRingHalf(m.innerR, m, false, `rgba(184, 142, 53, ${0.32 + ringBoost})`, 1.25, null);
      drawParticlesPass(false);

      topicPosList.forEach((topic) => {
        const strong = isCoreMode && systemHoldIntensity > 0.1;
        const hi = !isCoreMode && topic.id === activeTopicId;
        drawConnector(corePos, topic, hi, strong, false);
      });
      toolPosList.forEach((tool) => {
        const parent = posMap.get(`topic:${tool.topicId}`);
        if (!parent) return;
        const strong =
          (state.orbitSelectionKind === 'tool' && tool.key === activeToolKey) ||
          (isCoreMode && systemHoldIntensity > 0.15);
        const hi = !isCoreMode && tool.topicId === activeTopicId;
        drawConnector(parent, tool, hi, strong, false);
      });
      drawNodesPass(false);

      // PASS 2: Central 3D AI + SYS Core
      const coreGlow = Math.max(orbitArrivalGlows.get('core:ai-sys') || 0, isCoreMode ? 0.55 + systemHoldIntensity * 0.45 : 0);
      const coreBreathe = Math.sin(orbitClock * 1.6) * 0.5 + 0.5;
      const coreR = m.baseCoreR * (1 + coreGlow * 0.07);

      if (orbitSystemWave.active && orbitSystemWave.elapsed < 1.35) {
        const waveP = orbitSystemWave.elapsed / 1.35;
        const waveR = m.baseCoreR + (m.outerR * 1.06 - m.baseCoreR) * (1 - Math.pow(1 - waveP, 2.2));
        const waveAlpha = Math.max(0, (1 - waveP) * 0.55);
        drawProjectedRingHalf(waveR, m, false, `rgba(184, 142, 53, ${waveAlpha * 0.6})`, 1.4, null);
        drawProjectedRingHalf(waveR, m, true, `rgba(184, 142, 53, ${waveAlpha})`, 1.8, null);
      }

      orbitCtx.save();
      const coronaR = coreR * (1.85 + coreGlow * 0.8 + coreBreathe * 0.12);
      const corona = orbitCtx.createRadialGradient(corePos.x, corePos.y, coreR * 0.3, corePos.x, corePos.y, coronaR);
      corona.addColorStop(0, `rgba(184, 142, 53, ${0.22 + coreGlow * 0.35})`);
      corona.addColorStop(1, 'rgba(184, 142, 53, 0)');
      orbitCtx.beginPath();
      orbitCtx.arc(corePos.x, corePos.y, coronaR, 0, Math.PI * 2);
      orbitCtx.fillStyle = corona;
      orbitCtx.fill();

      const sphereGrad = orbitCtx.createRadialGradient(
        corePos.x - coreR * 0.32,
        corePos.y - coreR * 0.32,
        coreR * 0.1,
        corePos.x,
        corePos.y,
        coreR
      );
      if (isCoreMode || coreGlow > 0.25 || runtime.orbitHoverKey === 'core:ai-sys') {
        sphereGrad.addColorStop(0, '#3D3526');
        sphereGrad.addColorStop(0.55, '#1B1814');
        sphereGrad.addColorStop(1, '#12110F');
      } else {
        sphereGrad.addColorStop(0, '#2B2925');
        sphereGrad.addColorStop(1, '#151412');
      }
      orbitCtx.beginPath();
      orbitCtx.arc(corePos.x, corePos.y, coreR, 0, Math.PI * 2);
      orbitCtx.fillStyle = sphereGrad;
      orbitCtx.fill();
      orbitCtx.strokeStyle = isCoreMode || coreGlow > 0.2 || runtime.orbitHoverKey === 'core:ai-sys' ? '#D4A843' : '#B88E35';
      orbitCtx.lineWidth = isCoreMode ? 2.1 : 1.35;
      orbitCtx.stroke();

      orbitCtx.font = `700 ${m.compact ? 8 : 9}px "Space Mono", monospace`;
      orbitCtx.fillStyle = isCoreMode || coreGlow > 0.2 ? '#F5EDD8' : '#E9D29B';
      orbitCtx.textAlign = 'center';
      orbitCtx.textBaseline = 'middle';
      orbitCtx.fillText('AI+SYS', corePos.x, corePos.y + 0.5);
      orbitCtx.restore();

      // PASS 3: Front half
      drawProjectedRingHalf(m.innerR, m, true, `rgba(184, 142, 53, ${0.5 + ringBoost})`, 1.5, null);
      drawProjectedRingHalf(m.outerR, m, true, `rgba(21, 20, 18, ${0.28 + ringBoost * 0.5})`, 1.35, [3, 4]);
      drawParticlesPass(true);

      topicPosList.forEach((topic) => {
        const strong = isCoreMode && systemHoldIntensity > 0.1;
        const hi = !isCoreMode && topic.id === activeTopicId;
        drawConnector(corePos, topic, hi, strong, true);
      });
      toolPosList.forEach((tool) => {
        const parent = posMap.get(`topic:${tool.topicId}`);
        if (!parent) return;
        const strong =
          (state.orbitSelectionKind === 'tool' && tool.key === activeToolKey) ||
          (isCoreMode && systemHoldIntensity > 0.15);
        const hi = !isCoreMode && tool.topicId === activeTopicId;
        drawConnector(parent, tool, hi, strong, true);
      });
      drawNodesPass(true);

      // PASS 4: 3D-Interpolated Directional Relationship Pulses
      for (let i = orbitPulses.length - 1; i >= 0; i--) {
        const p = orbitPulses[i];
        p.elapsed += dt;
        if (p.elapsed < 0) continue;

        const rawT = p.elapsed / p.duration;
        if (rawT >= 1) {
          orbitArrivalGlows.set(p.toKey, 1);
          orbitPulses.splice(i, 1);
          continue;
        }

        const fromP = posMap.get(p.fromKey);
        const toP = posMap.get(p.toKey);
        if (!fromP || !toP) {
          orbitPulses.splice(i, 1);
          continue;
        }

        const ease = 1 - Math.pow(1 - rawT, 3);
        const tailEase = Math.max(0, 1 - Math.pow(1 - Math.max(0, rawT - 0.22), 3));
        const hx = fromP.x + (toP.x - fromP.x) * ease;
        const hy = fromP.y + (toP.y - fromP.y) * ease;
        const tx = fromP.x + (toP.x - fromP.x) * tailEase;
        const ty = fromP.y + (toP.y - fromP.y) * tailEase;

        orbitCtx.save();
        if (p.originBurst && rawT < 0.42) {
          const bp = rawT / 0.42;
          orbitCtx.beginPath();
          orbitCtx.arc(fromP.x, fromP.y, 6 + bp * 13, 0, Math.PI * 2);
          orbitCtx.strokeStyle = `rgba(184, 142, 53, ${(1 - bp) * 0.52})`;
          orbitCtx.lineWidth = 1.25;
          orbitCtx.stroke();
        }

        const grad = orbitCtx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, 'rgba(184, 142, 53, 0)');
        grad.addColorStop(1, 'rgba(184, 142, 53, 0.92)');
        orbitCtx.beginPath();
        orbitCtx.moveTo(tx, ty);
        orbitCtx.lineTo(hx, hy);
        orbitCtx.strokeStyle = grad;
        orbitCtx.lineWidth = p.isSystem ? 2.4 : 2.1;
        orbitCtx.lineCap = 'round';
        orbitCtx.stroke();

        orbitCtx.beginPath();
        orbitCtx.arc(hx, hy, p.isSystem ? 3.5 : 3.1, 0, Math.PI * 2);
        orbitCtx.fillStyle = '#F5EDD8';
        orbitCtx.fill();
        orbitCtx.strokeStyle = '#B88E35';
        orbitCtx.lineWidth = 1.5;
        orbitCtx.stroke();
        orbitCtx.restore();
      }

      // PASS 5: Upright 2D Labels & Synchronized Hit Targets
      orbitHitTargets = [];
      const labels = [];
      const topicFont = `700 ${m.compact ? 9 : 10}px "Space Mono", monospace`;
      const toolFont = `400 ${m.compact ? 8.5 : 9.5}px "Space Mono", monospace`;

      topicPosList.forEach((topic) => {
        const isSelected = !isCoreMode && topic.id === activeTopicId;
        const isHovered = runtime.orbitHoverKey === topic.key;
        const depthAlpha = 0.86 + ((topic.z / (m.innerR * m.cosE || 1) + 1) * 0.5) * 0.14;
        orbitCtx.font = topicFont;
        const textW = orbitCtx.measureText(topic.short).width;
        labels.push({
          kind: 'topic',
          topicId: topic.id,
          key: topic.key,
          text: topic.short,
          x: topic.x,
          y: topic.y + (topic.y < m.cy ? -17 : 17),
          nodeX: topic.x,
          nodeY: topic.y,
          textW,
          padH: m.compact ? 6 : 7,
          font: topicFont,
          bg: isSelected ? '#151412' : 'rgba(255, 255, 255, 0.96)',
          border: isSelected || isHovered ? '#B88E35' : '#BFB6A4',
          color: isSelected ? '#F9F7F2' : '#151412',
          strong: isSelected || isHovered,
          alpha: isSelected || isHovered || isCoreMode ? 1 : Math.min(1, Math.max(0.84, depthAlpha)),
        });
      });

      toolPosList.forEach((tool) => {
        const isInActiveSector = !isCoreMode && tool.topicId === activeTopicId;
        const isSelected = state.orbitSelectionKind === 'tool' && tool.key === activeToolKey;
        const isHovered = runtime.orbitHoverKey === tool.key;
        const showToolLabel = isInActiveSector || isSelected || isHovered;
        if (!showToolLabel) return;

        orbitCtx.font = toolFont;
        const textW = orbitCtx.measureText(tool.short).width;
        const dx = tool.x - m.cx;
        const dy = tool.y - m.cy;
        const len = Math.hypot(dx, dy) || 1;
        const pushOut = m.compact ? 18 : 23;

        labels.push({
          kind: 'tool',
          topicId: tool.topicId,
          toolName: tool.name,
          key: tool.key,
          text: tool.short,
          x: tool.x + (dx / len) * pushOut,
          y: tool.y + (dy / len) * pushOut,
          nodeX: tool.x,
          nodeY: tool.y,
          textW,
          padH: m.compact ? 5.5 : 6.5,
          font: toolFont,
          bg: isSelected ? '#F5EDD8' : 'rgba(255, 255, 255, 0.96)',
          border: isSelected || isHovered ? '#B88E35' : '#BFB6A4',
          color: isSelected ? '#151412' : '#262420',
          strong: isSelected || isHovered,
          alpha: 1,
        });
      });

      resolveLabelCollisions(labels, orbitW, orbitH, m.compact);
      labels.forEach((lbl) => {
        if (Math.hypot(lbl.x - lbl.nodeX, lbl.y - lbl.nodeY) > 13) {
          orbitCtx.save();
          orbitCtx.beginPath();
          orbitCtx.moveTo(lbl.nodeX, lbl.nodeY);
          orbitCtx.lineTo(lbl.x, lbl.y);
          orbitCtx.strokeStyle = 'rgba(184, 142, 53, 0.32)';
          orbitCtx.lineWidth = 0.8;
          orbitCtx.stroke();
          orbitCtx.restore();
        }
        drawOrbitPill(lbl);
      });

      labels.forEach((lbl) => {
        orbitHitTargets.push({
          type: 'pill',
          kind: lbl.kind,
          key: lbl.key,
          topicId: lbl.topicId,
          toolName: lbl.toolName,
          rect: lbl.rect,
        });
      });
      orbitHitTargets.push({
        type: 'node',
        kind: 'core',
        key: 'core:ai-sys',
        x: corePos.x,
        y: corePos.y,
        r: m.coreHitR,
      });
      topicPosList.forEach((topic) => {
        orbitHitTargets.push({
          type: 'node',
          kind: 'topic',
          key: topic.key,
          topicId: topic.id,
          x: topic.x,
          y: topic.y,
          r: m.compact ? 22 : 18,
        });
      });
      toolPosList.forEach((tool) => {
        orbitHitTargets.push({
          type: 'node',
          kind: 'tool',
          key: tool.key,
          topicId: tool.topicId,
          toolName: tool.name,
          x: tool.x,
          y: tool.y,
          r: m.compact ? 21 : 15,
        });
      });
    }

    export function findOrbitHit(px, py) {
      for (let i = orbitHitTargets.length - 1; i >= 0; i--) {
        const t = orbitHitTargets[i];
        if (t.type === 'pill' && t.rect) {
          if (px >= t.rect.x - 4 && px <= t.rect.x + t.rect.w + 4 && py >= t.rect.y - 4 && py <= t.rect.y + t.rect.h + 4) {
            return t;
          }
        }
      }
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < orbitHitTargets.length; i++) {
        const t = orbitHitTargets[i];
        if (t.type !== 'node') continue;
        const d = Math.hypot(px - t.x, py - t.y);
        if (d <= t.r && d < bestDist) {
          best = t;
          bestDist = d;
        }
      }
      return best;
    }

    export function resizeOrbitCanvas() {
      if (!orbitCanvas || !orbitCtx) return;
      const wrap = document.getElementById('orbitViewWrap');
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      orbitW = rect.width;
      orbitH = rect.height;
      orbitDpr = Math.min(window.devicePixelRatio || 1, 2);
      orbitCanvas.width = Math.round(orbitW * orbitDpr);
      orbitCanvas.height = Math.round(orbitH * orbitDpr);
      orbitCtx.setTransform(orbitDpr, 0, 0, orbitDpr, 0, 0);
      drawOrbit(0);
    }

    function animateOrbit(now) {
      orbitRafId = null;
      if (document.hidden || !runtime.orbitVisible || state.orbitPaused || state.activeProjectId || prefersReduced) {
        return;
      }
      if (!lastOrbitTs) lastOrbitTs = now;
      const dt = Math.min((now - lastOrbitTs) / 1000, 0.05);
      lastOrbitTs = now;

      orbitClock += dt;
      // Positive angular increment moves strictly clockwise in viewer perspective
      orbitAngle += dt * 0.085;
      drawOrbit(dt);

      orbitRafId = requestAnimationFrame(animateOrbit);
    }

    export function syncOrbitLoop() {
      const shouldRun =
        !document.hidden && !runtime.introActive && runtime.orbitVisible && !state.orbitPaused && !state.activeProjectId && !prefersReduced;
      if (shouldRun && !orbitRafId) {
        lastOrbitTs = 0;
        orbitRafId = requestAnimationFrame(animateOrbit);
      } else if (!shouldRun && orbitRafId) {
        cancelAnimationFrame(orbitRafId);
        orbitRafId = null;
      }
      if (!shouldRun && !runtime.introActive && orbitW > 0 && orbitH > 0) {
        drawOrbit(0);
      }
    }
