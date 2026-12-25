// pemakaian: node render.mjs <planId> <outdir> [stills:t1,t2,...]
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const [id, out, stills] = process.argv.slice(2);
const here = path.resolve(path.dirname(new URL(import.meta.url).pathname));
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(here, 'src/index.ts'), onProgress: () => {}});
const common = {browserExecutable: process.env.CHROME || '/usr/bin/google-chrome', chromeMode: 'chrome-for-testing', logLevel: 'warn'};
const comp = await selectComposition({serveUrl, id, ...common});
if (stills) {
  for (const s of stills.split(',')) {
    const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * comp.fps));
    await renderStill({composition: comp, serveUrl, output: path.join(out, `s_${parseFloat(s).toFixed(2)}.png`), frame, ...common});
  }
} else {
  await renderMedia({composition: comp, serveUrl, codec: 'h264', outputLocation: path.join(out, 'video.mp4'), muted: true, crf: 20, concurrency: 2, ...common,
    onProgress: ({progress}) => { if (Math.round(progress * 100) % 20 === 0) process.stdout.write(`\r${Math.round(progress * 100)}%`); }});
  console.log('\nselesai', comp.durationInFrames, 'frame');
}
