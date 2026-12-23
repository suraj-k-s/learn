// Compiles and runs every C, C++, Java, Go, Rust, C#, Ruby, PHP, R, Kotlin and Swift example on free public
// services (see run-code.mjs) and compares what it prints with the "Output" shown in the lesson.
// Usage: node tests/check-compiled.mjs   (needs internet). Exit code 1 on any mismatch.
// Snippets whose outLabel does not start with "Output" (for example "What a browser gets") describe
// something that cannot run here, such as a web server, and are skipped.
import { loadTP } from './content.test.mjs';
import { COMPILERS, WANDBOX, runCompiled, pool } from './run-code.mjs';

const TP = loadTP();
const jobs = [];
for (const l of [...TP.lessons, ...TP.langs.map((x) => ({ id: 'hello ' + x.id, code: [x.hello] }))]) {
  for (const c of l.code) {
    if (!(COMPILERS[c.lang] || WANDBOX[c.lang]) || c.out === undefined) continue;
    if (c.outLabel && !/^Output/.test(c.outLabel)) continue;
    jobs.push([l.id, c]);
  }
}
let bad = 0;
await pool(jobs, 4, async ([id, c]) => {
  let r;
  try { r = await runCompiled(c.lang, c.src); } catch (e) { r = { error: 'SERVICE PROBLEM ' + e.message }; }
  if (r.error || r.out !== c.out) {
    bad++;
    console.log(`\n--- ${id} (${c.lang}) expected:\n${c.out}\n--- actual:\n${r.error ? 'BUILD/RUN ERROR\n' + r.error : r.out}`);
  }
});
console.log(`\nCompiled and ran ${jobs.length} examples, ${bad} mismatched.`);
process.exit(bad ? 1 : 0);
