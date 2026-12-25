// pemakaian: node mkevents.mjs <planId> <out.json>  (butuh out/plans.mjs hasil esbuild)
import fs from 'node:fs';
const {PLANS} = await import(process.cwd() + '/out/plans.mjs');
const [id, out] = process.argv.slice(2);
const pl = PLANS[id], ev = [];
pl.scenes.forEach((sc, i) => { if (i > 0) ev.push({t: +(sc.t0 + 0.04).toFixed(2), k: 'swish', g: 0.5}); (sc.sfx || []).forEach((e) => ev.push({t: e.t, k: e.k, g: e.g ?? 0.4})); });
fs.writeFileSync(out, JSON.stringify(ev.sort((a, b) => a.t - b.t)));
console.log(id, 'dur', pl.dur, 'events', ev.length);
