// gives every file of the training link its own version, from its content. Run after any change: node client/plan3d/stamp.cjs
const fs = require("fs"), crypto = require("crypto"), P = require("path").join(__dirname, "../public/"), h = f => crypto.createHash("sha256").update(fs.readFileSync(P + f)).digest("hex").slice(0, 8), edit = (f, g) => { const a = fs.readFileSync(P + f, "utf8"), b = g(a); if (a !== b && process.argv[2] !== "--check") fs.writeFileSync(P + f, b); return a !== b; };
let n = 0; const body = { f: h("plan/t/k3/body-f.js"), m: h("plan/t/k3/body-m.js") };
n += edit("plan/t/k3/k3.js", s => s.replace(/\.js\?v=(\$\{\w+===?"f"\?"\w+":"\w+"\}|\w+)`/, (_, x) => { const v = /`body-\$\{(\w+)\}/.exec(s)[1]; return `.js?v=\${${v}==="f"?"${body.f}":"${body.m}"}` + "`"; }));
n += edit("plan/t/t.js", s => s.replace(/k3\.js\?v=\w+/, "k3.js?v=" + h("plan/t/k3/k3.js")));
n += edit("plan/t/k3/me.js", s => s.replace(/const V = \{.*?\};/, "const V = { " + ["fat-f", "fat-m", "wear-fy", "wear-fm", "wear-fo", "wear-my", "wear-mm", "wear-mo"].map(x => `"${x}": "${h("plan/t/k3/" + x + ".js")}"`).join(", ") + " };"));
n += edit("plan/t/t.js", s => s.replace(/me\.js\?v=\w+/, "me.js?v=" + h("plan/t/k3/me.js")));
for (const page of ["plan/t/", "plan/new/"]) n += edit(page + "index.html", s => s.replace(/(src|href)="([^"?]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, a, f) => `${a}="${f}?v=${h(f[0] === "/" ? f.slice(1) : page + f)}"`));
console.log(n ? n + " files stamped" : "all versions right"); if (process.argv[2] === "--check" && n) process.exit(1);
