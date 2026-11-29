/* Konsept 2 · character kit (SVG, no dependencies).
 *
 * Two distinct characters, one continuous expression model, one paper-plane drawing.
 * Everything is a pure function of its inputs, so frames can be rendered in any order.
 *
 *   KARAKTER.addFilters(defsEl)                       // glow filters for A, B, C (call once)
 *   const c = KARAKTER.make(parentG, 'A')             // 'A' hurried (left, cyan), 'B' careful (right, pink), 'C' stranger (yellow)
 *   const info = c.draw({ x, ground, pose, expr })    // returns hand/head positions in world coords
 *   KARAKTER.expr('worried')                          // expression parameter set (see EXPR)
 *   KARAKTER.mixExpr(a, b, k)                         // interpolate two expression sets
 *   KARAKTER.makePlane(parentG, edgeColor)            // paper plane group; nose points +x
 *
 * pose = [lean, tilt, a1U, a1L, a2U, a2L, l1U, l1L, l2U, l2L]  (degrees)
 *   lean/tilt: torso and head lean toward facing direction.  a1* = near arm (upper, lower), a2* = far arm,
 *   l1* = near leg, l2* = far leg.  Limb angles are measured from straight down; positive = toward facing direction.
 * No mouth. Emotion comes from brows, eyes (size, closed arcs, gaze) and posture.
 */
