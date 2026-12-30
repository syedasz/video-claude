// node tools/stills.mjs out/stills 30 60 ...  -> semak beberapa frame sahaja
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
const [dir, ...frames] = process.argv.slice(2);
mkdirSync(dir, {recursive: true});
const browserExecutable = process.env.CHROME || undefined;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.tsx'});
const puppeteerInstance = await openBrowser('chrome', {browserExecutable});
const composition = await selectComposition({serveUrl, id: 'SetangkaiIstimewa', puppeteerInstance, browserExecutable});
for (const n of frames) await renderStill({composition, serveUrl, frame: +n, output: `${dir}/${n.padStart(4, '0')}.jpeg`, imageFormat: 'jpeg', scale: +(process.env.SCALE ?? 0.4), puppeteerInstance, browserExecutable});
await puppeteerInstance.close({silent: true});
