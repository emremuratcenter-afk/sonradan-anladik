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
    M: { key: "M", name: "Man", color: "#10E8F8", dir: -1, S: 1.30, shoulderRaise: 0,
         len: { uL: 86, lL: 86, torso: 110, neck: 12, hx: 44, hy: 47, uA: 72, lA: 68 }, w: { leg: 24, arm: 21, torso: 50, hand: 12 } },
    W: { key: "W", name: "Woman", color: "#F82890", dir: -1, S: 1.30, shoulderRaise: 2,
         len: { uL: 92, lL: 92, torso: 114, neck: 14, hx: 37, hy: 47, uA: 78, lA: 72 }, w: { leg: 19, arm: 16, torso: 32, hand: 10 } },
    H: { key: "H", name: "He", color: "#10E8F8", dir: 1, S: 1.36, shoulderRaise: 0, rich: { type: "jacket", sh: 30, hip: 22 },
         len: { uL: 92, lL: 90, torso: 118, neck: 14, hx: 44, hy: 49, uA: 76, lA: 70 }, w: { leg: 24, arm: 19, torso: 52, hand: 12 } },
    S: { key: "S", name: "She", color: "#F82890", dir: -1, S: 1.30, shoulderRaise: 2, rich: { type: "coat", sh: 21, hip: 22, hem: 46 },
         len: { uL: 88, lL: 86, torso: 108, neck: 16, hx: 39, hy: 47, uA: 70, lA: 66 }, w: { leg: 18, arm: 15, torso: 36, hand: 10 } },
    C: { key: "C", name: "Stranger", color: "#FFC400", dir: -1, S: 1.0, shoulderRaise: 4,
         len: { uL: 94, lL: 94, torso: 112, neck: 12, hx: 44, hy: 46, uA: 76, lA: 70 }, w: { leg: 21, arm: 17, torso: 35, hand: 10.5 } },
  };

  // ------------------------------------------------------------------ expressions
  // All values are continuous so any two expressions can be blended.
  //  browY: brow height (negative = up, units of head height)   innerRaise: inner end higher than outer (worry/sad)
  //  curve: arch (+) / dip (-)   wave: wobble (worry)   eyeR: eye size   closed: 0 dot .. 1 happy arc (^ ^)
  //  gx, gy: default gaze (-1..1)
  const EXPR = {
    eager:        { browY: -0.56, innerRaise: 0.00, curve: 0.35, wave: 0.00, browLen: 0.62, eyeR: 0.21, closed: 0, gx: 0.55, gy: -0.35, lid: 0.04, lidTilt: 0.0, mw: 0.30, mo: 0.42, mc: 0.75, mwave: 0, blush: 0.55 },
    worried:      { browY: -0.50, innerRaise: 0.60, curve: 0.00, wave: 0.10, browLen: 0.62, eyeR: 0.18, closed: 0, gx: 0.10, gy: 0.30, lid: 0.18, lidTilt: -0.45, mw: 0.20, mo: 0.06, mc: -0.30, mwave: 0.6, blush: 0.0 },
    disappointed: { browY: -0.42, innerRaise: 0.80, curve: -0.10, wave: 0.00, browLen: 0.62, eyeR: 0.18, closed: 0, gx: 0.15, gy: 1.00, lid: 0.46, lidTilt: -0.55, mw: 0.22, mo: 0.00, mc: -0.75, mwave: 0, blush: 0.0 },
    determined:   { browY: -0.46, innerRaise: -0.45, curve: 0.00, wave: 0.00, browLen: 0.66, eyeR: 0.18, closed: 0, gx: 1.00, gy: 0.00, lid: 0.36, lidTilt: 0.60, mw: 0.20, mo: 0.00, mc: 0.10, mwave: 0, blush: 0.0 },
    joy:          { browY: -0.66, innerRaise: 0.00, curve: 0.25, wave: 0.00, browLen: 0.62, eyeR: 0.20, closed: 1, gx: 0, gy: 0, lid: 0, lidTilt: 0, mw: 0.40, mo: 0.75, mc: 1.00, mwave: 0, blush: 0.9 },
    surprised:    { browY: -0.74, innerRaise: 0.10, curve: 0.40, wave: 0.00, browLen: 0.62, eyeR: 0.24, closed: 0, gx: 0.40, gy: 0.00, lid: 0.00, lidTilt: 0, mw: 0.13, mo: 0.62, mc: 0.00, mwave: 0, blush: 0.2 },
  };
  const expr = name => Object.assign({}, EXPR[name]);
  const mixExpr = (a, b, k) => { const o = {}; for (const key in a) o[key] = a[key] + (b[key] - a[key]) * k; return o; };

  // ------------------------------------------------------------------ build
  let UID = 0;
  function hairPath(key, hx, hy) {
    const q = (x, y) => `${(x * hx).toFixed(1)},${(y * hy).toFixed(1)}`;
    if (key === "A") // messy spikes: always in a hurry
      return `M${q(-0.98, 0.12)} C${q(-1.06, -0.62)} ${q(-0.62, -1.12)} ${q(0.02, -1.08)} L${q(0.22, -1.34)} L${q(0.32, -1.04)} L${q(0.60, -1.22)} L${q(0.57, -0.95)} L${q(0.90, -0.98)} L${q(0.72, -0.76)} Q${q(0.45, -0.84)} ${q(0.22, -0.88)} L${q(0.08, -0.74)} L${q(-0.02, -0.90)} Q${q(-0.42, -0.84)} ${q(-0.64, -0.36)} Q${q(-0.76, -0.04)} ${q(-0.80, 0.22)} Z`;
    if (key === "B") // neat side part (+ bun drawn behind the head)
      return `M${q(-1.0, 0.32)} C${q(-1.1, -0.52)} ${q(-0.6, -1.1)} ${q(0.1, -1.04)} C${q(0.72, -1.0)} ${q(1.02, -0.62)} ${q(1.0, -0.40)} Q${q(0.62, -0.74)} ${q(0.12, -0.88)} Q${q(-0.32, -0.78)} ${q(-0.56, -0.34)} Q${q(-0.64, 0.0)} ${q(-0.72, 0.36)} Z`;
    if (key === "H") // textured short hair with a swept fringe
      return `M${q(-0.98, 0.10)} C${q(-1.06, -0.70)} ${q(-0.58, -1.14)} ${q(0.06, -1.10)} C${q(0.50, -1.12)} ${q(0.92, -0.86)} ${q(1.00, -0.50)} L${q(0.80, -0.62)} L${q(0.74, -0.44)} Q${q(0.48, -0.66)} ${q(0.18, -0.72)} L${q(0.10, -0.58)} L${q(-0.04, -0.74)} Q${q(-0.40, -0.70)} ${q(-0.62, -0.30)} Q${q(-0.78, -0.02)} ${q(-0.82, 0.20)} Z`;
    if (key === "S") // soft fringe framing the face
      return `M${q(-1.02, 0.30)} C${q(-1.10, -0.62)} ${q(-0.60, -1.12)} ${q(0.10, -1.08)} C${q(0.70, -1.04)} ${q(1.04, -0.66)} ${q(1.02, -0.20)} Q${q(0.86, -0.56)} ${q(0.50, -0.70)} Q${q(0.30, -0.48)} ${q(0.06, -0.62)} Q${q(-0.36, -0.80)} ${q(-0.60, -0.30)} Q${q(-0.70, 0.0)} ${q(-0.74, 0.32)} Z`;
    if (key === "M") // short, neat
      return `M${q(-0.98, 0.05)} C${q(-1.04, -0.72)} ${q(-0.55, -1.10)} ${q(0.10, -1.06)} C${q(0.62, -1.02)} ${q(0.96, -0.72)} ${q(0.96, -0.40)} Q${q(0.62, -0.64)} ${q(0.20, -0.70)} Q${q(-0.30, -0.64)} ${q(-0.62, -0.28)} Q${q(-0.80, -0.04)} ${q(-0.84, 0.18)} Z`;
    if (key === "W") // pulled back to a low bun (bun drawn behind the head)
      return `M${q(-1.0, 0.45)} C${q(-1.08, -0.52)} ${q(-0.62, -1.10)} ${q(0.08, -1.05)} C${q(0.68, -1.0)} ${q(1.0, -0.66)} ${q(0.98, -0.42)} Q${q(0.55, -0.80)} ${q(0.05, -0.86)} Q${q(-0.40, -0.80)} ${q(-0.66, -0.30)} Q${q(-0.78, 0.10)} ${q(-0.80, 0.50)} Z`;
    return `M${q(-1.04, -0.22)} C${q(-1.04, -1.25)} ${q(1.04, -1.25)} ${q(1.04, -0.22)} Q${q(0, -0.40)} ${q(-1.04, -0.22)} Z`; // C: beanie
  }
  function poly(parent, color, w) {
    return el("polyline", { fill: "none", stroke: color, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, parent);
  }

  function make(parent, key, opts) {
    const D = DEFS[key], S = D.S * ((opts && opts.scale) || 1), L = D.len;
    const g = el("g", opts && opts.id ? { id: opts.id } : {}, parent);
    const P = {};
    const LINE = !!(opts && opts.line), LW = "#F4F5F7";
    const pair = (a, b) => ({ setAttribute(k, v) { a.setAttribute(k, v); b.setAttribute(k, v); } });
    const poly2 = (c, w) => LINE ? pair(poly(g, LW, w), poly(g, c === FAR ? "#0B0913" : BG, Math.max(2, w - 7))) : poly(g, c, w);
    const hand2 = (c, r) => LINE ? pair(el("circle", { r, fill: LW }, g), el("circle", { r: Math.max(1, r - 3.5), fill: c === FAR ? "#0B0913" : BG }, g)) : el("circle", { r, fill: c }, g);
    P.armF = poly2(FAR, D.w.arm * S); P.handF = hand2(FAR, D.w.hand * S);
    P.legF = poly2(FAR, D.w.leg * S);
    P.torso = LINE ? pair(el("line", { stroke: LW, "stroke-width": D.w.torso * S, "stroke-linecap": "round" }, g), el("line", { stroke: BG, "stroke-width": D.w.torso * S - 7, "stroke-linecap": "round" }, g))
                   : el("line", { stroke: BODY, "stroke-width": D.w.torso * S, "stroke-linecap": "round" }, g);
    P.leg = poly2(BODY, D.w.leg * S);
    P.head = el("g", {}, g);
    const hx = L.hx * S, hy = L.hy * S, u0 = Math.min(hx, hy), uid = "k" + (++UID);
    const INK = LINE ? LW : "#1C1828", HAIRF = LINE ? BG : INK, HAIRS = LINE ? LW : D.color;
    if (key === "B") el("circle", { cx: -0.98 * hx, cy: -0.50 * hy, r: 0.30 * hx, fill: HAIRF, stroke: HAIRS, "stroke-width": 2.2, "stroke-opacity": 0.85 }, P.head); // bun, behind the head
    if (key === "S") el("path", { d: `M${-0.9 * hx},${-0.5 * hy} C${-1.35 * hx},${0.2 * hy} ${-1.25 * hx},${1.3 * hy} ${-0.55 * hx},${1.75 * hy} Q${-0.2 * hx},${1.5 * hy} ${-0.1 * hx},${1.0 * hy} Q${-0.3 * hx},${0.4 * hy} ${-0.2 * hx},${-0.2 * hy} Z`, fill: HAIRF, stroke: HAIRS, "stroke-width": 2.2, "stroke-opacity": 0.85 }, P.head); // long hair, behind the head
    if (key === "W") el("circle", { cx: -0.95 * hx, cy: 0.36 * hy, r: 0.34 * hx, fill: HAIRF, stroke: HAIRS, "stroke-width": LINE ? 3.5 : 2.2 }, P.head); // low bun at the nape
    el("ellipse", LINE ? { rx: hx, ry: hy, fill: BG, stroke: LW, "stroke-width": 4 } : { rx: hx, ry: hy, fill: "url(#headShade)" }, P.head);
    P.blush = [0, 1].map(() => el("ellipse", { fill: "#FF7AA8", opacity: 0 }, P.head));
    P.nose = el("path", { opacity: 0, fill: "none", stroke: "#B2B6C2", "stroke-width": 0.07 * u0, "stroke-linecap": "round" }, P.head);
    const mcp = el("clipPath", { id: uid + "m" }, P.head); P.mclip = el("path", {}, mcp);
    P.mouth = el("path", { fill: LINE ? BG : INK, stroke: INK, "stroke-width": 0.075 * u0, "stroke-linejoin": "round", "stroke-linecap": "round" }, P.head);
    P.tongue = el("ellipse", { fill: "#FF6F91", display: LINE ? "none" : "inline", "clip-path": `url(#${uid}m)` }, P.head);
    P.eyes = [0, 1].map(i => {
      const eg = el("g", {}, P.head), cp = el("clipPath", { id: uid + "e" + i }, P.head), cpe = el("ellipse", {}, cp);
      const iris = el("ellipse", { fill: INK }, eg), h1 = el("circle", { fill: LINE ? BG : "#fff" }, eg), h2 = el("circle", { fill: LINE ? BG : "#fff", display: LINE ? "none" : "inline" }, eg);
      const lid = el("polygon", { fill: LINE ? BG : "#F1F2F5", "clip-path": `url(#${uid}e${i})` }, eg);
      const lash = el("path", { fill: "none", stroke: INK, "stroke-width": 0.075 * u0, "stroke-linecap": "round", "clip-path": `url(#${uid}e${i})` }, eg);
      const arc = el("path", { fill: "none", stroke: INK, "stroke-width": 0.09 * u0, "stroke-linecap": "round" }, eg);
      return { cpe, iris, h1, h2, lid, lash, arc };
    });
    P.hair = el("path", { d: hairPath(key, hx, hy), fill: HAIRF, stroke: HAIRS, "stroke-width": LINE ? 3.5 : 2.2, "stroke-opacity": LINE ? 1 : 0.85, "stroke-linejoin": "round" }, P.head);
    P.brow = [0, 1].map(() => el("path", { fill: "none", stroke: INK, "stroke-width": 0.11 * u0, "stroke-linecap": "round" }, P.head));

    const R = D.rich ? (() => {
      const back = el("g", {}, g), body = el("g", {}, g), front = el("g", {}, g);
      g.insertBefore(back, g.firstChild); g.insertBefore(body, P.head); g.appendChild(front);
      for (const k of ["armF", "handF", "legF", "torso", "leg"]) P[k].setAttribute("display", "none");
      const sh2 = D.color, CL = "url(#clothShade)", CLD = "#BFC4CD";
      const mk1 = (par, f) => el("path", { fill: f, stroke: "none" }, par);
      const mk = (par, f) => { const a = mk1(par, f), b = mk1(par, f); return { setAttribute(k, v) { if (k !== "d") { a.setAttribute(k, v); b.setAttribute(k, v); return; } const [d1, d2] = v.split("|"); a.setAttribute("d", d1); b.setAttribute("d", d2 || ""); } }; };
      return { armF: mk(back, CLD), handF: mk(back, CLD), legF: mk(back, CLD), shoeF: mk(back, "#AEB3BD"),
        neck: mk(body, BODY), leg: mk(body, BODY), shoe: mk(body, "#E2E5EA"), torso: mk(body, CL),
        trim: el("path", { fill: "none", stroke: sh2, "stroke-width": 3.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, body),
        arm: mk(front, CL), hand: mk(front, BODY), cuff: el("path", { fill: "none", stroke: sh2, "stroke-width": 3, "stroke-linecap": "round" }, front) };
    })() : null;
    const cap = (a, b, w0, w1) => { // tapered capsule a->b
      const dx = b[0] - a[0], dy = b[1] - a[1], L0 = Math.hypot(dx, dy) || 1, nx = -dy / L0, ny = dx / L0, f = v => v.toFixed(1);
      return `M${f(a[0] + nx * w0)},${f(a[1] + ny * w0)} L${f(b[0] + nx * w1)},${f(b[1] + ny * w1)} A${f(w1)},${f(w1)} 0 0 0 ${f(b[0] - nx * w1)},${f(b[1] - ny * w1)} L${f(a[0] - nx * w0)},${f(a[1] - ny * w0)} A${f(w0)},${f(w0)} 0 0 0 ${f(a[0] + nx * w0)},${f(a[1] + ny * w0)} Z`;
    };
    function drawRich(dir, hip, top, sh, lg, lf, ag, af, hc) {
      P.arm.setAttribute("display", "none"); P.hand.setAttribute("display", "none");
      const r = D.rich, f = v => v.toFixed(1), W = (v) => v * S;
      const ax = top[0] - hip[0], ay = top[1] - hip[1], al = Math.hypot(ax, ay), ux = ax / al, uy = ay / al, nx = -uy * dir, ny = ux * dir; // torso axis + forward normal
      const P2 = (p, a, n) => [p[0] + ux * a + nx * n, p[1] + uy * a + ny * n];
      const legW = D.w.leg * S / 2;
      R.leg.setAttribute("d", cap(lg[0], lg[1], legW * 1.05, legW * 0.85) + "|" + cap(lg[1], lg[2], legW * 0.85, legW * 0.62));
      R.legF.setAttribute("d", cap(lf[0], lf[1], legW * 1.05, legW * 0.85) + "|" + cap(lf[1], lf[2], legW * 0.85, legW * 0.62));
      const shoe = ft => `M${f(ft[0] - dir * W(8))},${f(ft[1] - W(9))} Q${f(ft[0] + dir * W(22))},${f(ft[1] - W(11))} ${f(ft[0] + dir * W(24))},${f(ft[1] + W(1))} L${f(ft[0] - dir * W(10))},${f(ft[1] + W(1))} Z`;
      R.shoe.setAttribute("d", shoe(lg[2])); R.shoeF.setAttribute("d", shoe(lf[2]));
      R.neck.setAttribute("d", cap(top, [hc[0], hc[1] + L.hy * S * 0.6], W(9), W(8)));
      const armW = D.w.arm * S / 2;
      R.arm.setAttribute("d", cap(ag[0], ag[1], armW * 1.1, armW * 0.9) + "|" + cap(ag[1], ag[2], armW * 0.9, armW * 0.75));
      R.armF.setAttribute("d", cap(af[0], af[1], armW * 1.1, armW * 0.9) + "|" + cap(af[1], af[2], armW * 0.9, armW * 0.75));
      const hand = h => `M${f(h[0] - W(9))},${f(h[1])} a${f(W(9))},${f(W(10))} 0 1 0 ${f(W(18))},0 a${f(W(9))},${f(W(10))} 0 1 0 ${f(-W(18))},0 Z`;
      R.hand.setAttribute("d", hand(ag[2])); R.handF.setAttribute("d", hand(af[2]));
      const cuffAt = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), px = -dy / l * armW * 0.85, py = dx / l * armW * 0.85, c = [b[0] - dx / l * W(10), b[1] - dy / l * W(10)]; return `M${f(c[0] + px)},${f(c[1] + py)} L${f(c[0] - px)},${f(c[1] - py)}`; };
      R.cuff.setAttribute("d", cuffAt(ag[1], ag[2]));
      // torso garment, built along the torso axis (a: up from hip, n: toward the front)
      const shW = W(r.sh), hpW = W(r.hip), TL = al;
      if (r.type === "jacket") {
        const pts = [P2(hip, -W(10), -hpW), P2(hip, TL * 0.55, -shW * 0.95), P2(hip, TL + W(6), -shW * 0.55), P2(hip, TL + W(4), shW * 0.35), P2(hip, TL * 0.6, shW * 0.95), P2(hip, -W(10), hpW)];
        R.torso.setAttribute("d", `M${f(pts[0][0])},${f(pts[0][1])} Q${f(pts[1][0])},${f(pts[1][1])} ${f(pts[2][0])},${f(pts[2][1])} L${f(pts[3][0])},${f(pts[3][1])} Q${f(pts[4][0])},${f(pts[4][1])} ${f(pts[5][0])},${f(pts[5][1])} Z`);
        const z0 = P2(hip, TL - W(4), shW * 0.42), z1 = P2(hip, -W(8), hpW * 0.85), c0 = P2(hip, TL + W(4), -shW * 0.1), c1 = P2(hip, TL - W(22), shW * 0.55);
        R.trim.setAttribute("d", `M${f(z0[0])},${f(z0[1])} L${f(z1[0])},${f(z1[1])} M${f(c0[0])},${f(c0[1])} L${f(c1[0])},${f(c1[1])} L${f(z0[0])},${f(z0[1])} M${f(P2(hip, -W(4), -hpW)[0])},${f(P2(hip, -W(4), -hpW)[1])} L${f(P2(hip, -W(4), hpW)[0])},${f(P2(hip, -W(4), hpW)[1])}`);
      } else {
        const hem = W(r.hem), hl = Math.hypot(lg[1][0] - hip[0], lg[1][1] - hip[1]) * 0.85;
        const pts = [P2(hip, -hl, -hem), P2(hip, TL * 0.45, -shW * 0.9), P2(hip, TL + W(6), -shW * 0.55), P2(hip, TL + W(4), shW * 0.45), P2(hip, TL * 0.5, shW * 0.85), P2(hip, -hl, hem)];
        const mid = P2(hip, -hl - W(6), 0);
        R.torso.setAttribute("d", `M${f(pts[0][0])},${f(pts[0][1])} Q${f(pts[1][0])},${f(pts[1][1])} ${f(pts[2][0])},${f(pts[2][1])} L${f(pts[3][0])},${f(pts[3][1])} Q${f(pts[4][0])},${f(pts[4][1])} ${f(pts[5][0])},${f(pts[5][1])} Q${f(mid[0])},${f(mid[1])} ${f(pts[0][0])},${f(pts[0][1])} Z`);
        const b0 = P2(hip, TL * 0.3, -shW * 0.85), b1 = P2(hip, TL * 0.3, shW * 0.8), c0 = P2(hip, TL + W(4), -shW * 0.1), c1 = P2(hip, TL - W(16), shW * 0.5);
        R.trim.setAttribute("d", `M${f(b0[0])},${f(b0[1])} L${f(b1[0])},${f(b1[1])} M${f(c0[0])},${f(c0[1])} L${f(c1[0])},${f(c1[1])} M${f(pts[0][0])},${f(pts[0][1])} Q${f(mid[0])},${f(mid[1])} ${f(pts[5][0])},${f(pts[5][1])}`);
      }
    }
    function setFace(e) {
      const u = u0, travel = 0.10 * u, exs = [0.02 * hx, 0.52 * hx], ey = -0.04 * hy;
      for (let i = 0; i < 2; i++) {
        const E = P.eyes[i], sx = i === 1 ? 0.82 : 1, inner = i === 0 ? 1 : -1;
        const cx = exs[i] + e.gx * travel, cy = ey + e.gy * travel * 0.8;
        const rxB = e.eyeR * u * 0.82 * sx, ryB = e.eyeR * u * 1.12, open = 1 - clamp(e.closed);
        E.iris.setAttribute("cx", cx.toFixed(2)); E.iris.setAttribute("cy", cy.toFixed(2));
        E.iris.setAttribute("rx", rxB.toFixed(2)); E.iris.setAttribute("ry", (ryB * Math.max(0.02, 1 - 0.95 * clamp(e.closed * 1.4))).toFixed(2));
        E.h1.setAttribute("cx", (cx + 0.28 * rxB).toFixed(2)); E.h1.setAttribute("cy", (cy - 0.38 * ryB).toFixed(2)); E.h1.setAttribute("r", (0.34 * rxB * open).toFixed(2));
        E.h2.setAttribute("cx", (cx - 0.24 * rxB).toFixed(2)); E.h2.setAttribute("cy", (cy + 0.32 * ryB).toFixed(2)); E.h2.setAttribute("r", (0.15 * rxB * open).toFixed(2));
        E.cpe.setAttribute("cx", cx.toFixed(2)); E.cpe.setAttribute("cy", cy.toFixed(2)); E.cpe.setAttribute("rx", (rxB * 1.25).toFixed(2)); E.cpe.setAttribute("ry", (ryB * 1.25).toFixed(2));
        const lidY = cy - ryB + 2 * ryB * e.lid, xIn = cx + inner * 1.6 * rxB, xOut = cx - inner * 1.6 * rxB;
        const yIn = lidY + e.lidTilt * 0.55 * ryB, yOut = lidY - e.lidTilt * 0.55 * ryB, top = cy - 3 * ryB;
        E.lid.setAttribute("points", `${xOut.toFixed(2)},${yOut.toFixed(2)} ${xIn.toFixed(2)},${yIn.toFixed(2)} ${xIn.toFixed(2)},${top.toFixed(2)} ${xOut.toFixed(2)},${top.toFixed(2)}`);
        E.lid.setAttribute("opacity", open.toFixed(2));
        E.lash.setAttribute("d", `M${xOut.toFixed(2)},${yOut.toFixed(2)} L${xIn.toFixed(2)},${yIn.toFixed(2)}`);
        E.lash.setAttribute("opacity", (clamp(e.lid * 6) * open).toFixed(2));
        E.arc.setAttribute("d", `M${(cx - 1.1 * rxB).toFixed(2)},${(cy + 0.25 * ryB).toFixed(2)} Q${cx.toFixed(2)},${(cy - 0.95 * ryB).toFixed(2)} ${(cx + 1.1 * rxB).toFixed(2)},${(cy + 0.25 * ryB).toFixed(2)}`);
        E.arc.setAttribute("opacity", clamp(e.closed * 1.6 - 0.3).toFixed(2));
        // brow: inner end faces the other eye
        const bl = e.browLen * 0.62 * hx, by = e.browY * hy, bx = exs[i] + e.gx * travel * 0.3;
        const bIn = bx + inner * bl / 2, bOut = bx - inner * bl / 2, yBo = by, yBi = by - e.innerRaise * 0.34 * hy;
        const midx = (bIn + bOut) / 2, midy = (yBi + yBo) / 2 - e.curve * 0.30 * hy, w = e.wave * 0.30 * hy;
        P.brow[i].setAttribute("d", e.wave > 0.02
          ? `M${bIn.toFixed(2)},${yBi.toFixed(2)} C${(bIn + (bOut - bIn) * 0.33).toFixed(2)},${(yBi - w).toFixed(2)} ${(bIn + (bOut - bIn) * 0.66).toFixed(2)},${(midy + w).toFixed(2)} ${bOut.toFixed(2)},${yBo.toFixed(2)}`
          : `M${bIn.toFixed(2)},${yBi.toFixed(2)} Q${midx.toFixed(2)},${midy.toFixed(2)} ${bOut.toFixed(2)},${yBo.toFixed(2)}`);
        P.blush[i].setAttribute("cx", (exs[i] + 0.04 * hx).toFixed(2)); P.blush[i].setAttribute("cy", (0.30 * hy).toFixed(2));
        P.blush[i].setAttribute("rx", (0.16 * hx * sx).toFixed(2)); P.blush[i].setAttribute("ry", (0.07 * hy).toFixed(2));
        P.blush[i].setAttribute("opacity", (0.42 * e.blush).toFixed(2));
      }
      // mouth: corners rise with a smile, lower lip drops with openness, tongue shows when open
      const mx = 0.34 * hx, my = 0.46 * hy, w = Math.max(0.04, e.mw) * hx;
      const cy2 = my - e.mc * 0.10 * hy, upY = my + e.mc * 0.03 * hy, lowY = my + e.mo * 0.34 * hy + Math.max(0, e.mc) * 0.08 * hy, wv = e.mwave * 0.06 * hy;
      const d = `M${(mx - w).toFixed(2)},${cy2.toFixed(2)} C${(mx - w / 3).toFixed(2)},${(upY - wv).toFixed(2)} ${(mx + w / 3).toFixed(2)},${(upY + wv).toFixed(2)} ${(mx + w).toFixed(2)},${cy2.toFixed(2)} Q${mx.toFixed(2)},${lowY.toFixed(2)} ${(mx - w).toFixed(2)},${cy2.toFixed(2)} Z`;
      P.mouth.setAttribute("d", d); P.mclip.setAttribute("d", d);
      P.tongue.setAttribute("cx", (mx + 0.08 * w).toFixed(2)); P.tongue.setAttribute("cy", (my + e.mo * 0.24 * hy).toFixed(2));
      P.tongue.setAttribute("rx", (w * 0.55).toFixed(2)); P.tongue.setAttribute("ry", Math.max(0.01, e.mo * 0.14 * hy).toFixed(2));
      P.tongue.setAttribute("opacity", clamp((e.mo - 0.15) * 3).toFixed(2));
      P.nose.setAttribute("d", `M${(0.74 * hx).toFixed(2)},${(0.10 * hy).toFixed(2)} q${(0.09 * hx).toFixed(2)},${(0.10 * hy).toFixed(2)} ${(-0.02 * hx).toFixed(2)},${(0.16 * hy).toFixed(2)}`);
    }
    P.arm = poly2(BODY, D.w.arm * S); P.hand = hand2(BODY, D.w.hand * S);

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
      const hipY = st.hipY != null ? st.hipY - (st.lift || 0) : ground - (st.lift || 0) - Math.max(drop(l1U, l1L), drop(l2U, l2L)); // hipY: sitting
      const hip = [st.x, hipY], lr = lean * D2R;
      const top = [hip[0] + Math.sin(lr) * L.torso * S * dir, hip[1] - Math.cos(lr) * L.torso * S];
      const hr = lean + tilt;
      const hc = [top[0] + Math.sin(hr * D2R) * (L.neck * S + L.hy * S * 0.92) * dir, top[1] - Math.cos(hr * D2R) * (L.neck * S + L.hy * S * 0.92)];
      const sh = [top[0], top[1] + 10 * S - (st.shoulderRaise != null ? st.shoulderRaise : D.shoulderRaise) * S]; // shoulderRaise: tension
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
      if (R) drawRich(dir, hip, top, sh, lg, lf, ag, af, hc);
      return { hand: ag[2], hand2: af[2], head: hc, top, hip, shoulder: sh, foot: lg[2], foot2: lf[2], S };
    }

    return { g, draw, def: D, S };
  }

  // ------------------------------------------------------------------ filters (colored halo per character)
  function addFilters(defs) {
    const cs = el("linearGradient", { id: "clothShade", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
    el("stop", { offset: "0", "stop-color": "#FFFFFF" }, cs); el("stop", { offset: "1", "stop-color": "#D3D8E0" }, cs);
    const hs = el("radialGradient", { id: "headShade", cx: "0.38", cy: "0.30", r: "0.78" }, defs);
    el("stop", { offset: "0", "stop-color": "#FFFFFF" }, hs); el("stop", { offset: "0.65", "stop-color": "#F0F2F5" }, hs); el("stop", { offset: "1", "stop-color": "#D5D9E1" }, hs);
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
