import * as T from "three";
import { Rig as Joints } from "./rig.ts";
import { v, lerp, rx, ry, rz, arc, at } from "../man/rig.js";
// our moves think in Z up, facing -Y. The body thinks in Y up, facing +Z.
const C = new T.Quaternion().setFromAxisAngle(v(1, 0, 0), Math.PI / 2), Ci = C.clone().invert();
const inP = p => v(p.x, p.z, -p.y), outP = p => v(p.x, -p.z, p.y), inQ = q => Ci.clone().multiply(q).multiply(C), outQ = q => C.clone().multiply(q).multiply(Ci);
const sub = (a, b) => a.clone().sub(b), add = (a, b) => a.clone().add(b), inv = q => q.clone().invert(), X = (a, b) => v(0, 0, 0).crossVectors(a, b);
const spin = (from, to, axis) => { const a = axis.clone().normalize(), f = from.clone().addScaledVector(a, -from.dot(a)), t = to.clone().addScaledVector(a, -to.dot(a)); if (f.length() < 1e-4 || t.length() < 1e-4) return new T.Quaternion(); f.normalize(); t.normalize(); return new T.Quaternion().setFromAxisAngle(a, Math.atan2(X(f, t).dot(a), f.dot(t))); };
const basis = (a, b) => { const c = X(a, b).normalize(), n = X(c, a).normalize(); return new T.Matrix4().makeBasis(a.clone().normalize(), n, c); };
const frame = (a0, b0, a1, b1) => new T.Quaternion().setFromRotationMatrix(basis(a1, b1).multiply(basis(a0, b0).invert()));
function bend(a, b, l1, l2, pole) { const d = sub(b, a), L = Math.min(d.length(), (l1 + l2) * 0.9995), u = d.normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(l1 * l1 - x * x, 0)), q = pole.clone().addScaledVector(u, -pole.dot(u)).normalize(); return a.clone().addScaledVector(u, x).addScaledVector(q, h); }
const gunzip = async b64 => { const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); };
export async function loadBody(pack) {
  const M = pack.m, buf = await gunzip(pack.b), n = M.n; u = new Uint8Array(buf); let o = 0;
  const d16 = (k, s) => { const N = k * s, r = new Uint16Array(N); for (let c = 0; c < s; c++) { let a = 0; for (let i = 0; i < k; i++) { const j = c * k + i, z = u[o + j] << 8 | u[o + N + j], d = z & 1 ? -((z + 1) >> 1) : z >> 1; a = (a + d) & 65535; r[i * s + c] = a; } } o += 2 * N; return r; };
  const d8 = (s, sg) => { const r = new Uint8Array(n * s); for (let c = 0; c < s; c++) { let a = 0; for (let i = 0; i < n; i++) { a = (a + u[o++]) & 255; r[i * s + c] = a; } } return sg ? new Int8Array(r.buffer) : r; };
  const q = d16(n, 3), X_ = d16(M.t * 3, 1), I = d8(4), W = d8(4), N = d8(3, 1), SN = d8(3, 1), g3 = d8(3), w3 = d8(3), sh = d8(2), P = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) P[i] = M.lo[i % 3] + q[i] / 65535 * (M.hi[i % 3] - M.lo[i % 3]);
  const g = new T.BufferGeometry(), A = (k, a, s, nz) => g.setAttribute(k, new T.BufferAttribute(a, s, nz)); g.setIndex(new T.BufferAttribute(X_, 1)); A("position", P, 3); A("rest", P, 3); A("normal", N, 3, true); A("swell", SN, 3, true); A("skinIndex", I, 4); A("skinWeight", W, 4, true); A("g3", g3, 3); A("w3", w3, 3, true); A("shade", sh, 2, true);
  return new Body(g, M);
}
export class Body {
  constructor(g, M) {
    const meta = M.meta; this.geo = g; this.groups = M.groups; this.J = new Joints(meta); this.P = Object.fromEntries(this.J.joints.map(j => [j.name, j.position])); this.i = n => this.J.index.get(n);
    this.nodes = this.J.joints.map(j => { const b = new T.Bone(); b.name = j.name; b.position.copy(j.offset); return b; }); this.J.joints.forEach((j, i) => j.parent >= 0 && this.nodes[j.parent].add(this.nodes[i]));
    const P = this.P, D = (a, b) => P[a].distanceTo(P[b]);
    this.TH = D("thigh_l", "shin_l"); this.SH = D("shin_l", "foot_l"); this.UA = D("upper_arm_l", "forearm_l"); this.FA = D("forearm_l", "hand_l"); this.hipMid = add(P.thigh_l, P.thigh_r).multiplyScalar(0.5); this.sole = M.lo[1]; this.tall = M.hi[1] - M.lo[1];
    this.mesh = new T.SkinnedMesh(g); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.group = new T.Group(); this.group.quaternion.copy(C); this.group.add(this.mesh, this.nodes[0]); this.scale = 1;
    this.mesh.bind(new T.Skeleton(this.nodes, this.J.joints.map(j => new T.Matrix4().makeTranslation(-j.position.x, -j.position.y, -j.position.z))), new T.Matrix4());
  }
  // how far the posed body reaches along a direction, from a point: where a pad must be to touch it
  reach(from, dir, ok, step = 5) { this.group.updateMatrixWorld(true); this.mesh.skeleton.update(); const t = v(0, 0, 0), n = this.geo.attributes.position.count; let best = -9; for (let i = 0; i < n; i += step) { this.mesh.getVertexPosition(i, t); t.applyMatrix4(this.mesh.matrixWorld); if (ok && !ok(t)) continue; best = Math.max(best, t.clone().sub(from).dot(dir)); } return best; }
  // o is a pose from moves.js; every length in it is for a 1.677 m body
  pose(o) {
    const J = this.J, P = this.P, k = this.scale, i = this.i, q = J.joints.map(() => new T.Quaternion()), W = {}, len = p => inP(p).multiplyScalar(1 / k);
    const T0 = o.T || 0, T1 = o.C ?? T0, N = o.neck ?? T1, base = o.q ? inQ(o.q) : new T.Quaternion(), pitch = d => base.clone().multiply(new T.Quaternion().setFromAxisAngle(v(1, 0, 0), d * Math.PI / 180));
    const turn = (a, x) => new T.Quaternion().setFromAxisAngle(v(0, 1, 0), (a || 0) * x * Math.PI / 180), set = (n, w, parent) => { W[n] = w; q[i(n)].copy(inv(W[parent] || new T.Quaternion()).multiply(w)); };
    set("pelvis", pitch(T0), "root"); let par = "pelvis"; [1, 2, 3, 4, 5].forEach(n => { const b = "spine_0" + n; set(b, turn(o.tw, n / 5).multiply(pitch(lerp(T0, T1, n / 5))), par); par = b; }); ["neck_01", "neck_02", "head"].forEach((b, n) => { set(b, turn(o.tw, 1 - (n + 1) / 3).multiply(pitch(lerp(T1, N, (n + 1) / 3))), par); par = b; });
    const hip = len(o.hip), rootT = sub(hip, add(P.pelvis, at(W.pelvis, sub(this.hipMid, P.pelvis))));
    const H = {}, S = [["L", "_l", 1], ["R", "_r", -1]];
    for (const [s, e, x] of S) {
      const f = o.feet[s], side = p => { const r = inP(p); r.x *= x; return r; }, hj = add(hip, at(W.pelvis, sub(P["thigh" + e], this.hipMid)));
      const fq = f.q ? inQ(f.q).multiply(new T.Quaternion().setFromAxisAngle(v(0, 1, 0), -x * (o.toein ?? 10) * Math.PI / 180)) : null;
      let ft = len(f.p); if (fq) ft.add(at(fq, v(0, (P.foot_l.y - this.sole) - 0.069 / k, 0)));
      const pole = f.pole ? side(f.pole) : side(v(0.25, -1, 0.1)), kn = bend(hj, ft, this.TH, this.SH, pole), a = P["thigh" + e], b = P["shin" + e], c = P["foot" + e];
      let q1 = arc(sub(b, a), sub(kn, hj)), q2 = arc(sub(c, b), sub(ft, kn)); const mid = add(hj, ft).multiplyScalar(0.5), bd = sub(kn, mid), F = v(0, 0, 1), dir = bd.length() > 0.02 ? bd : pole;
      q1 = spin(at(q1, F), dir, sub(kn, hj)).multiply(q1); q2 = spin(at(q2, F), dir, sub(ft, kn)).multiply(q2);
      set("thigh" + e, q1, "pelvis"); set("shin" + e, q2, "thigh" + e); const FQ = fq || q2.clone().multiply(new T.Quaternion().setFromAxisAngle(v(1, 0, 0), (f.pt || 0) * Math.PI / 180)); set("foot" + e, FQ, "shin" + e);
      set("toes" + e, FQ.clone().multiply(new T.Quaternion().setFromAxisAngle(v(1, 0, 0), (f.toe || 0) * Math.PI / 180)), "foot" + e); H["knee." + s] = kn; H["foot." + s] = ft;
    }
    // arms: the shoulder moves with the arm, so reach, let the girdle follow, and reach again
    const chest = W.spine_05; let arms = {}, R = null, w = null;
    for (let turn = 0; turn < 4; turn++) {
      w = R ? J.world(R, rootT.toArray()) : J.world(q, rootT.toArray());
      for (const [s, e, x] of S) {
        const h = o.hands[s], side = p => { const r = inP(p); r.x *= x; return r; }, sh = w.position[i("upper_arm" + e)], ua = P["upper_arm" + e], fa = P["forearm" + e], ha = P["hand" + e], hp = len(h.p);
        const ep = h.pole ? at(o.poleWorld ? new T.Quaternion() : chest, side(h.pole)) : at(chest, side(v(0.5, 0.6, -1))), el = bend(sh, hp, this.UA, this.FA, ep), d1 = sub(fa, ua), d2 = sub(ha, fa), fore = sub(hp, el);
        const hinge0 = X(d1, d2), hinge = X(sub(el, sh), fore); let q1, q2; q1 = arc(d1, sub(el, sh)); q2 = arc(d2, fore);
        if (hinge.length() > 0.002) { q1 = spin(at(q1, hinge0), hinge, sub(el, sh)).multiply(q1); q2 = spin(at(q2, hinge0), hinge, fore).multiply(q2); }
        const kn0 = sub(P["index_01" + e], P["little_01" + e]), mid0 = sub(P["middle_01" + e], ha), palm0 = X(kn0, mid0).multiplyScalar(-x); let HQ;
        if (h.flat) HQ = frame(mid0, palm0, side(h.flat.dir), side(h.flat.n));
        else { const g = h.grip ? (h.gripWorld ? inP(h.grip) : side(h.grip)) : side(v(-1, 0, 0)); const hq = spin(at(q2, kn0), g, fore).multiply(q2); // then tip the wrist so the knuckles lie along the handle
          HQ = hq.clone(); const kk = at(hq, kn0).normalize(), gg = g.clone().normalize(), full = arc(kk, gg), an = 2 * Math.acos(Math.min(1, Math.abs(full.w))) * 180 / Math.PI; HQ = new T.Quaternion().slerpQuaternions(new T.Quaternion(), full, Math.min(1, (h.tip ?? 28) / Math.max(an, 1e-3))).multiply(hq); }
        // the turn of the palm belongs to the forearm, the tilt to the wrist
        const rel = inv(q2).multiply(HQ), ax = d2.clone().normalize(), t = v(rel.x, rel.y, rel.z).dot(ax), tw = new T.Quaternion(ax.x * t, ax.y * t, ax.z * t, rel.w).normalize(), RQ = q2.clone().multiply(tw);
        q[i("upper_arm" + e)].copy(inv(chest).multiply(q1)); q[i("forearm" + e)].copy(inv(q1).multiply(q2)); q[i("radius" + e)].copy(tw); q[i("hand" + e)].copy(inv(RQ).multiply(HQ));
        if (h.scap) q[i("scapula" + e)].copy(J.compose(i("scapula" + e), { protraction: h.scap * 20 }));
        const cu = h.flat ? 0.05 : h.curl ?? 1, bendf = h.close || [62, 78, 48];
        ["index", "middle", "ring", "little"].forEach(n => [1, 2, 3].forEach(m => { const jn = `${n}_0${m}${e}`; q[i(jn)].copy(J.compose(i(jn), { flexion: bendf[m - 1] * cu })); }));
        const th = h.thumb || { flexion: 22, abduction: 28, rotation: 30 }; q[i("thumb_01" + e)].copy(J.compose(i("thumb_01" + e), Object.fromEntries(Object.entries(th).map(([a, b]) => [a, b * cu])))); q[i("thumb_02" + e)].copy(J.compose(i("thumb_02" + e), { flexion: 32 * cu })); q[i("thumb_03" + e)].copy(J.compose(i("thumb_03" + e), { flexion: 38 * cu }));
        H["elbow." + s] = el; H["kn." + s] = at(HQ, kn0).normalize(); H["pn." + s] = at(HQ, palm0).normalize(); H["reach." + s] = sub(hp, sh).length() - this.UA - this.FA;
      }
      R = J.finish(q.map(a => a.clone()));
    }
    w = J.world(R, rootT.toArray());
    this.nodes.forEach((n, j) => { n.quaternion.copy(R[j]); if (!j) n.position.copy(add(J.joints[0].position, rootT)); });
    this.group.scale.setScalar(k); this.group.updateMatrixWorld(true);
    const out = {}; for (const a in H) out[a] = typeof H[a] === "number" ? H[a] : a.startsWith("kn.") || a.startsWith("pn.") ? outP(H[a]) : outP(H[a]).multiplyScalar(k);
    const pos = n => outP(w.position[i(n)]).multiplyScalar(k); for (const [s, e] of S) { out["wrist." + s] = pos("hand" + e); out["fist." + s] = add(pos("middle_01" + e), outP(H["pn." + s]).multiplyScalar(0.022 * k)); out["toe." + s] = pos("toes" + e); out["upperarm01." + s] = pos("upper_arm" + e); }
    out.head = pos("head"); out.root = pos("pelvis"); this.H = out; return out;
  }
}
