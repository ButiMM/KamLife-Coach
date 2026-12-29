import * as T from "three";
import { v, lerp, rx, rz, at, arc } from "../man/rig.js";
import { Kit } from "./gym.js";
const hip = v(0, 0.3, 0.42), d = v(0, -0.7071, 0.7071), n = v(0, 0.7071, 0.7071), BACK = -52, R = rx(BACK), up = at(R, v(0, 0, 1)), bk = at(R, v(0, 1, 0)), P = (s, o, x = 0) => hip.clone().addScaledVector(d, s).addScaledVector(n, o).add(v(x, 0, 0));
const two = o => ({ L: { ...o, p: o.p }, R: { ...o, p: v(-o.p.x, o.p.y, o.p.z) } });
// p 0 = legs long, 1 = knees at the chest
export const legpress = {
  sole: 0.069,
  pose(p) { const L = lerp(0.775, 0.47, p), a = P(L, 0.045); return { hip, T: BACK, C: BACK + 3, neck: -30, feet: Object.fromEntries([["L", 1], ["R", -1]].map(([s, x]) => [s, { p: v(x * 0.145, a.y, a.z), q: rz(x * 10).premultiply(rx(-135)), pole: v(0.36, 0.7, 0.7) }])), hands: two({ p: v(0.29, 0.13, 0.475), grip: v(0, 0.25, 1), pole: v(0.55, 1, -0.2) }), at: a.addScaledVector(d, this.sole) }; },
  build(g, B) {
    const k = new Kit(g), H = B.pose(this.pose(0.6));
    // the pads go where the body is, so she sits ON them
    const back = B.reach(hip, bk, t => { const s = t.clone().sub(hip).dot(up); return s > 0.12 && s < 0.5 && Math.abs(t.x) < 0.14; }) - 0.006, sq = rx(20), sn = at(sq, v(0, 0, -1)), low = B.reach(hip, sn, t => t.y > 0.12 && t.y < 0.5 && Math.abs(t.x) < 0.2 && t.clone().sub(hip).dot(d) < 0.12) - 0.008;
    const head = B.reach(hip, bk, t => t.clone().sub(hip).dot(up) > 0.72) - 0.004;
    k.cushion(0.44, 0.66, 0.085, hip.clone().addScaledVector(bk, back).addScaledVector(up, 0.4), R); k.cushion(0.27, 0.19, 0.07, hip.clone().addScaledVector(bk, head).addScaledVector(up, 0.86), R);
    const sp = hip.clone().addScaledVector(sn, low).add(v(0, -0.06, 0)).addScaledVector(at(sq, v(0, 1, 0)), 0.0); k.cushion(0.42, 0.34, 0.085, sp, sq.clone().multiply(rx(-90)));
    const bb = s => hip.clone().addScaledVector(bk, back + 0.14).addScaledVector(up, s); k.beam(bb(0.06), bb(0.96), 0.09, 0.06); k.beam(bb(0.86), v(0, bb(0.86).y + 0.02, 0.05), 0.07, 0.06); k.beam(sp.clone().addScaledVector(sn, 0.12), v(0, sp.y - 0.02, 0.05), 0.09, 0.07); k.beam(sp.clone().addScaledVector(sn, 0.125).add(v(0, -0.1, 0)), bb(0.1), 0.07, 0.05);
    const y1 = bb(0.86).y + 0.06, X0 = 0.345, y0 = P(1.32, -0.3).y; [-1, 1].forEach(x => { k.box(0.075, y1 - y0 + 0.2, 0.06, "frame", v(x * X0, (y1 + y0) / 2, 0.036), null, 0.012); [y0 - 0.06, y1 + 0.06].forEach(y => k.box(0.1, 0.09, 0.016, "rubber", v(x * X0, y, 0.008), null, 0.006));
      const a = P(-0.2, -0.3, x * X0), b = P(1.32, -0.3, x * X0); k.tube(a, b, 0.0225, "steel"); k.beam(P(-0.16, -0.375, x * X0), P(1.3, -0.375, x * X0), 0.06, 0.05); [0.02, 0.62, 1.24].forEach(s => k.box(0.03, 0.05, 0.08, "frame", P(s, -0.338, x * X0), rx(45), 0.005)); k.beam(b.clone().add(v(0, -0.02, 0.03)), v(x * X0, y0 - 0.02, 0.05), 0.07, 0.07);
      const st = P(1.12, -0.3, x * X0); k.add(new T.CylinderGeometry(0.036, 0.036, 0.05, 32), "rubber", st, arc(v(0, 1, 0), d)); k.add(new T.CylinderGeometry(0.037, 0.037, 0.012, 32), "orange", st.clone().addScaledVector(d, -0.031), arc(v(0, 1, 0), d)); });
    [y0 - 0.0, y1].forEach(y => k.box(2 * X0, 0.07, 0.055, "frame", v(0, y, 0.036), null, 0.01)); k.box(2 * X0, 0.06, 0.055, "frame", v(0, sp.y - 0.02, 0.036), null, 0.01); const top = P(1.29, -0.3).add(v(0, -0.03, 0.03)); k.box(2 * X0 + 0.07, 0.07, 0.07, "frame", top, null, 0.012);
    // handles stand exactly in her hands
    ["L", "R"].forEach(s => { const u = H["kn." + s].clone(); if (u.z < 0) u.negate(); const c = H["fist." + s].clone().addScaledVector(u, -0.022); const q = arc(v(0, 1, 0), u), a = c.clone().addScaledVector(u, -0.07), low = v(c.x * 1.02, c.y - 0.01, 0.2); k.add(new T.CapsuleGeometry(0.0165, 0.105, 6, 24), "rubber", c, q); k.add(new T.CylinderGeometry(0.02, 0.02, 0.012, 24), "orange", a, q); k.tube(a, low, 0.013, "steel"); k.beam(low.clone().add(v(0, 0, 0.02)), v(Math.sign(c.x) * X0, c.y - 0.01, 0.06), 0.05, 0.05); });
    // the sled
    const sl = new T.Group(); sl.userData.moves = 1; g.add(sl); sl.quaternion.copy(rx(45)); const s = new Kit(sl), t = 0.02; s.box(0.72, 0.5, t, "tread", v(0, 0, t / 2), null, 0.006); [-1, 1].forEach(x => { s.box(0.03, 0.54, 0.05, "frame", v(x * 0.37, 0, 0.018), null, 0.008); s.box(0.05, 0.5, 0.05, "frame", v(x * 0.2, 0, 0.045), null, 0.008);
      s.box(0.03, 0.3, 0.36, "frame", v(x * X0, -0.2, 0.2), null, 0.012); s.box(0.004, 0.03, 0.3, "orange", v(x * (X0 + 0.016), -0.14, 0.2), null, 0.002); [0.07, 0.33].forEach(z => { s.add(new T.CylinderGeometry(0.042, 0.042, 0.1, 32), "dark", v(x * X0, -0.345, z), rx(90)); s.add(new T.CylinderGeometry(0.0435, 0.0435, 0.014, 32), "steel", v(x * X0, -0.345, z - 0.045), rx(90)); });
      s.tube(v(x * 0.36, -0.07, 0.25), v(x * 0.62, -0.07, 0.25), 0.024, "steel"); s.add(new T.CylinderGeometry(0.045, 0.045, 0.016, 32), "dark", v(x * 0.395, -0.07, 0.25), rz(90)); const w = new T.Group(); w.position.set(0, -0.07, 0.25); sl.add(w); const wk = new Kit(w); wk.plate(x * 0.432); wk.plate(x * 0.48); s.add(new T.CylinderGeometry(0.04, 0.04, 0.03, 32), "orange", v(x * 0.52, -0.07, 0.25), rz(90)); });
    s.box(0.76, 0.03, 0.05, "frame", v(0, 0.255, 0.018), null, 0.008); s.box(0.76, 0.03, 0.05, "frame", v(0, -0.255, 0.018), null, 0.008); s.box(0.7, 0.07, 0.07, "frame", v(0, -0.07, 0.25), null, 0.012); s.box(0.7, 0.06, 0.06, "frame", v(0, 0.1, 0.09), null, 0.012); [-1, 1].forEach(x => s.beam(v(x * 0.2, 0.1, 0.1), v(x * 0.2, -0.07, 0.24), 0.05, 0.05));
    return o => { sl.position.copy(o.at).add(at(rx(45), v(0, 0.045, 0))); };
  },
  after: (move, o) => move(o),
};
