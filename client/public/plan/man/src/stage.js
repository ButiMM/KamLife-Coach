import * as T from "three";
import { Rig, loadBody, v } from "./rig.js";
import { bodyMaterial } from "./look.js";
import { MOVES, Kit } from "./moves.js";
const D = Math.PI / 180, bodies = {};
const body = (sex, base) => bodies[sex] || (bodies[sex] = (self.DecompressionStream ? fetch(base + "body-" + sex + ".bin.gz").then(r => { if (!r.ok) throw Error("body"); return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); }) : fetch(base + "body-" + sex + ".bin").then(r => { if (!r.ok) throw Error("body"); return r.arrayBuffer(); })).then(loadBody).catch(e => { delete bodies[sex]; throw e; }));
const ease = t => t * t * (3 - 2 * t);
const beat = s => { s %= 4.4; return s < 0.35 ? 0 : s < 1.6 ? ease((s - 0.35) / 1.25) : s < 2.3 ? 1 : s < 4.2 ? 1 - ease((s - 2.3) / 1.9) : 0; };
export async function mount(el, id, sex, o = {}) {
  const m = MOVES[id], B = await body(sex, o.base || "/plan/man/"), R = new T.WebGLRenderer({ antialias: true, alpha: !!o.alpha, preserveDrawingBuffer: !!o.still, powerPreference: "high-performance" });
  R.setPixelRatio(Math.min(o.dpr || devicePixelRatio || 1, 2)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; el.append(R.domElement);
  const S = new T.Scene(); S.background = new T.Color(0x14223f); S.fog = new T.Fog(0x14223f, 4.5, 9);
  const cam = new T.PerspectiveCamera(30, 1, 0.1, 30); cam.up.set(0, 0, 1);
  S.add(new T.HemisphereLight(0xcfdcff, 0x5a4a48, 2.1)); const key = new T.DirectionalLight(0xfff1e2, 3.4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.9, bottom: -1.6, near: 0.5, far: 9 }); key.shadow.radius = 5;
  const rim = new T.DirectionalLight(0x7fa6ff, 2.6), rim2 = new T.DirectionalLight(0xff9a5c, 1.3); S.add(key, key.target, rim, rim2);
  const fl = new T.Mesh(new T.CircleGeometry(9, 48), new T.MeshStandardMaterial({ color: 0x1a2b4e, roughness: 0.9 })); fl.receiveShadow = true; S.add(fl);
  const rig = new Rig(B, bodyMaterial(sex, B.M.hi[2] / 1.677)); S.add(rig.group); rig.light(m.w.slice(0, 1), m.w.slice(1));
  if (sex === "f") { const geo = new T.IcosahedronGeometry(0.085, 5), P = geo.attributes.position, q = v(0, 0, 0); for (let i = 0; i < P.count; i++) { q.fromBufferAttribute(P, i); const n = Math.sin(q.x * 190 + Math.sin(q.z * 160) * 2) * Math.sin(q.y * 180 + 1) * Math.sin(q.z * 200); q.multiplyScalar(1 + n * 0.05); P.setXYZ(i, q.x, q.y, q.z * 0.86); } geo.computeVertexNormals(); const h = new T.Mesh(geo, new T.MeshStandardMaterial({ color: 0x120d0b, roughness: 1 })), tie = new T.Mesh(new T.TorusGeometry(0.036, 0.009, 12, 32), new T.MeshStandardMaterial({ color: 0xff6a1a, roughness: 0.6 })), hb = rig.bones.find(b => b.name === "head"), H0 = B.J.head; h.castShadow = true; h.position.set(0, 0.075, 1.725).sub(H0); tie.position.set(0, 0.052, 1.668).sub(H0); tie.rotation.x = -0.45; hb.add(h, tie); }
  const g = new T.Group(); S.add(g); const kit = m.kit(new Kit(g));
  const put = p => { const q = m.pose(p), H = rig.pose(q); if (m.after) m.after(H, kit, q); return H; };
  const box = new T.Box3(), pts = []; [0, 0.5, 1].forEach(p => { const H = put(p); ["head", "wrist.L", "wrist.R", "foot.L", "foot.R", "toe.L", "toe.R", "knee.L", "knee.R", "elbow.L", "elbow.R", "root", "upperarm01.L", "upperarm01.R", "fist.L", "fist.R"].forEach(k => { box.expandByPoint(H[k]); pts.push(H[k].clone()); }); const up = v(0, -0.02, 0.17).applyQuaternion(rig.Q.head); box.expandByPoint(H.head.clone().add(up)); pts.push(H.head.clone().add(up)); if (sex === "f") pts.push(H.head.clone().add(v(0, 0.09, 0.27).applyQuaternion(rig.Q.head))); if (m.wide) { const c = m.pose(p).c; [-1, 1].forEach(x => pts.push(c.clone().add(v(x * m.wide, 0, 0.12)), c.clone().add(v(x * m.wide, 0, -0.12)))); } });
  box.expandByScalar(0.07); box.min.z = Math.min(box.min.z, 0.02);
  const c = box.getCenter(v(0, 0, 0)); let az = m.az, elv = m.el, W = 1, Hh = 1, dist = 4;
  const corners = pts;
  function view() { const a = az * D, e = elv * D, d = v(Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)); cam.aspect = W / Hh; const t = Math.tan(cam.fov / 2 * D), r = v(0, 0, 0).crossVectors(v(0, 0, 1), d).normalize(), u = v(0, 0, 0).crossVectors(d, r); if (!view.fit) { let a0 = 9, a1 = -9, b0 = 9, b1 = -9; corners.forEach(k => { const q = k.clone().sub(c), x = q.dot(r), y = q.dot(u); a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, y); b1 = Math.max(b1, y); }); c.addScaledVector(r, (a0 + a1) / 2).addScaledVector(u, (b0 + b1) / 2); dist = 0; corners.forEach(k => { const q = k.clone().sub(c), z = q.dot(d); dist = Math.max(dist, z + (Math.abs(q.dot(r)) + 0.09) / (t * cam.aspect), z + (Math.abs(q.dot(u)) + 0.09) / t); }); dist *= o.zoom || 1; view.fit = 1; }
    cam.position.copy(c).addScaledVector(d, dist); cam.lookAt(c); cam.updateProjectionMatrix(); key.position.copy(c).addScaledVector(d, 2.2).addScaledVector(r, -1.7).add(v(0, 0, 3)); key.target.position.copy(c); rim.position.copy(c).addScaledVector(d, -3).addScaledVector(r, 2.4).add(v(0, 0, 2)); rim2.position.copy(c).addScaledVector(d, -2.4).addScaledVector(r, -2.6).add(v(0, 0, 0.8)); S.fog.near = dist + 1; S.fog.far = dist + 6; }
  function size() { W = el.clientWidth || 1; Hh = el.clientHeight || 1; R.setSize(W, Hh); view.fit = 0; view(); } size();
  let t = 0, last = 0, speed = 1, raf = 0, dead = false, seen = true;
  const draw = p => { put(p); R.render(S, cam); };
  const api = { draw, slow: s => { speed = s ? 0.4 : 1; }, spin: a => { az += a; view(); }, setView: (a, e) => { az = a; elv = e ?? elv; view(); }, dispose: () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); g.traverse(x => x.geometry && x.geometry.dispose()); R.dispose(); R.forceContextLoss(); R.domElement.remove(); } };
  const ro = new ResizeObserver(() => { size(); if (o.still) return; draw(beat(t)); }); ro.observe(el);
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(el);
  const cv = R.domElement; let px = null, py = 0; cv.style.touchAction = "pan-y"; cv.addEventListener("pointerdown", e => { px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); }); cv.addEventListener("pointermove", e => { if (px == null) return; az -= (e.clientX - px) * 0.55; elv = Math.max(-2, Math.min(60, elv + (e.clientY - py) * 0.25)); px = e.clientX; py = e.clientY; view(); }); ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => { px = null; }));
  if (!o.still) { let slowSum = 0, slowN = 0, level = 0; const ease2 = d => { slowSum += d; if (++slowN < 24) return; const avg = slowSum / slowN; slowSum = slowN = 0; if (avg < 42 || level > 2) return; level++; if (level === 1) R.setPixelRatio(Math.min(R.getPixelRatio(), 1.25)); else if (level === 2) { key.shadow.mapSize.set(512, 512); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } R.setPixelRatio(1); } else { key.castShadow = false; R.setPixelRatio(0.8); } size(); }; const loop = n => { if (dead) return; raf = requestAnimationFrame(loop); if (!seen || document.hidden) { last = n; return; } if (last && n - last < 400) ease2(n - last); t += Math.min(0.05, (n - last) / 1000) * speed; last = n; draw(beat(t)); }; raf = requestAnimationFrame(n => { last = n; loop(n); }); }
  return api;
}
export const IDS = Object.keys(MOVES);
window.KAMLIFE_MAN = { mount, IDS };
