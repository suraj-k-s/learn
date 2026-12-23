// Runs every Python and JavaScript example and compares it with the "out" shown in the lesson.
// Bash examples marked run: true are run too, each in its own empty folder.
// Usage: node tests/check-outputs.mjs   (needs python and bash; set BASH_EXE if bash is somewhere unusual). Exit code 1 on any mismatch.
import { execFileSync } from 'node:child_process';
import { loadTP } from './content.test.mjs';
import { runJs, runPy, runBash, pool } from './run-code.mjs';

const TP = loadTP();
// Examples that import a library this computer lacks are skipped here and checked in the browser instead.
const LIB = /^\s*(?:import|from)\s+(numpy|pandas|sklearn|scipy|matplotlib)\b/gm;
const have = {};
function hasLib(name) {
  if (!(name in have)) { try { execFileSync('python', ['-I', '-c', 'import ' + name], { stdio: 'ignore' }); have[name] = true; } catch { have[name] = false; } }
  return have[name];
}

const jobs = [], skipped = [];
for (const l of TP.lessons) {
  for (const c of l.code) {
    if (c.out === undefined || !(['python', 'js'].includes(c.lang) || c.run)) continue;
    const missing = c.lang === 'python' ? [...c.src.matchAll(LIB)].map((m) => m[1]).filter((n) => !hasLib(n)) : [];
    if (missing.length) skipped.push(`${l.id} (needs ${[...new Set(missing)].join(', ')})`);
    else jobs.push([l.id, c]);
  }
}
let bad = 0;
await pool(jobs, 4, async ([id, c]) => {
  let actual;
  try { actual = await (c.run ? runBash : c.lang === 'python' ? runPy : runJs)(c.src); } catch (e) { actual = 'ERROR ' + (e.stderr || e.message); }
  if (actual !== c.out) {
    bad++;
    console.log(`\n--- ${id} (${c.lang}) expected:\n${c.out}\n--- actual:\n${actual}`);
  }
});
if (skipped.length) console.log(`Skipped ${skipped.length}; check them in the browser: ${skipped.join('; ')}`);
console.log(`\nChecked ${jobs.length} examples, ${bad} mismatched.`);
process.exit(bad ? 1 : 0);
