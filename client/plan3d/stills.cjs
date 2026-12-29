// draws the start, the finish and the small picture of every move, for women and men
const { chromium } = require("playwright"), fs = require("fs"), { execSync } = require("child_process");
(async () => { const dir = process.argv[2], b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: 720, height: 815 }, deviceScaleFactor: 1, reducedMotion: "reduce" }); p.on("pageerror", e => console.log("ERR", e.message)); await p.route("**/still", r => r.fulfill({ contentType: "text/html", body: `<meta charset="utf-8"><style>@font-face{font-family:Archivo;src:url(/start/archivo.woff2);font-weight:100 900}body{margin:0;background:#080707;font-family:Archivo}#h{width:720px;height:815px}.k3{width:100%;height:100%}.k3 canvas{display:block}.k3>div{display:none}</style><div id="h">.</div><script src="/plan/t/k3/k3.js"></script>` }));
  await p.goto("http://localhost:8792/still"); fs.mkdirSync("/tmp/st", { recursive: true }); const ids = await p.evaluate(() => KL3D.test.ids);
  const only = (process.argv[3] || "").split(",").filter(Boolean); for (const s of ["f", "m"]) for (const id of ids) { if (only.length && !only.includes(id)) continue; await p.evaluate(async ([id, s]) => { const h = document.getElementById("h"); h.textContent = ""; h.style.cssText = "width:720px;height:815px"; await KL3D.open(h, id, s); }, [id, s]);
    for (const [e, q, w, hh, z] of [["a", 0, 720, 815, 1], ["b", 1, 720, 815, 1], ["s", id === "legpress" ? 1 : .8, 300, 300, .82]]) { await p.evaluate(([q, w, h, z]) => { document.getElementById("h").style.cssText = `width:${w}px;height:${h}px`; KL3D.test.hold(q); KL3D.test.view(z); }, [q, w, hh, z]); await p.waitForTimeout(e === "s" ? 1500 : 900); await p.screenshot({ path: `/tmp/st/${s}_${id}_${e}.png`, clip: { x: 0, y: 0, width: w, height: hh } }); } }
  await b.close(); execSync(`python3 -c "
from PIL import Image;import glob,os
for f in glob.glob('/tmp/st/*.png'):
  s,r=os.path.basename(f)[:-4].split('_',1);Image.open(f).convert('RGB').save('${dir}/'+s+'/'+r+'.webp',quality=82,method=6)"`); })();
