// pemakaian: node render2.mjs <planId> <outdir>  -> <outdir>/video.mp4 (frame glitch dideteksi dan dirender ulang)
import path from 'node:path';
import fs from 'node:fs';
import {execSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {renderFrames, renderStill, selectComposition} from '@remotion/renderer';
const [id, out] = process.argv.slice(2);
const here = path.resolve(path.dirname(new URL(import.meta.url).pathname));
const fr = path.join(out, 'frames');
fs.rmSync(fr, {recursive: true, force: true}); fs.mkdirSync(fr, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(here, 'src/index.ts'), onProgress: () => {}});
const common = {browserExecutable: process.env.CHROME || '/usr/bin/google-chrome', chromeMode: 'chrome-for-testing', logLevel: 'error'};
const comp = await selectComposition({serveUrl, id, ...common});
await renderFrames({composition: comp, serveUrl, outputDir: fr, imageFormat: 'jpeg', jpegQuality: 94, concurrency: 2, onStart: () => {}, onFrameUpdate: () => {}, ...common});
const files = () => fs.readdirSync(fr).filter((f) => f.endsWith('.jpeg')).sort();
for (let pass = 1; pass <= 5; pass++) {
  const bad = execSync(`python3 ${path.join(here, 'badframes.py')} ${fr}`).toString().split('\n').filter(Boolean).map(Number);
  console.log('pass', pass, 'frame glitch:', bad.join(',') || '-');
  if (!bad.length) break;
  const fl = files();
  for (const i of bad) await renderStill({composition: comp, serveUrl, frame: i, output: path.join(fr, fl[i]), imageFormat: 'jpeg', jpegQuality: 94, ...common});
}
const first = files()[0];
const m = first.match(/element-(\d+)\.jpeg/); const pad = m[1].length;
execSync(`ffmpeg -y -loglevel error -framerate ${comp.fps} -i ${fr}/element-%0${pad}d.jpeg -c:v libx264 -crf 19 -preset veryfast -pix_fmt yuv420p ${path.join(out, 'video.mp4')}`);
fs.rmSync(fr, {recursive: true, force: true});
console.log('selesai', comp.durationInFrames, 'frame');
