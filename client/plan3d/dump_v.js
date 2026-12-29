import * as T from "three"; import { loadBody } from "./body.js";
window.dump = async (glb, meta) => { const B = await loadBody(glb, meta); B.scene.updateMatrixWorld(true); const names = B.J.joints.map(j => j.name); const out = { V: [], N: [], C: [], S: [], I: [], W: [], X: [] }; let base = 0;
  for (const m of B.meshes) { m.skeleton.update(); const g = m.geometry, n = g.attributes.position.count, t = new T.Vector3(), nn = new T.Vector3(), map = m.skeleton.bones.map(b => names.indexOf(b.name)); const bm = new T.Matrix4();
    for (let i = 0; i < n; i++) { m.getVertexPosition(i, t).applyMatrix4(m.matrixWorld); out.V.push(t.x, t.y, t.z); nn.fromBufferAttribute(g.attributes.normal, i); const j0 = g.attributes.skinIndex.getX(i); bm.multiplyMatrices(m.skeleton.bones[j0].matrixWorld, m.skeleton.boneInverses[j0]); nn.transformDirection(bm); out.N.push(nn.x, nn.y, nn.z);
      const u = g.attributes.uv.getX(i), v = g.attributes.uv.getY(i); const tr = m.material.map && m.material.map.matrix; const uv = new T.Vector2(u, v); if (m.material.map) { m.material.map.updateMatrix(); uv.applyMatrix3(m.material.map.matrix); } out.C.push(Math.floor(uv.x * 512)); out.S.push((uv.y * 8 - .5) / 7);
      ["getX", "getY", "getZ", "getW"].forEach(k => { out.I.push(map[g.attributes.skinIndex[k](i)]); out.W.push(g.attributes.skinWeight[k](i)); }); }
    for (let i = 0; i < g.index.count; i++) out.X.push(g.index.getX(i) + base); base += n; }
  return out; };
