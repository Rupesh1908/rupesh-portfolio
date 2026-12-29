/**
 * Custom zero-dependency 3D Canvas engines for Uppuleti Rupesh's DevOps Portfolio:
 * 1) DevOpsCluster3D: Faceted Blinn-Phong shaded CI/CD Core + Gimbal Rings + EC2 Monoliths
 *    + Orbiting Docker Container Pods + Interactive Clickable Infrastructure Satellites
 *    + Curved 3D Bezier telemetry arcs with animated data packets.
 * 2) SkillSphere3D: Draggable Fibonacci 3D sphere of technical skills with category filtering.
 */
(function () {
  'use strict';

  function rotY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  }
  function rotX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
  }
  function rotZ(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm(a) {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function buildIcosahedron(radius) {
    const t = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1,  t,  0], [ 1,  t,  0], [-1, -t,  0], [ 1, -t,  0],
      [ 0, -1,  t], [ 0,  1,  t], [ 0, -1, -t], [ 0,  1, -t],
      [ t,  0, -1], [ t,  0,  1], [-t,  0, -1], [-t,  0,  1]
    ];
    const verts = rawVerts.map(v => {
      const n = norm(v);
      return [n[0] * radius, n[1] * radius, n[2] * radius];
    });
    const faces = [
      [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
      [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
      [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
      [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
    ];
    return { verts, faces };
  }

  function buildBox(w, h, d, cx, cy, cz) {
    const hw = w / 2, hh = h / 2, hd = d / 2;
    const verts = [
      [cx - hw, cy - hh, cz - hd],
      [cx + hw, cy - hh, cz - hd],
      [cx + hw, cy + hh, cz - hd],
      [cx - hw, cy + hh, cz - hd],
      [cx - hw, cy - hh, cz + hd],
      [cx + hw, cy - hh, cz + hd],
      [cx + hw, cy + hh, cz + hd],
      [cx - hw, cy + hh, cz + hd]
    ];
    const faces = [
      [4, 5, 6, 7], // front
      [1, 0, 3, 2], // back
      [0, 4, 7, 3], // left
      [5, 1, 2, 6], // right
      [3, 7, 6, 2], // top
      [0, 1, 5, 4]  // bottom
    ];
    return { verts, faces };
  }

  function buildOctahedron(r) {
    return {
      verts: [[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]],
      faces: [
        [2,0,4],[2,4,1],[2,1,5],[2,5,0],
        [3,4,0],[3,1,4],[3,5,1],[3,0,5]
      ]
    };
  }

  function shadeColor(baseRgb, normal, lightDir, viewDir, specStrength, isDark) {
    const diff = Math.max(0, dot(normal, lightDir));
    const rimDir = norm([-0.6, 0.4, -0.7]);
    const rim = Math.max(0, dot(normal, rimDir));
    const halfVec = norm([lightDir[0] + viewDir[0], lightDir[1] + viewDir[1], lightDir[2] + viewDir[2]]);
    const spec = Math.pow(Math.max(0, dot(normal, halfVec)), 18) * specStrength;

    const ambient = isDark ? 0.30 : 0.46;
    const diffW = isDark ? 0.68 : 0.56;
    const rimW = isDark ? 0.32 : 0.12;
    const intensity = clamp(ambient + diff * diffW + rim * rimW, 0.16, 1.35);

    const r = clamp(Math.round(baseRgb[0] * intensity + spec * 255), 0, 255);
    const g = clamp(Math.round(baseRgb[1] * intensity + spec * 245), 0, 255);
    const b = clamp(Math.round(baseRgb[2] * intensity + spec * 235), 0, 255);
    return `rgb(${r},${g},${b})`;
  }

  class DevOpsCluster3D {
    constructor(canvas, nodesData, onSelectNode) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.nodesData = nodesData;
      this.onSelectNode = onSelectNode;

      this.yaw = -0.45;
      this.pitch = 0.28;
      this.targetYaw = -0.45;
      this.targetPitch = 0.28;
      this.zoom = 1.0;
      this.targetZoom = 1.0;
      this.autoOrbit = true;
      this.dragging = false;
      this.dragMoved = false;
      this.lastX = 0;
      this.lastY = 0;
      this.pointerX = -9999;
      this.pointerY = -9999;
      this.hoveredId = null;
      this.selectedId = nodesData[0].id;
      this.time = 0;
      this.projectedNodes = [];
      this.rafId = null;

      this.coreMesh = buildIcosahedron(0.76);
      this.octaMesh = buildOctahedron(0.24);
      this.podMesh = buildBox(0.22, 0.22, 0.22, 0, 0, 0);
      this.rackMeshes = [
        { pos: [-1.55, 0.92, -0.78], mesh: buildBox(0.46, 0.88, 0.42, 0, 0, 0), accent: 'teal' },
        { pos: [1.62, 0.98, -0.68], mesh: buildBox(0.44, 0.74, 0.42, 0, 0, 0), accent: 'amber' }
      ];

      this.bindEvents();
      this.resize();
      this.start();
    }

    isDark() {
      return document.documentElement.getAttribute('data-theme') !== 'light';
    }

    getPalette() {
      if (this.isDark()) {
        return {
          bgGlow1: 'rgba(56, 189, 248, 0.14)',
          bgGlow2: 'rgba(245, 158, 11, 0.11)',
          coreRgb: [66, 84, 108],
          coreEdge: 'rgba(148, 210, 245, 0.34)',
          rackRgb: [44, 56, 72],
          rackEdge: 'rgba(226, 232, 240, 0.16)',
          podRgb: [56, 154, 198],
          podEdge: 'rgba(186, 230, 253, 0.38)',
          amber: '#f59e0b',
          amberRgb: [245, 158, 11],
          teal: '#38bdf8',
          tealRgb: [56, 189, 248],
          green: '#34d399',
          ring: 'rgba(186, 206, 226, 0.20)',
          floorRing: 'rgba(148, 175, 204, 0.11)',
          labelBg: 'rgba(15, 21, 31, 0.88)',
          labelBorder: 'rgba(226, 232, 240, 0.2)',
          labelText: '#f1f5f9',
          labelSub: '#94a3b8',
          conduit: 'rgba(148, 196, 232, 0.22)'
        };
      }
      return {
        bgGlow1: 'rgba(2, 132, 199, 0.10)',
        bgGlow2: 'rgba(217, 119, 6, 0.08)',
        coreRgb: [108, 124, 146],
        coreEdge: 'rgba(15, 23, 42, 0.22)',
        rackRgb: [176, 186, 198],
        rackEdge: 'rgba(15, 23, 42, 0.18)',
        podRgb: [2, 132, 199],
        podEdge: 'rgba(255, 255, 255, 0.65)',
        amber: '#c2610c',
        amberRgb: [194, 97, 12],
        teal: '#0284c7',
        tealRgb: [2, 132, 199],
        green: '#059669',
        ring: 'rgba(30, 41, 59, 0.22)',
        floorRing: 'rgba(30, 41, 59, 0.10)',
        labelBg: 'rgba(255, 255, 255, 0.94)',
        labelBorder: 'rgba(15, 23, 42, 0.14)',
        labelText: '#0f172a',
        labelSub: '#475569',
        conduit: 'rgba(30, 41, 59, 0.18)'
      };
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = Math.max(1, rect.width);
      this.height = Math.max(1, rect.height);
      this.canvas.width = Math.round(this.width * dpr);
      this.canvas.height = Math.round(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    bindEvents() {
      this._onResize = () => this.resize();
      window.addEventListener('resize', this._onResize);

      this.canvas.addEventListener('pointerdown', (e) => {
        this.dragging = true;
        this.dragMoved = false;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.canvas.setPointerCapture(e.pointerId);
      });

      this.canvas.addEventListener('pointermove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        this.pointerX = e.clientX - rect.left;
        this.pointerY = e.clientY - rect.top;

        if (this.dragging) {
          const dx = e.clientX - this.lastX;
          const dy = e.clientY - this.lastY;
          if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
          this.targetYaw += dx * 0.0085;
          this.targetPitch = clamp(this.targetPitch + dy * 0.007, -0.75, 0.95);
          this.lastX = e.clientX;
          this.lastY = e.clientY;
          this.autoOrbit = false;
        }
      });

      this.canvas.addEventListener('pointerup', (e) => {
        this.dragging = false;
        if (!this.dragMoved) {
          const rect = this.canvas.getBoundingClientRect();
          const cx = e.clientX - rect.left;
          const cy = e.clientY - rect.top;
          const hit = this.pickNode(cx, cy);
          if (hit) {
            this.selectedId = hit.id;
            if (typeof this.onSelectNode === 'function') this.onSelectNode(hit);
          }
        }
      });

      this.canvas.addEventListener('pointerleave', () => {
        this.dragging = false;
        this.pointerX = -9999;
        this.pointerY = -9999;
      });
    }

    pickNode(x, y) {
      let best = null;
      let bestDist = 36;
      for (const n of this.projectedNodes) {
        const d = Math.hypot(x - n.x, y - n.y);
        if (d < bestDist) {
          bestDist = d;
          best = n.data;
        }
      }
      return best;
    }

    project(p) {
      let v = rotY(p, this.yaw);
      v = rotX(v, this.pitch);
      const camZ = 6.2 / this.zoom;
      const fov = Math.min(this.width, this.height) * 0.98;
      const z = camZ - v[2];
      const s = fov / Math.max(0.5, z);
      return {
        x: this.width * 0.5 + v[0] * s,
        y: this.height * 0.44 + v[1] * s,
        z: v[2],
        camDist: z,
        scale: s,
        world: v
      };
    }

    drawRing(radius, tiltX, tiltZ, yOff, stroke, lineWidth, dashed) {
      const ctx = this.ctx;
      const steps = 84;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        let p = [Math.cos(a) * radius, 0, Math.sin(a) * radius];
        p = rotX(p, tiltX);
        p = rotZ(p, tiltZ);
        p[1] += yOff;
        const proj = this.project(p);
        if (i === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      if (dashed) ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.restore();
    }

    collectFaces(mesh, transformFn, baseRgb, edgeColor, spec, faceList) {
      const lightDir = norm([0.62, -0.78, 0.72]);
      const viewDir = [0, 0, 1];
      const dark = this.isDark();

      let cx = 0, cy = 0, cz = 0;
      const worldVerts = mesh.verts.map(v => {
        const p = transformFn(v);
        let rv = rotY(p, this.yaw);
        rv = rotX(rv, this.pitch);
        cx += rv[0]; cy += rv[1]; cz += rv[2];
        return rv;
      });
      cx /= worldVerts.length;
      cy /= worldVerts.length;
      cz /= worldVerts.length;

      const projVerts = mesh.verts.map(v => this.project(transformFn(v)));

      for (const f of mesh.faces) {
        const p0 = worldVerts[f[0]];
        const p1 = worldVerts[f[1]];
        const p2 = worldVerts[f[2]];
        let n = norm(cross(sub(p1, p0), sub(p2, p0)));

        let fx = 0, fy = 0, fz = 0;
        const pts = [];
        for (const idx of f) {
          fx += worldVerts[idx][0];
          fy += worldVerts[idx][1];
          fz += worldVerts[idx][2];
          pts.push(projVerts[idx]);
        }
        fx /= f.length; fy /= f.length; fz /= f.length;

        // Guarantee outward-facing normal for any convex polyhedron
        if (dot(n, [fx - cx, fy - cy, fz - cz]) < 0) {
          n = [-n[0], -n[1], -n[2]];
        }
        if (n[2] < -0.05) continue; // cull faces pointing away from camera

        faceList.push({
          z: fz,
          pts,
          fill: shadeColor(baseRgb, n, lightDir, viewDir, spec, dark),
          stroke: edgeColor
        });
      }
    }

    render() {
      const ctx = this.ctx;
      const w = this.width, h = this.height;
      const pal = this.getPalette();
      const dark = this.isDark();

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric studio lighting behind the sculpture
      const g1 = ctx.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.42, Math.max(w, h) * 0.52);
      g1.addColorStop(0, pal.bgGlow1);
      g1.addColorStop(0.55, pal.bgGlow2);
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Grounding radial shadow on the architectural stage floor
      const shadowProj = this.project([0, 1.56, 0]);
      const sg = ctx.createRadialGradient(shadowProj.x, shadowProj.y, 4, shadowProj.x, shadowProj.y, 130 * this.zoom);
      sg.addColorStop(0, dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.14)');
      sg.addColorStop(1, 'transparent');
      ctx.save();
      ctx.translate(shadowProj.x, shadowProj.y);
      ctx.scale(1, 0.34);
      ctx.beginPath();
      ctx.arc(0, 0, 130 * this.zoom, 0, Math.PI * 2);
      ctx.fillStyle = sg;
      ctx.fill();
      ctx.restore();

      // Architectural floor stage rings
      this.drawRing(2.35, 0, 0, 1.56, pal.floorRing, 1.2, false);
      this.drawRing(1.72, 0, 0, 1.56, pal.floorRing, 1.0, true);

      // Multi-axis CI/CD orbital gimbal rings
      this.drawRing(1.62, 0.34, Math.sin(this.time * 0.3) * 0.14, -0.08, pal.ring, 1.25, false);
      this.drawRing(1.98, -0.46, this.time * 0.12, -0.08, pal.ring, 1.05, true);
      this.drawRing(1.24, 1.08, -this.time * 0.2, -0.08, dark ? 'rgba(245,158,11,0.38)' : 'rgba(194,97,12,0.30)', 1.4, false);

      // Draw curved 3D conduits from core to satellites + animated telemetry packets
      const nodePositions = this.nodesData.map((nd, i) => {
        const ang = nd.angle + this.time * 0.085;
        const r = nd.radius || 2.15;
        const y = nd.y + Math.sin(this.time * 0.9 + i * 1.3) * 0.12;
        return { data: nd, pos: [Math.cos(ang) * r, y, Math.sin(ang) * r] };
      });

      const coreCenter = this.project([0, -0.08, 0]);

      for (let i = 0; i < nodePositions.length; i++) {
        const np = nodePositions[i];
        const end = this.project(np.pos);
        const midWorld = [
          np.pos[0] * 0.5,
          np.pos[1] * 0.5 - 0.55,
          np.pos[2] * 0.5
        ];
        const mid = this.project(midWorld);
        const isActive = np.data.id === this.selectedId || np.data.id === this.hoveredId;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(coreCenter.x, coreCenter.y);
        ctx.quadraticCurveTo(mid.x, mid.y, end.x, end.y);
        ctx.strokeStyle = isActive
          ? (np.data.accent === 'amber' ? pal.amber : pal.teal)
          : pal.conduit;
        ctx.lineWidth = isActive ? 2.1 : 1.05;
        ctx.stroke();

        // Telemetry pulse packet along the curve
        const t = ((this.time * (0.36 + (i % 3) * 0.08) + i * 0.17) % 1);
        const mt = 1 - t;
        const px = mt * mt * coreCenter.x + 2 * mt * t * mid.x + t * t * end.x;
        const py = mt * mt * coreCenter.y + 2 * mt * t * mid.y + t * t * end.y;

        ctx.beginPath();
        ctx.arc(px, py, isActive ? 3.5 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = np.data.accent === 'amber' ? pal.amber : pal.teal;
        ctx.fill();
        ctx.restore();
      }

      // Collect all solid 3D faces for painter's algorithm z-sorting
      const faceList = [];

      // Central spinning faceted CI/CD Core
      const coreSpinY = this.time * 0.35;
      const coreSpinX = this.time * 0.18;
      this.collectFaces(
        this.coreMesh,
        (v) => {
          let p = rotY(v, coreSpinY);
          p = rotX(p, coreSpinX);
          p[1] += -0.08 + Math.sin(this.time * 1.1) * 0.06;
          return p;
        },
        pal.coreRgb,
        pal.coreEdge,
        0.55,
        faceList
      );

      // Grounded EC2 server monolith racks
      for (const rack of this.rackMeshes) {
        this.collectFaces(
          rack.mesh,
          (v) => [
            v[0] + rack.pos[0],
            v[1] + rack.pos[1] + Math.sin(this.time * 0.7 + rack.pos[0]) * 0.03,
            v[2] + rack.pos[2]
          ],
          pal.rackRgb,
          pal.rackEdge,
          0.32,
          faceList
        );
      }

      // Orbiting Docker Container Pods
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + this.time * 0.55;
        const pr = 1.24;
        let cp = [Math.cos(a) * pr, 0, Math.sin(a) * pr];
        cp = rotX(cp, 1.08);
        cp = rotZ(cp, -this.time * 0.2);
        cp[1] -= 0.08;
        const localSpin = this.time * 0.8 + i;
        this.collectFaces(
          this.podMesh,
          (v) => {
            let p = rotY(v, localSpin);
            p = rotX(p, localSpin * 0.7);
            return [p[0] + cp[0], p[1] + cp[1], p[2] + cp[2]];
          },
          i % 2 === 0 ? pal.tealRgb : pal.amberRgb,
          pal.podEdge,
          0.6,
          faceList
        );
      }

      // Satellite polyhedra
      for (let i = 0; i < nodePositions.length; i++) {
        const np = nodePositions[i];
        const isActive = np.data.id === this.selectedId || np.data.id === this.hoveredId;
        const rgb = np.data.accent === 'amber' ? pal.amberRgb : pal.tealRgb;
        const scl = isActive ? 1.32 : 0.92;
        this.collectFaces(
          this.octaMesh,
          (v) => {
            let p = [v[0] * scl, v[1] * scl, v[2] * scl];
            p = rotY(p, this.time * 0.7 + i);
            return [p[0] + np.pos[0], p[1] + np.pos[1], p[2] + np.pos[2]];
          },
          rgb,
          isActive ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.28)',
          0.72,
          faceList
        );
      }

      // Sort back-to-front (smaller world Z is further back in right-handed camera)
      faceList.sort((a, b) => a.z - b.z);

      for (const f of faceList) {
        ctx.beginPath();
        ctx.moveTo(f.pts[0].x, f.pts[0].y);
        for (let i = 1; i < f.pts.length; i++) {
          ctx.lineTo(f.pts[i].x, f.pts[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Floating rack blade status LEDs
      for (const rack of this.rackMeshes) {
        const bob = Math.sin(this.time * 0.7 + rack.pos[0]) * 0.03;
        for (let b = 0; b < 3; b++) {
          const led = this.project([rack.pos[0] + 0.14, rack.pos[1] - 0.22 + b * 0.2 + bob, rack.pos[2] + 0.23]);
          ctx.beginPath();
          ctx.arc(led.x, led.y, 2.2, 0, Math.PI * 2);
          const pulse = 0.55 + 0.45 * Math.sin(this.time * 3 + b * 1.4);
          ctx.fillStyle = b === 0 ? pal.green : (rack.accent === 'amber' ? pal.amber : pal.teal);
          ctx.globalAlpha = pulse;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // Draw crisp interactive labels for the satellites (sorted back to front)
      this.projectedNodes = nodePositions.map(np => {
        const pr = this.project(np.pos);
        return { x: pr.x, y: pr.y, z: pr.z, data: np.data };
      });
      this.projectedNodes.sort((a, b) => a.z - b.z);

      const hov = this.pickNode(this.pointerX, this.pointerY);
      this.hoveredId = hov ? hov.id : null;
      this.canvas.style.cursor = this.dragging ? 'grabbing' : (hov ? 'pointer' : 'grab');

      // Compute label boxes with iterative collision avoidance so pills never overlap
      const labelBoxes = this.projectedNodes.map(n => {
        const isSel = n.data.id === this.selectedId;
        const isHov = n.data.id === this.hoveredId;
        ctx.font = `${isSel || isHov ? '600' : '500'} 11.5px "JetBrains Mono", ui-monospace, monospace`;
        const tw = ctx.measureText(n.data.short).width;
        const pw = tw + 18;
        const ph = 24;
        return {
          n,
          isSel,
          isHov,
          pw,
          ph,
          cx: n.x,
          cy: n.y - 34
        };
      });

      const minY = 56;
      const maxY = h - 148;
      for (let iter = 0; iter < 6; iter++) {
        for (let i = 0; i < labelBoxes.length; i++) {
          for (let j = i + 1; j < labelBoxes.length; j++) {
            const a = labelBoxes[i];
            const b = labelBoxes[j];
            const ox = (a.pw + b.pw) * 0.5 + 8 - Math.abs(a.cx - b.cx);
            const oy = (a.ph + b.ph) * 0.5 + 6 - Math.abs(a.cy - b.cy);
            if (ox > 0 && oy > 0) {
              if (oy < ox) {
                const push = oy * 0.52;
                if (a.cy <= b.cy) { a.cy -= push; b.cy += push; }
                else { a.cy += push; b.cy -= push; }
              } else {
                const push = ox * 0.45;
                if (a.cx <= b.cx) { a.cx -= push; b.cx += push; }
                else { a.cx += push; b.cx -= push; }
              }
            }
          }
        }
        for (const box of labelBoxes) {
          box.cx = clamp(box.cx, box.pw * 0.5 + 14, w - box.pw * 0.5 - 14);
          box.cy = clamp(box.cy, minY, maxY);
        }
      }

      for (const box of labelBoxes) {
        const { n, isSel, isHov, pw, ph, cx, cy } = box;
        const lx = cx - pw / 2;
        const ly = cy - ph / 2;
        const depthAlpha = clamp(1.08 - (n.z + 2.2) * 0.12, 0.62, 1);

        ctx.save();
        ctx.globalAlpha = (isSel || isHov) ? 1 : depthAlpha;

        // Subtle leader line from node octahedron to pill if shifted
        ctx.beginPath();
        ctx.moveTo(n.x, n.y - 6);
        ctx.lineTo(cx, cy + ph * 0.45);
        ctx.strokeStyle = isSel || isHov
          ? (n.data.accent === 'amber' ? pal.amber : pal.teal)
          : pal.labelBorder;
        ctx.lineWidth = isSel || isHov ? 1.2 : 0.8;
        ctx.stroke();

        // Pill background
        ctx.beginPath();
        ctx.roundRect(lx, ly, pw, ph, 7);
        ctx.fillStyle = pal.labelBg;
        ctx.fill();
        ctx.strokeStyle = isSel || isHov
          ? (n.data.accent === 'amber' ? pal.amber : pal.teal)
          : pal.labelBorder;
        ctx.lineWidth = isSel || isHov ? 1.4 : 1;
        ctx.stroke();

        // Status dot
        ctx.beginPath();
        ctx.arc(lx + 9, ly + ph / 2, 2.7, 0, Math.PI * 2);
        ctx.fillStyle = n.data.accent === 'amber' ? pal.amber : pal.teal;
        ctx.fill();

        ctx.font = `${isSel || isHov ? '600' : '500'} 11.5px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = pal.labelText;
        ctx.textBaseline = 'middle';
        ctx.fillText(n.data.short, lx + 16, ly + ph / 2 + 0.5);
        ctx.restore();
      }
    }

    start() {
      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        this.time += dt;
        if (this.autoOrbit && !this.dragging) {
          this.targetYaw += dt * 0.16;
        }
        this.yaw += (this.targetYaw - this.yaw) * 0.08;
        this.pitch += (this.targetPitch - this.pitch) * 0.08;
        this.zoom += (this.targetZoom - this.zoom) * 0.1;
        this.render();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    reset() {
      this.targetYaw = -0.45;
      this.targetPitch = 0.28;
      this.targetZoom = 1.0;
      this.autoOrbit = true;
    }

    adjustZoom(delta) {
      this.targetZoom = clamp(this.targetZoom + delta, 0.72, 1.38);
    }

    toggleOrbit() {
      this.autoOrbit = !this.autoOrbit;
      return this.autoOrbit;
    }
  }

  class SkillSphere3D {
    constructor(canvas, skills, onSelectSkill) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.skills = skills;
      this.onSelectSkill = onSelectSkill;
      this.filter = 'all';
      this.selected = skills[0].name;
      this.rotX = 0.25;
      this.rotY = 0;
      this.velX = 0;
      this.velY = 0.004;
      this.dragging = false;
      this.dragMoved = false;
      this.lastX = 0;
      this.lastY = 0;
      this.projected = [];

      // Even Fibonacci sphere distribution
      const N = skills.length;
      const golden = Math.PI * (3 - Math.sqrt(5));
      this.points = skills.map((sk, i) => {
        const y = 1 - (i / (N - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = golden * i;
        return {
          data: sk,
          base: [Math.cos(theta) * radiusAtY, y, Math.sin(theta) * radiusAtY]
        };
      });

      this.bind();
      this.resize();
      this.start();
    }

    isDark() {
      return document.documentElement.getAttribute('data-theme') !== 'light';
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = Math.max(1, rect.width);
      this.height = Math.max(1, rect.height);
      this.canvas.width = Math.round(this.width * dpr);
      this.canvas.height = Math.round(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    bind() {
      window.addEventListener('resize', () => this.resize());
      this.canvas.addEventListener('pointerdown', (e) => {
        this.dragging = true;
        this.dragMoved = false;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.canvas.setPointerCapture(e.pointerId);
      });
      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.dragging) return;
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
        this.velY = dx * 0.0055;
        this.velX = dy * 0.0045;
        this.rotY += this.velY;
        this.rotX += this.velX;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
      });
      this.canvas.addEventListener('pointerup', (e) => {
        this.dragging = false;
        if (!this.dragMoved) {
          const rect = this.canvas.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          let best = null, bestD = 38;
          for (const p of this.projected) {
            const d = Math.hypot(mx - p.x, my - p.y);
            if (d < bestD) { bestD = d; best = p.data; }
          }
          if (best) {
            this.selected = best.name;
            if (typeof this.onSelectSkill === 'function') this.onSelectSkill(best);
          }
        }
      });
      this.canvas.addEventListener('pointerleave', () => { this.dragging = false; });
    }

    setFilter(cat) {
      this.filter = cat;
      const firstMatch = this.skills.find(s => cat === 'all' || s.cat === cat);
      if (firstMatch && typeof this.onSelectSkill === 'function') {
        this.selected = firstMatch.name;
        this.onSelectSkill(firstMatch);
      }
    }

    render() {
      const ctx = this.ctx;
      const w = this.width, h = this.height;
      const cx = w / 2, cy = h / 2;
      const R = Math.min(w, h) * 0.37;
      const dark = this.isDark();

      ctx.clearRect(0, 0, w, h);

      // Subtle wireframe meridian ellipse guide
      ctx.save();
      ctx.strokeStyle = dark ? 'rgba(148, 175, 204, 0.09)' : 'rgba(30, 41, 59, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const items = this.points.map(pt => {
        let p = rotY(pt.base, this.rotY);
        p = rotX(p, this.rotX);
        const persp = 3.2 / (3.2 - p[2]);
        return {
          x: cx + p[0] * R * persp,
          y: cy + p[1] * R * persp,
          z: p[2],
          scale: persp,
          data: pt.data
        };
      });

      items.sort((a, b) => a.z - b.z);
      this.projected = items;

      for (const it of items) {
        const matches = this.filter === 'all' || it.data.cat === this.filter;
        const isSel = it.data.name === this.selected;
        const depth = (it.z + 1) / 2; // 0 back -> 1 front
        const alpha = matches ? (0.34 + depth * 0.66) : (dark ? 0.18 : 0.30);
        const fontSize = Math.round(11 + depth * 3.8 + (isSel ? 1.5 : 0));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `${isSel || depth > 0.7 ? '600' : '500'} ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        const tw = ctx.measureText(it.data.name).width;
        const pw = tw + 16;
        const ph = fontSize + 11;

        ctx.beginPath();
        ctx.roundRect(it.x - pw / 2, it.y - ph / 2, pw, ph, 7);
        if (isSel) {
          ctx.fillStyle = dark ? 'rgba(245, 158, 11, 0.22)' : 'rgba(194, 97, 12, 0.16)';
          ctx.strokeStyle = dark ? '#f59e0b' : '#c2610c';
          ctx.lineWidth = 1.4;
        } else {
          ctx.fillStyle = dark ? 'rgba(20, 27, 38, 0.86)' : 'rgba(255, 255, 255, 0.92)';
          ctx.strokeStyle = matches && it.data.accent === 'teal'
            ? (dark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(2, 132, 199, 0.35)')
            : (dark ? 'rgba(226, 232, 240, 0.12)' : 'rgba(15, 23, 42, 0.12)');
          ctx.lineWidth = 1;
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isSel
          ? (dark ? '#fbbf24' : '#9a3412')
          : (dark ? '#e2e8f0' : '#0f172a');
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.data.name, it.x, it.y + 0.5);
        ctx.restore();
      }
    }

    start() {
      const loop = () => {
        if (!this.dragging) {
          this.rotY += this.velY;
          this.rotX += this.velX;
          this.velY = this.velY * 0.96 + 0.0032 * 0.04;
          this.velX *= 0.94;
        }
        this.render();
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  window.DevOpsCluster3D = DevOpsCluster3D;
  window.SkillSphere3D = SkillSphere3D;
})();
