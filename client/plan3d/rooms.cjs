// which moves a client can meet in the gym and which at home. The pictures are drawn from these two lists
const fs = require("fs"), path = require("path"), w = {}; new Function("window", fs.readFileSync(path.join(__dirname, "../public/plan/build.js"), "utf8") + ";")(w);
const V = (w.KAMLIFE_BUILD || globalThis.KAMLIFE_BUILD).library, at = re => [...new Set(V.filter(v => re.test(v.e)).map(v => v.v))], ONLYGYM = ["legpress", "hack", "calfpress", "shoulderpress", "cablefly"];
exports.ONLYGYM = ONLYGYM; exports.gym = at(/[gmd]/); exports.home = [...new Set([...at(/[mdbn]/), "splitdb", "rdl", "bbsquat", "hipthrust", "bridgedb"])].filter(m => !ONLYGYM.includes(m));
