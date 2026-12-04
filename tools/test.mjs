// Headless Edge smoke test over CDP: node tools/test.mjs <outdir>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
const root = path.resolve(import.meta.dirname, '..');
const out = process.argv[2] || '.';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(8765);
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--disable-gpu', '--remote-debugging-port=9333', '--user-data-dir=' + path.join(out, 'edgeprof'), 'about:blank']);
await new Promise(r => setTimeout(r, 2500));
const tabs = await (await fetch('http://127.0.0.1:9333/json')).json();
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}; const errs = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errs.push(JSON.stringify(d.params.args.map(a => a.value))); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) errs.push(expr + ' => ' + r.result.exceptionDetails.exception?.description); return r.result.result?.value; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (name, full) => {
  await sleep(500);
  let clip;
  if (full) { const h = await ev('document.documentElement.scrollHeight'); clip = { x: 0, y: 0, width: 400, height: Math.min(h, 4000), scale: 1 }; }
  const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!full, clip });
  fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(r.result.data, 'base64')); console.log('shot', name);
};
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 400, height: 860, deviceScaleFactor: 1, mobile: true });
const lang = process.argv[3] || 'tr';
await send('Page.navigate', { url: 'http://127.0.0.1:8765/' }); await sleep(1500);
await ev(`localStorage.clear(); localStorage.setItem('forma30.v1', JSON.stringify({lang:'${lang}'})); location.reload()`); await sleep(1500);
await shot('1-setup', true);
await ev(`(()=>{const f=document.querySelector('#pf'); f.querySelector('[value=m]').click(); f.age.value=34; f.h.value=178; f.w.value=92; f.querySelector('[name=lv][value="1"]').click(); f.requestSubmit(); })()`);
await shot('2-result', true);
await ev(`document.querySelector('#go').click()`);
await shot('3-home', true);
await ev(`location.hash='#day/1'`); await shot('4-day', true);
await ev(`document.querySelector('#go').click()`); await sleep(300); await shot('5-ready');
await ev(`document.querySelector('#skip').click()`); await sleep(1200); await shot('6-ex');
await ev(`document.querySelector('#skip').click()`); await shot('7-rest');
// fast-forward through the workout
for (let k = 0; k < 200; k++) { const more = await ev(`(()=>{const b=document.querySelector('.player #skip, .player #done'); if(!b) return false; b.click(); return true;})()`); if (!more) break; }
await shot('8-done'); await ev(`document.querySelector('[data-fb="0"]').click()`); await shot('8b-feedback');
await ev(`document.querySelector('#home').click()`); await sleep(300);
await ev(`(()=>{const s=JSON.parse(localStorage.getItem('forma30.v1')); s.wlog=[{d:'2026-11-10',kg:95},{d:'2026-11-17',kg:94.2},{d:'2026-11-24',kg:93.1}]; s.p.w=93.1; localStorage.setItem('forma30.v1',JSON.stringify(s)); location.hash='#me'; location.reload();})()`); await sleep(1500);
await shot('9-profile', true);
await ev(`location.hash='#lib'`); await shot('10-lib', true);
await ev(`location.hash='#lib/donkeykick'`); await shot('11-detail');
await ev(`location.hash=''`); await shot('12-home2', true);
await ev(`document.querySelector('.wbtn.plus').click()`); await ev(`document.querySelector('.wbtn.plus').click()`); await ev(`document.querySelector('[data-h=sleep]').click()`);
await ev(`location.hash='#goal'`); await sleep(300);
await ev(`(()=>{const f=document.querySelector('#mf'); f.waist.value=101; f.hip.value=104; f.requestSubmit();})()`); await sleep(300);
await shot('13-goal', true);
await ev(`(()=>{const s=JSON.parse(localStorage.getItem('forma30.v1')); for(let d=1;d<=30;d++) s.ch.done[d]={date:'2026-11-'+String(d).padStart(2,'0'),kcal:120,sec:900}; localStorage.setItem('forma30.v1',JSON.stringify(s)); location.hash=''; location.reload();})()`); await sleep(1500);
await shot('14-finished', true);
await ev(`document.querySelector('#nextlvl').click()`); await shot('15-nextlvl', true);
await ev(`document.querySelector('#go').click()`); await ev(`location.hash='#me'`); await shot('16-me', true);
console.log('ERRORS:', errs.length ? errs : 'none');
ws.close(); edge.kill(); srv.close(); process.exit(0);