(function (global) {
  const NS = "http://www.w3.org/2000/svg";
  const D2R = Math.PI / 180;
  const BG = "#05030B", BODY = "#F4F5F7", FAR = "#C9CDD4";
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ------------------------------------------------------------------ characters
  // Sizes: A ~500 px tall (shorter, bigger round head), B ~600 px tall (taller, smaller vertical-oval head).
  const DEFS = {
    A: { key: "A", name: "Hurried", color: "#10E8F8", dir: 1, S: 1.34, shoulderRaise: 0,
         len: { uL: 82, lL: 82, torso: 100, neck: 10, hx: 50, hy: 50, uA: 66, lA: 62 }, w: { leg: 21, arm: 18, torso: 36, hand: 11 } },
    B: { key: "B", name: "Careful", color: "#F82890", dir: -1, S: 1.38, shoulderRaise: 7,
         len: { uL: 100, lL: 100, torso: 124, neck: 14, hx: 40, hy: 48, uA: 84, lA: 78 }, w: { leg: 21, arm: 17, torso: 34, hand: 10.5 } },
    C: { key: "C", name: "Stranger", color: "#FFC400", dir: -1, S: 1.0, shoulderRaise: 4,
         len: { uL: 94, lL: 94, torso: 112, neck: 12, hx: 44, hy: 46, uA: 76, lA: 70 }, w: { leg: 21, arm: 17, torso: 35, hand: 10.5 } },
  };

  // ------------------------------------------------------------------ expressions
  // All values are continuous so any two expressions can be blended.
  //  browY: brow height (negative = up, units of head height)   innerRaise: inner end higher than outer (worry/sad)
  //  curve: arch (+) / dip (-)   wave: wobble (worry)   eyeR: eye size   closed: 0 dot .. 1 happy arc (^ ^)
  //  gx, gy: default gaze (-1..1)
  const EXPR = {
    eager:        { browY: -0.52, innerRaise: 0.00, curve: 0.30, wave: 0.00, browLen: 0.62, eyeR: 0.175, closed: 0, gx: 0.55, gy: -0.40 },
    worried:      { browY: -0.48, innerRaise: 0.60, curve: 0.00, wave: 0.14, browLen: 0.62, eyeR: 0.130, closed: 0, gx: 0.10, gy: 0.30 },
    disappointed: { browY: -0.40, innerRaise: 0.80, curve: -0.10, wave: 0.00, browLen: 0.62, eyeR: 0.150, closed: 0, gx: 0.15, gy: 1.00 },
    determined:   { browY: -0.44, innerRaise: -0.28, curve: 0.00, wave: 0.00, browLen: 0.66, eyeR: 0.150, closed: 0, gx: 1.00, gy: 0.00 },
    joy:          { browY: -0.74, innerRaise: 0.00, curve: 0.12, wave: 0.00, browLen: 0.62, eyeR: 0.185, closed: 1, gx: 0, gy: 0 },
    surprised:    { browY: -0.72, innerRaise: 0.10, curve: 0.45, wave: 0.00, browLen: 0.62, eyeR: 0.215, closed: 0, gx: 0.40, gy: 0.00 },
  };
  const expr = name => Object.assign({}, EXPR[name]);
  const mixExpr = (a, b, k) => { const o = {}; for (const key in a) o[key] = a[key] + (b[key] - a[key]) * k; return o; };

  // ------------------------------------------------------------------ build
  function poly(parent, color, w) {
    return el("polyline", { fill: "none", stroke: color, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, parent);
  }

  function make(parent, key, opts) {
    const D = DEFS[key], S = D.S * ((opts && opts.scale) || 1), L = D.len;
    const g = el("g", opts && opts.id ? { id: opts.id } : {}, parent);
    const P = {};
    P.armF = poly(g, FAR, D.w.arm * S); P.handF = el("circle", { r: D.w.hand * S, fill: FAR }, g);
    P.legF = poly(g, FAR, D.w.leg * S);
    P.torso = el("line", { stroke: BODY, "stroke-width": D.w.torso * S, "stroke-linecap": "round" }, g);
    P.leg = poly(g, BODY, D.w.leg * S);
    P.head = el("g", {}, g);
    const hx = L.hx * S, hy = L.hy * S;
    el("ellipse", { rx: hx, ry: hy, fill: BODY }, P.head);
    P.face = el("g", { fill: BG, stroke: BG, "stroke-linecap": "round" }, P.head);
    P.eye = [0, 1].map(() => el("ellipse", { stroke: "none" }, P.face));
    P.arc = [0, 1].map(() => el("path", { fill: "none", "stroke-width": 0.075 * Math.min(hx, hy) * 2, "stroke-linejoin": "round" }, P.face));
    P.brow = [0, 1].map(() => el("path", { fill: "none", "stroke-width": 0.075 * Math.min(hx, hy) * 2 }, P.face));
    P.arm = poly(g, BODY, D.w.arm * S); P.hand = el("circle", { r: D.w.hand * S, fill: BODY }, g);

    function setFace(e) {
      const u = Math.min(hx, hy);
      const ey = 0.00 * hy, exs = [0.06 * hx, 0.54 * hx];
      const travel = 0.11 * u;
      for (let i = 0; i < 2; i++) {
        const cx = exs[i] + e.gx * travel, cy = ey + e.gy * travel;
        const r = e.eyeR * u * 2 * 0.5;
        P.eye[i].setAttribute("cx", cx.toFixed(2)); P.eye[i].setAttribute("cy", cy.toFixed(2));
        P.eye[i].setAttribute("rx", (r * (1 - 0.15 * Math.max(0, -e.innerRaise))).toFixed(2));
        P.eye[i].setAttribute("ry", (r * (1 - 0.25 * Math.max(0, -e.innerRaise))).toFixed(2));
        P.eye[i].setAttribute("opacity", (1 - clamp(e.closed * 1.6, 0, 1)).toFixed(2));
        const ar = r * 1.55;
        P.arc[i].setAttribute("d", `M${(cx - ar).toFixed(2)},${(cy + ar * 0.55).toFixed(2)} Q${cx.toFixed(2)},${(cy - ar * 1.25).toFixed(2)} ${(cx + ar).toFixed(2)},${(cy + ar * 0.55).toFixed(2)}`);
        P.arc[i].setAttribute("opacity", clamp(e.closed * 1.6 - 0.2, 0, 1).toFixed(2));
        // brow: inner end faces the other eye
        const bl = e.browLen * 0.62 * hx, by = e.browY * hy;
        const inner = i === 0 ? cx - e.gx * travel + bl / 2 : cx - e.gx * travel - bl / 2;
        const outer = i === 0 ? cx - e.gx * travel - bl / 2 : cx - e.gx * travel + bl / 2;
        const yOut = by, yIn = by - e.innerRaise * 0.34 * hy;
        const midx = (inner + outer) / 2, midy = (yIn + yOut) / 2 - e.curve * 0.30 * hy;
        const w = e.wave * 0.30 * hy;
        const d = e.wave > 0.02
          ? `M${inner.toFixed(2)},${yIn.toFixed(2)} C${(inner + (outer - inner) * 0.33).toFixed(2)},${(yIn - w).toFixed(2)} ${(inner + (outer - inner) * 0.66).toFixed(2)},${(midy + w).toFixed(2)} ${outer.toFixed(2)},${yOut.toFixed(2)}`
          : `M${inner.toFixed(2)},${yIn.toFixed(2)} Q${midx.toFixed(2)},${midy.toFixed(2)} ${outer.toFixed(2)},${yOut.toFixed(2)}`;
        P.brow[i].setAttribute("d", d);
      }
    }

    const pts = a => a.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    const limb = (p0, a1, l1, a2, l2, dir) => {
      a1 *= D2R; a2 *= D2R;
      const p1 = [p0[0] + Math.sin(a1) * l1 * dir, p0[1] + Math.cos(a1) * l1];
      const p2 = [p1[0] + Math.sin(a2) * l2 * dir, p1[1] + Math.cos(a2) * l2];
      return [p0, p1, p2];
    };

    function draw(st) {
      const dir = st.dir || D.dir, ground = st.ground, p = st.pose, e = st.expr || EXPR.eager;
      const [lean, tilt, a1U, a1L, a2U, a2L, l1U, l1L, l2U, l2L] = p;
      const drop = (u, l) => Math.cos(u * D2R) * L.uL * S + Math.cos(l * D2R) * L.lL * S;
      const hipY = ground - (st.lift || 0) - Math.max(drop(l1U, l1L), drop(l2U, l2L));
      const hip = [st.x, hipY], lr = lean * D2R;
      const top = [hip[0] + Math.sin(lr) * L.torso * S * dir, hip[1] - Math.cos(lr) * L.torso * S];
      const hr = lean + tilt;
      const hc = [top[0] + Math.sin(hr * D2R) * (L.neck * S + L.hy * S * 0.92) * dir, top[1] - Math.cos(hr * D2R) * (L.neck * S + L.hy * S * 0.92)];
      const sh = [top[0], top[1] + 10 * S - D.shoulderRaise * S];
      P.torso.setAttribute("x1", hip[0].toFixed(1)); P.torso.setAttribute("y1", hip[1].toFixed(1));
      P.torso.setAttribute("x2", top[0].toFixed(1)); P.torso.setAttribute("y2", top[1].toFixed(1));
      P.head.setAttribute("transform", `translate(${hc[0].toFixed(1)},${hc[1].toFixed(1)}) rotate(${(hr * dir).toFixed(1)}) scale(${dir},1)`);
      const lg = limb(hip, l1U, L.uL * S, l1L, L.lL * S, dir), lf = limb(hip, l2U, L.uL * S, l2L, L.lL * S, dir);
      const ag = limb(sh, a1U, L.uA * S, a1L, L.lA * S, dir), af = limb(sh, a2U, L.uA * S, a2L, L.lA * S, dir);
      P.leg.setAttribute("points", pts(lg)); P.legF.setAttribute("points", pts(lf));
      P.arm.setAttribute("points", pts(ag)); P.armF.setAttribute("points", pts(af));
      P.hand.setAttribute("cx", ag[2][0].toFixed(1)); P.hand.setAttribute("cy", ag[2][1].toFixed(1));
      P.handF.setAttribute("cx", af[2][0].toFixed(1)); P.handF.setAttribute("cy", af[2][1].toFixed(1));
      setFace(e);
      return { hand: ag[2], hand2: af[2], head: hc, top, hip, shoulder: sh, foot: lg[2], foot2: lf[2], S };
    }

    return { g, draw, def: D, S };
  }

  // ------------------------------------------------------------------ filters (colored halo per character)
  function addFilters(defs) {
    for (const k of Object.keys(DEFS)) {
      const f = el("filter", { id: "glow" + k, x: "-60%", y: "-25%", width: "220%", height: "150%" }, defs);
      el("feGaussianBlur", { in: "SourceAlpha", stdDeviation: 16, result: "a" }, f);
      el("feFlood", { "flood-color": DEFS[k].color, "flood-opacity": 0.45 }, f);
      el("feComposite", { in2: "a", operator: "in", result: "halo" }, f);
      el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: 9, result: "w" }, f);
      const ct = el("feComponentTransfer", { in: "w", result: "w2" }, f);
      el("feFuncA", { type: "linear", slope: 0.5 }, ct);
      const m = el("feMerge", {}, f);
      el("feMergeNode", { in: "halo" }, m); el("feMergeNode", { in: "w2" }, m); el("feMergeNode", { in: "SourceGraphic" }, m);
    }
  }

  // ------------------------------------------------------------------ paper plane
  // Local coords: nose at +x. Length 130 px (tip to tail), wing span ~64 px: reads as folded paper
  // (white wings, visible centre crease, edges in the owner's colour).
  const PL = {
    N: [70, 0], U: [-60, -34], K: [-34, 2], D: [-52, 26],
  };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  // quads (4 vertices each, one collinear) so they can morph into rectangles (bridge strips)
  PL.upper = [PL.N, mid(PL.N, PL.U), PL.U, PL.K];
  PL.lower = [PL.N, PL.K, PL.D, mid(PL.N, PL.D)];
  const ptsStr = a => a.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");

  function makePlane(parent, edge) {
    const g = el("g", {}, parent);
    const shade = tint(edge, 0.30);
    const lower = el("polygon", { points: ptsStr(PL.lower), fill: shade, stroke: edge, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
    const upper = el("polygon", { points: ptsStr(PL.upper), fill: "#FFFFFF", stroke: edge, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
    const crease = el("polyline", { points: ptsStr([PL.N, PL.K, [-58, 6]]), fill: "none", stroke: edge, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return { g, upper, lower, crease, edge, shade };
  }
  function tint(hex, k) { // mix colour with white: k = colour amount
    const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g2 = (n >> 8) & 255, b = n & 255;
    const f = v => Math.round(255 - (255 - v) * k).toString(16).padStart(2, "0");
    return "#" + f(r) + f(g2) + f(b);
  }

  global.KARAKTER = { DEFS, EXPR, BG, BODY, FAR, PLANE: PL, el, addFilters, make, expr, mixExpr, makePlane, tint, ptsStr };
})(window);
