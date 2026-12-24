import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { airM3PerLitre, shockPriceMultiplier, fabDeficitMonths } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const ne = airM3PerLitre(18.18, 0.65), xe = airM3PerLitre(0.087, 0.72), kr = airM3PerLitre(1.14, 0.70);
const pm = shockPriceMultiplier(0.45, 0.12, 0.3), run = fabDeficitMonths(3, 0.45, 0.3);
fs.writeFileSync(path.join(root, 'results/results.csv'), ['gas,ppm,m3_air_per_litre', ...data.gases.filter(g=>g.eff>0).map(g=>`${g.id},${g.ppm},${airM3PerLitre(g.ppm,g.eff).toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Neon Gas Semiconductor Chokepoint', '',
  `One litre of chip-grade **neon (18.18 ppm)** demands **${ne.toFixed(1)} m³** of cryogenically separated air; **krypton** demands **${kr.toFixed(0)} m³**, and **xenon** demands **${xe.toFixed(0)} m³**. A **45% supply outage** (like 2022) implies a **${pm.toFixed(1)}×** spot-price surge and exhausts a 3-month fab buffer in **${run.toFixed(1)} months** at 30% recycling.`, '',
  '## What This Calculation Cannot Say',
  '- Post-2022 fabs rapidly deployed closed-loop neon recyclers (capturing up to ~90% of chamber exhaust).',
  '- EUV (13.5 nm) lithography uses tin droplets instead of neon excimer lasers, shifting chokepoints elsewhere.', ''
].join('\n'));
console.log('Wrote neon gas results');
