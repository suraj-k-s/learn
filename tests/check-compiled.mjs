// Compiles and runs every C, C++, Java and Go example on Compiler Explorer (godbolt.org, free, public API)
// and compares what it prints with the "Output" shown in the lesson.
// Usage: node tests/check-compiled.mjs   (needs internet). Exit code 1 on any mismatch.
// Snippets whose outLabel does not start with "Output" (for example "What a browser gets") describe
// something that cannot run here, such as a web server, and are skipped.
import { loadTP } from './content.test.mjs';

// Same compilers as the "Try it" links in js/app.js.
export const COMPILERS = { c: ['c', 'cg162'], cpp: ['c++', 'g162'], java: ['java', 'java2502'], go: ['go', 'gl1260'] };

async function run(lang, src) {
  const [ceLang, id] = COMPILERS[lang];
  const res = await fetch(`https://godbolt.org/api/compiler/${id}/compile`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      source: src, lang: ceLang, allowStoreCodeDebug: false,
      options: { userArguments: '', executeParameters: { args: [], stdin: '' }, compilerOptions: { executorRequest: true }, filters: { execute: true }, tools: [], libraries: [] }
    })
  });
  const j = await res.json();
  const text = (a) => (a || []).map((x) => x.text).join('\n');
  if (!j.didExecute) return { error: text(j.buildResult && j.buildResult.stderr) || text(j.stderr) || 'did not run' };
  return { out: text(j.stdout).replace(/\s+$/, ''), err: text(j.stderr) };
}

const TP = loadTP();
let checked = 0, bad = 0;
for (const l of TP.lessons) {
  for (const c of l.code) {
    if (!COMPILERS[c.lang] || c.out === undefined) continue;
    if (c.outLabel && !/^Output/.test(c.outLabel)) continue;
    const r = await run(c.lang, c.src);
    checked++;
    if (r.error || r.out !== c.out) {
      bad++;
      console.log(`\n--- ${l.id} (${c.lang}) expected:\n${c.out}\n--- actual:\n${r.error ? 'BUILD/RUN ERROR\n' + r.error : r.out}`);
    } else {
      console.log(`ok  ${l.id} (${c.lang})`);
    }
  }
}
console.log(`\nCompiled and ran ${checked} examples, ${bad} mismatched.`);
process.exit(bad ? 1 : 0);
