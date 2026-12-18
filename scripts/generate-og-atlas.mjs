import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const mapData = JSON.parse(await readFile(new URL('../src/assets/goias.svg.json', import.meta.url), 'utf8'));
const paths = mapData.municipios.map((item) => '<path d="' + item.d + '" />').join('');
const html = [
  '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">',
  '<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=JetBrains+Mono:wght@500;600&family=Schibsted+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">',
  '<style>',
  '*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0b1020;color:#f4f7fc;font-family:"Schibsted Grotesk",Arial,sans-serif}',
  '.canvas{position:relative;width:1200px;height:630px;overflow:hidden;background:radial-gradient(circle at 31% 55%,#17243c 0,#0b1020 48%)}',
  '.grid{position:absolute;inset:0;opacity:.22;background-image:linear-gradient(#a8bcff22 1px,transparent 1px),linear-gradient(90deg,#a8bcff22 1px,transparent 1px);background-size:52px 52px;mask-image:linear-gradient(90deg,#000,transparent 78%)}',
  '.frame{position:absolute;inset:24px;border:1px solid #62729266;border-radius:24px}',
  '.brand{position:absolute;left:62px;top:48px;display:flex;align-items:center;gap:16px}',
  '.brand svg{width:48px;height:40px;overflow:visible}.brand strong{font-size:18px;line-height:1.1}.brand small{display:block;color:#b7c4d8;font:600 10px "JetBrains Mono",monospace;letter-spacing:.12em;text-transform:uppercase;margin-top:5px}',
  '.eyebrow{position:absolute;top:156px;left:64px;color:#f3d88c;font:600 13px "JetBrains Mono",monospace;letter-spacing:.13em;text-transform:uppercase}',
  'h1{position:absolute;top:188px;left:58px;margin:0;font:700 92px/.91 "Bricolage Grotesque",Arial,sans-serif;letter-spacing:-.07em}h1 span{display:block;color:#a8bcff}',
  '.summary{position:absolute;left:64px;top:402px;max-width:520px;color:#b7c4d8;font-size:20px;line-height:1.45}',
  '.foot{position:absolute;left:64px;bottom:56px;display:flex;gap:18px;align-items:center;color:#f3d88c;font:600 12px "JetBrains Mono",monospace;letter-spacing:.09em;text-transform:uppercase}',
  '.foot i{width:34px;height:1px;background:#a8bcff}.mapbox{position:absolute;right:56px;top:70px;width:454px;height:500px;border:1px solid #61739988;border-radius:28px;background:linear-gradient(145deg,#22324d,#17243c);overflow:hidden}',
  '.maplabel{position:absolute;top:24px;left:26px;color:#a8bcff;font:600 11px "JetBrains Mono",monospace;letter-spacing:.12em;text-transform:uppercase}',
  '.map{position:absolute;top:60px;left:68px;width:290px;height:335px;fill:none;stroke:#b7c4d8;stroke-width:1.1;opacity:.9}',
  '.mapfoot{position:absolute;left:26px;right:26px;bottom:20px;border-top:1px solid #61739988;padding-top:15px;display:flex;align-items:flex-end;gap:14px}',
  '.count{font:700 67px/.8 "Bricolage Grotesque",Arial,sans-serif;letter-spacing:-.06em}.countlabel{color:#b7c4d8;font:600 10px/1.45 "JetBrains Mono",monospace;text-transform:uppercase}',
  '.seal{position:absolute;right:20px;bottom:18px;width:94px;height:94px;border:1px dashed #a8bcff;border-radius:50%;display:grid;place-items:center;background:#22324d}',
  '.seal svg{width:68px;height:58px}.corner{position:absolute;right:62px;top:42px;color:#b7c4d8;font:600 11px "JetBrains Mono",monospace;letter-spacing:.12em}',
  '</style></head><body><div class="canvas"><div class="grid"></div><div class="frame"></div>',
  '<div class="brand"><svg viewBox="0 0 44 36" fill="none"><path d="M5 29C10 23 15 13 18.5 7C19.5 5.3 20.5 5.8 20 8.5C19.2 13 17.5 22 17 28" fill="none" stroke="#F4F7FC" stroke-width="2.5" stroke-linecap="round"/><path d="M8.5 20.5C13 19.2 17.5 18.5 21.5 18.5" fill="none" stroke="#F4F7FC" stroke-width="2.2" stroke-linecap="round"/><path d="M27.5 6.5C26 14 23.8 22 23 26.8C22.6 29.2 24.5 30 28 29C32.5 27.7 36.5 25.5 39.5 23.2" fill="none" stroke="#F3D88C" stroke-width="2.5" stroke-linecap="round"/></svg><div><strong>Abraão Leopoldino</strong><small>Dados & inteligência</small></div></div>',
  '<div class="corner">PORTFÓLIO / GOIÁS</div><div class="eyebrow">Analista de dados · Business Intelligence</div>',
  '<h1>Dados com<span>direção.</span></h1><div class="summary">Da preparação dos dados à análise que ajuda a decidir.</div>',
  '<div class="foot"><span>Python</span><i></i><span>SQL</span><i></i><span>Power BI</span></div>',
  '<div class="mapbox"><div class="maplabel">Atlas de atuação / GO</div><svg class="map" viewBox="0 0 480 540"><g>' + paths + '</g></svg><div class="mapfoot"><span class="count">246</span><span class="countlabel">Municípios em Goiás<br>nos painéis do TCM-GO</span></div><div class="seal"><svg viewBox="0 0 44 36" fill="none"><path d="M5 29C10 23 15 13 18.5 7C19.5 5.3 20.5 5.8 20 8.5C19.2 13 17.5 22 17 28" fill="none" stroke="#F4F7FC" stroke-width="2.5" stroke-linecap="round"/><path d="M8.5 20.5C13 19.2 17.5 18.5 21.5 18.5" fill="none" stroke="#F4F7FC" stroke-width="2.2" stroke-linecap="round"/><path d="M27.5 6.5C26 14 23.8 22 23 26.8C22.6 29.2 24.5 30 28 29C32.5 27.7 36.5 25.5 39.5 23.2" fill="none" stroke="#F3D88C" stroke-width="2.5" stroke-linecap="round"/></svg></div></div>',
  '</div></body></html>',
].join('');

const systemChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const executablePath = process.env.CHROME_PATH || (existsSync(systemChrome) ? systemChrome : undefined);
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('../public/og-atlas.png', import.meta.url)) });
await browser.close();
