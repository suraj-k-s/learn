// Runs example code and returns what it prints. Used by check-outputs.mjs and check-compiled.mjs.
// JavaScript, Python and Bash run on this computer. Compiled languages run on free public services:
// Compiler Explorer (godbolt.org) and, for PHP and R, Wandbox (wandbox.org).
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const tidy = (s) => s.replace(/\r\n/g, '\n').replace(/\s+$/, '');

// Same formatting as the in-browser runner (js/runner.js): strings as-is, everything else as JSON.
const fmt = (x) => { if (typeof x === 'string') return x; try { const j = JSON.stringify(x); return j === undefined ? String(x) : j; } catch { return String(x); } };

// Waits for timers too, so examples with setTimeout and promises are complete.
export async function runJs(src) {
  const lines = [], timers = new Set();
  const log = (...a) => lines.push(a.map(fmt).join(' '));
  const setT = (f, ms, ...a) => { const t = setTimeout(() => { timers.delete(t); f(...a); }, ms); timers.add(t); return t; };
  const clearT = (t) => { clearTimeout(t); timers.delete(t); };
  vm.runInNewContext(src, { console: { log, info: log, warn: log, error: log }, URL, setTimeout: setT, clearTimeout: clearT });
  do { await new Promise((r) => setTimeout(r, 15)); } while (timers.size);
  return lines.join('\n');
}
export async function runPy(src) {
  return tidy((await exec('python', ['-I', '-X', 'utf8', '-c', src], { encoding: 'utf8' })).stdout);
}
const BASH = process.env.BASH_EXE || ['C:/Program Files/Git/bin/bash.exe', '/bin/bash'].find((p) => fs.existsSync(p));
export async function runBash(src) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'techpath-'));
  try { return tidy((await exec(BASH, ['-c', src], { cwd: dir, encoding: 'utf8' })).stdout); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// Same compilers as the "Try it" links in js/app.js.
export const COMPILERS = {
  c: ['c', 'cg162'], cpp: ['c++', 'g162', '-std=c++20'], java: ['java', 'java2502'], go: ['go', 'gl1260'], rust: ['rust', 'r1960', '--edition=2021'],
  csharp: ['csharp', 'dotnet90csharpcoreclr'], ruby: ['ruby', 'ruby347'], kotlin: ['kotlin', 'kotlinc2420'], swift: ['swift', 'swift644']
};
export const WANDBOX = { php: 'php-8.3.12', r: 'r-4.4.1' };

async function post(url, body) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (e) {
      if (i === 2) throw e; // a busy service gets two more tries
      await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
    }
  }
}
export async function runCompiled(lang, src) {
  if (WANDBOX[lang]) {
    const j = await post('https://wandbox.org/api/compile.json', { compiler: WANDBOX[lang], code: src });
    return j.status === '0' ? { out: tidy(j.program_output || '') } : { error: j.compiler_error || j.program_error || 'did not run' };
  }
  const [ceLang, id, flags = ''] = COMPILERS[lang];
  const j = await post(`https://godbolt.org/api/compiler/${id}/compile`, {
    source: lang === 'java' ? src.replace(/^public class/m, 'class') : src, lang: ceLang, allowStoreCodeDebug: false,
    options: { userArguments: flags, executeParameters: { args: [], stdin: '' }, compilerOptions: { executorRequest: true }, filters: { execute: true }, tools: [], libraries: [] }
  });
  const text = (a) => (a || []).map((x) => x.text).join('\n');
  if (!j.didExecute || j.code) return { error: text(j.buildResult && j.buildResult.stderr) || text(j.stderr) || 'did not run' };
  return { out: tidy(text(j.stdout)) };
}

// Runs jobs side by side, a few at a time, and keeps their order.
export async function pool(jobs, size, work) {
  const res = [];
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => { while (next < jobs.length) { const i = next++; res[i] = await work(jobs[i]); } }));
  return res;
}
