// Runs every Python and JavaScript example and compares it with the "out" shown in the lesson.
// Bash examples marked run: true are run too, each in its own empty folder.
// Usage: node tests/check-outputs.mjs   (needs python and bash; set BASH_EXE if bash is somewhere unusual). Exit code 1 on any mismatch.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { loadTP } from './content.test.mjs';

const TP = loadTP();
// Same formatting as the in-browser runner (js/runner.js): strings as-is, everything else as JSON.
const fmt = (x) => { if (typeof x === 'string') return x; try { const j = JSON.stringify(x); return j === undefined ? String(x) : j; } catch { return String(x); } };

function runJs(src) {
  const lines = [];
  const log = (...a) => lines.push(a.map(fmt).join(' '));
  vm.runInNewContext(src, { console: { log, info: log, warn: log, error: log }, URL });
  return lines.join('\n');
}
function runPy(src) {
  return execFileSync('python', ['-I', '-X', 'utf8', '-c', src], { encoding: 'utf8' }).replace(/\r\n/g, '\n').replace(/\s+$/, '');
}

const BASH = process.env.BASH_EXE || ['C:/Program Files/Git/bin/bash.exe', '/bin/bash'].find((p) => fs.existsSync(p));
function runBash(src) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'techpath-'));
  try { return execFileSync(BASH, ['-c', src], { cwd: dir, encoding: 'utf8' }).replace(/\r\n/g, '\n').replace(/\s+$/, ''); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// Examples that import a library this computer lacks are skipped here and checked in the browser instead.
const LIB = /^\s*(?:import|from)\s+(numpy|pandas|sklearn|scipy|matplotlib)\b/gm;
const have = {};
function hasLib(name) {
  if (!(name in have)) { try { execFileSync('python', ['-I', '-c', 'import ' + name], { stdio: 'ignore' }); have[name] = true; } catch { have[name] = false; } }
  return have[name];
}

let bad = 0, checked = 0;
const skipped = [];
for (const l of TP.lessons) {
  for (const c of l.code) {
    if (c.out === undefined || !(['python', 'js'].includes(c.lang) || c.run)) continue;
    const missing = c.lang === 'python' ? [...c.src.matchAll(LIB)].map((m) => m[1]).filter((n) => !hasLib(n)) : [];
    if (missing.length) { skipped.push(`${l.id} (needs ${[...new Set(missing)].join(', ')})`); continue; }
    const actual = c.run ? runBash(c.src) : c.lang === 'python' ? runPy(c.src) : runJs(c.src);
    checked++;
    if (actual !== c.out) {
      bad++;
      console.log(`\n--- ${l.id} (${c.lang}) expected:\n${c.out}\n--- actual:\n${actual}`);
    }
  }
}
if (skipped.length) console.log(`Skipped ${skipped.length}; check them in the browser: ${skipped.join('; ')}`);
console.log(`\nChecked ${checked} examples, ${bad} mismatched.`);
process.exit(bad ? 1 : 0);
