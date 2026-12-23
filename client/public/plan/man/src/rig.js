import * as T from "three";
export const v = (x, y, z) => new T.Vector3(x, y, z);
export const lerp = (a, b, t) => a + (b - a) * t;
const D = Math.PI / 180, X = v(1, 0, 0), Yv = v(0, 1, 0), Zv = v(0, 0, 1);
export const rx = d => new T.Quaternion().setFromAxisAngle(X, d * D);
export const ry = d => new T.Quaternion().setFromAxisAngle(Yv, d * D);
export const rz = d => new T.Quaternion().setFromAxisAngle(Zv, d * D);
export const ax = (a, d) => new T.Quaternion().setFromAxisAngle(a, d * D);
export const arc = (a, b) => new T.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
export const at = (q, p) => p.clone().applyQuaternion(q);
const sub = (a, b) => a.clone().sub(b), add = (a, b) => a.clone().add(b);
const spin = (from, to, axis) => {
  const a = axis.clone().normalize(), f = from.clone().addScaledVector(a, -from.dot(a)), t = to.clone().addScaledVector(a, -to.dot(a));
  if (f.length() < 1e-3 || t.length() < 1e-3) return new T.Quaternion(); f.normalize(); t.normalize();
  return new T.Quaternion().setFromAxisAngle(a, Math.atan2(f.clone().cross(t).dot(a), f.dot(t)));
};
function knee(a, b, l1, l2, pole) {
  const d = sub(b, a), L = Math.min(d.length(), (l1 + l2) * 0.9985), u = d.normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(l1 * l1 - x * x, 0));
  const q = pole.clone().addScaledVector(u, -pole.dot(u)).normalize(); return a.clone().addScaledVector(u, x).addScaledVector(q, h);
}
const PARENT = { spine05: "root", spine04: "spine05", spine03: "spine04", spine02: "spine03", spine01: "spine02", neck01: "spine01", neck02: "neck01", neck03: "neck02", head: "neck03" };
["L", "R"].forEach(s => {
  const p = { clavicle: "spine01", shoulder01: "clavicle", upperarm01: "shoulder01", lowerarm01: "upperarm01", lowerarm02: "lowerarm01", wrist: "lowerarm02", upperleg01: "root", lowerleg01: "upperleg01", foot: "lowerleg01", toe: "foot" };
  for (const k in p) PARENT[k + "." + s] = PARENT[p[k]] !== undefined || p[k] === "root" || p[k].startsWith("spine") ? p[k] : p[k] + "." + s;
  for (let f = 1; f < 6; f++) for (let k = 1; k < 4; k++) PARENT[`finger${f}-${k}.${s}`] = k === 1 ? "wrist." + s : `finger${f}-${k - 1}.${s}`;
});
export async function loadBody(buf) {
  const dv = new DataView(buf), hl = dv.getUint32(0, true), M = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl;
  const take = (C, n) => { const a = new C(buf.slice(o, o + n * C.BYTES_PER_ELEMENT)); o += n * C.BYTES_PER_ELEMENT; return a; };
  const idx = take(Uint16Array, M.t * 3), q = take(Uint16Array, M.n * 3), nq = take(Int8Array, M.n * 3), bi = take(Uint8Array, M.n * 4), bw = take(Uint8Array, M.n * 4), mu = take(Uint8Array, M.n * M.muscles.length);
  const P = new Float32Array(M.n * 3); for (let i = 0; i < M.n; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] = M.lo[k] + q[i * 3 + k] / 65535 * (M.hi[k] - M.lo[k]);
  const g = new T.BufferGeometry(); g.setIndex(new T.BufferAttribute(idx, 1)); g.setAttribute("position", new T.BufferAttribute(P, 3)); g.setAttribute("rest", new T.BufferAttribute(P, 3));
  g.setAttribute("normal", new T.BufferAttribute(nq, 3, true)); g.setAttribute("skinIndex", new T.BufferAttribute(bi, 4)); g.setAttribute("skinWeight", new T.BufferAttribute(bw, 4, true)); g.setAttribute("heat", new T.BufferAttribute(new Uint8Array(M.n), 1, true));
  const J = {}; for (const k in M.joint) J[k] = v(...M.joint[k]);
  return { M, g, J, mu };
}
export class Rig {
  constructor(body, material) {
    this.b = body; this.J = body.J; const names = body.M.bones; this.bones = names.map(n => { const b = new T.Bone(); b.name = n; return b; });
    this.mesh = new T.SkinnedMesh(body.g, material); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.group = new T.Group(); this.group.add(this.mesh, ...this.bones);
    this.mesh.bind(new T.Skeleton(this.bones, names.map(n => new T.Matrix4().makeTranslation(...this.J[n].clone().negate().toArray()))), new T.Matrix4());
    const J = this.J, len = (a, b) => J[a].distanceTo(J[b]); this.TH = len("lowerleg01.L", "upperleg01.L"); this.SH = len("foot.L", "lowerleg01.L"); this.UA = len("lowerarm01.L", "upperarm01.L"); this.FA = len("wrist.L", "lowerarm01.L");
    this.hipMid = add(J["upperleg01.L"], J["upperleg01.R"]).multiplyScalar(0.5); this.H = body.M.hi[2]; this.k = this.H / 1.677; this.ankle = J["foot.L"].z;
  }
  light(names, ghost) { const n = this.b.M.muscles, m = this.b.mu, h = this.b.g.attributes.heat, K = n.length, ix = names.map(x => n.indexOf(x)), gx = (ghost || []).map(x => n.indexOf(x)); for (let i = 0; i < h.count; i++) { let a = 0; ix.forEach(k => a = Math.max(a, m[i * K + k])); gx.forEach(k => a = Math.max(a, m[i * K + k] * 0.45)); h.array[i] = a; } h.needsUpdate = true; }
  pose(o) {
    const J = this.J, Q = {}, H = {}, base = o.q || new T.Quaternion(), T0 = o.T || 0, C = o.C ?? T0, N = o.neck ?? C;
    const pitch = d => base.clone().multiply(rx(d)); Q.root = pitch(T0);
    ["spine05", "spine04", "spine03", "spine02", "spine01"].forEach((b, i) => Q[b] = pitch(lerp(T0, C, (i + 1) / 5))); ["neck01", "neck02", "neck03", "head"].forEach((b, i) => Q[b] = pitch(lerp(C, N, (i + 1) / 4)));
    H.root = add(o.hip, at(Q.root, sub(J.root, this.hipMid)));
    const chain = b => { const p = PARENT[b]; H[b] = add(H[p], at(Q[p], sub(J[b], J[p]))); };
    ["spine05", "spine04", "spine03", "spine02", "spine01", "neck01", "neck02", "neck03", "head"].forEach(chain);
    const RC = Q.spine01;
    ["L", "R"].forEach(s => {
      const x = s === "L" ? 1 : -1, S = "." + s, f = o.feet[s], side = p => v(p.x * x, p.y, p.z);
      chain("upperleg01" + S); const hj = H["upperleg01" + S], pole = f.pole ? side(f.pole) : side(v(0.25, -1, 0.1)), kn = knee(hj, f.p, this.TH, this.SH, pole);
      let q1 = arc(sub(J["lowerleg01" + S], J["upperleg01" + S]), sub(kn, hj)), q2 = arc(sub(J["foot" + S], J["lowerleg01" + S]), sub(f.p, kn));
      const mid = add(hj, f.p).multiplyScalar(0.5), bend = sub(kn, mid), F = v(0, -1, 0), dir = bend.length() > 0.03 ? bend : pole;
      q1 = spin(at(q1, F), dir, sub(kn, hj)).multiply(q1); q2 = spin(at(q2, F), dir, sub(f.p, kn)).multiply(q2);
      Q["upperleg01" + S] = q1; Q["lowerleg01" + S] = q2; H["lowerleg01" + S] = add(hj, at(q1, sub(J["lowerleg01" + S], J["upperleg01" + S]))); H["foot" + S] = add(H["lowerleg01" + S], at(q2, sub(J["foot" + S], J["lowerleg01" + S])));
      Q["foot" + S] = f.q ? f.q.clone() : f.pt != null ? q2.clone().multiply(rx(f.pt)) : rz(x * 8); Q["toe" + S] = Q["foot" + S].clone().multiply(rx(f.toe || 0)); chain("toe" + S);
      const h = o.hands[s]; chain("clavicle" + S);
      const rel = at(RC.clone().invert(), sub(h.p, H["clavicle" + S])), up = T.MathUtils.clamp((rel.z + 0.05) / 0.5, 0, 1), fw = T.MathUtils.clamp((-rel.y - 0.25) / 0.35, -0.6, 1) + (h.scap || 0);
      Q["clavicle" + S] = RC.clone().multiply(ry(-x * 24 * up)).multiply(rz(-x * 14 * fw)); Q["shoulder01" + S] = Q["clavicle" + S]; chain("shoulder01" + S); chain("upperarm01" + S);
      const sh = H["upperarm01" + S], ep = h.pole ? at(o.poleWorld ? new T.Quaternion() : RC, side(h.pole)) : at(RC, side(v(0.5, 0.6, -1))), el = knee(sh, h.p, this.UA, this.FA, ep);
      const d1 = sub(J["lowerarm01" + S], J["upperarm01" + S]), d2 = sub(J["wrist" + S], J["lowerarm01" + S]), a1 = arc(d1, sub(el, sh)); let a2 = arc(d2, sub(h.p, el));
      const hinge0 = v(0, 0, 0).crossVectors(d1, d2), hinge = v(0, 0, 0).crossVectors(sub(el, sh), sub(h.p, el)); let A1 = a1; if (hinge.length() > 0.004) A1 = spin(at(a1, hinge0), hinge, sub(el, sh)).multiply(a1);
      const near = a1.clone().slerp(A1, a1.angleTo(A1) > 2.4 ? 0.5 : 0.85); Q["upperarm01" + S] = near; H["lowerarm01" + S] = add(sh, at(near, d1));
      a2 = spin(at(a2, hinge0), hinge.length() > 0.004 ? hinge : at(a1, hinge0), sub(h.p, el)).multiply(a2);
      const fa = sub(h.p, el), knuckle = sub(J["finger2-1" + S], J["finger5-1" + S]); let HQ;
      if (h.flat) { const palmN = v(0, 0, 0).crossVectors(knuckle, sub(J["finger3-1" + S], J["wrist" + S])).multiplyScalar(-x), m = (a, b) => { const c = v(0, 0, 0).crossVectors(a, b).normalize(), n = v(0, 0, 0).crossVectors(c, a).normalize(); return new T.Matrix4().makeBasis(a.clone().normalize(), n, c); };
        const r0 = m(sub(J["finger3-1" + S], J["wrist" + S]), palmN), r1 = m(side(h.flat.dir), side(h.flat.n)); HQ = new T.Quaternion().setFromRotationMatrix(r1.multiply(r0.invert())); }
      else HQ = spin(at(a2, knuckle), h.grip ? (h.gripWorld ? h.grip : side(h.grip)) : side(v(-1, 0, 0)), fa).multiply(a2);
      let tw = a2.clone().invert().multiply(HQ); const fl = 2 * Math.acos(Math.min(1, Math.abs(tw.w)));
      Q["lowerarm01" + S] = h.flat ? a2 : a2.clone().slerp(HQ, 0.2); Q["lowerarm02" + S] = h.flat ? a2.clone() : a2.clone().slerp(HQ, 0.65); chain("lowerarm02" + S); chain("wrist" + S); Q["wrist" + S] = HQ;
      const ka = at(HQ, knuckle).normalize(), cu = h.flat ? 0.06 : h.curl ?? 1;
      for (let n = 2; n < 6; n++) [68, 150, 205].forEach((a, i) => { Q[`finger${n}-${i + 1}${S}`] = ax(ka, -x * a * cu).multiply(HQ); });
      const along = at(HQ, sub(J["finger3-1" + S], J["wrist" + S])).normalize(), pn = v(0, 0, 0).crossVectors(ka, along).multiplyScalar(x);
      [18, 34, 60].forEach((a, i) => { Q[`finger1-${i + 1}${S}`] = ax(along, x * a * cu * 0.9).multiply(ax(ka, -x * a * cu * 0.4)).multiply(HQ); });
      for (let n = 1; n < 6; n++) for (let k = 1; k < 4; k++) chain(`finger${n}-${k}${S}`);
      H["fist" + S] = add(H["wrist" + S], along.clone().multiplyScalar(0.085 * this.k)).addScaledVector(pn, -0.026 * this.k); H["elbow" + S] = el; H["knee" + S] = kn; H["pn" + S] = pn; H["kn" + S] = ka;
    });
    this.bones.forEach(b => { b.quaternion.copy(Q[b.name]); b.position.copy(H[b.name]); }); this.Q = Q; this.at = H; return H;
  }
}
