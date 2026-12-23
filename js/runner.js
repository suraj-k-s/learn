// Runs learners' code. HTML and JavaScript: a sandboxed iframe with console capture.
// Python and SQL: Pyodide (Python compiled to WebAssembly), downloaded the first time Run is pressed.
var TP = window.TP = window.TP || { tracks: [], langs: [], lessons: [] };
(function () {
  var PYO = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  var pyPromise = null, seq = 0, handlers = {};

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (d && d.tp && handlers[d.tp]) handlers[d.tp](d);
  });

  function time() { return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
  function ensure(box, cls, tag) {
    var el = box.querySelector('.' + cls);
    if (!el) { el = document.createElement(tag); el.className = cls; box.appendChild(el); }
    return el;
  }
  function line(con, text, kind) {
    var hint = con.querySelector('.hint'); // output that comes later replaces the hint
    if (hint) hint.remove();
    var s = document.createElement('span');
    if (kind) s.className = kind;
    s.textContent = text + '\n';
    con.appendChild(s);
  }

  // Console capture placed inside the learner's page. Same value formatting as tests/check-outputs.mjs.
  function capture(id) {
    return '<script>(function(){var id=' + id + ';function f(x){if(typeof x==="string")return x;try{var j=JSON.stringify(x);return j===undefined?String(x):j}catch(e){return String(x)}}' +
      'function send(t,a){try{parent.postMessage({tp:id,t:t,m:Array.prototype.map.call(a,f).join(" ")},"*")}catch(e){}}' +
      '["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);o.apply(console,arguments)}});' +
      'window.addEventListener("error",function(e){send("error",[(e.message||"Error")+(e.lineno?" (line "+e.lineno+")":"")])});})();<\/script>';
  }
  // Insert the capture script without adding a line, so error line numbers match the learner's code.
  function inject(code, cap) {
    var m = code.match(/<head(\s[^>]*)?>/i) || code.match(/<html(\s[^>]*)?>/i) || code.match(/<!DOCTYPE[^>]*>/i);
    if (m) { var i = m.index + m[0].length; return code.slice(0, i) + cap + code.slice(i); }
    return '<!DOCTYPE html><meta charset="utf-8">' + cap + code;
  }

  function runWeb(lang, code, ui) {
    var box = ui.result, old = +box.dataset.rid || 0, id = ++seq;
    delete handlers[old];
    box.dataset.rid = id;
    var frame = box.querySelector('iframe');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts allow-forms');
      frame.title = 'Result of your code';
      box.appendChild(frame);
    }
    frame.className = lang === 'js' ? '' : /<canvas/i.test(code) ? 'preview tall' : 'preview';
    frame.style.display = lang === 'js' ? 'none' : '';
    var con = ensure(box, 'console', 'pre');
    con.textContent = '';
    handlers[id] = function (d) { line(con, d.m, d.t === 'error' ? 'err' : ''); };
    frame.srcdoc = lang === 'js'
      ? '<!DOCTYPE html><html><head><meta charset="utf-8">' + capture(id) + '</head><body><script>' + code.replace(/<\/script/gi, '<\\/script') + '<\/script></body></html>'
      : inject(code, capture(id));
    ui.status.textContent = 'Ran at ' + time();
    return new Promise(function (res) {
      setTimeout(function () {
        if (lang === 'js' && !con.childNodes.length) line(con, 'Nothing was printed. Use console.log() to show a value.', 'hint');
        res();
      }, 450);
    });
  }

  function loadPython() {
    if (pyPromise) return pyPromise;
    pyPromise = new Promise(function (res, rej) {
      function go() { window.loadPyodide({ indexURL: PYO }).then(res, rej); }
      if (window.loadPyodide) return go();
      var s = document.createElement('script');
      s.src = PYO + 'pyodide.js';
      s.onload = go;
      s.onerror = function () { s.remove(); rej(new Error('Could not download Python. Check your internet connection, then press Run again.')); };
      document.head.appendChild(s);
    });
    pyPromise.catch(function () { pyPromise = null; });
    return pyPromise;
  }

  // Shorten a Python traceback to "Line N: ErrorType: message".
  function pyError(err) {
    var lines = String((err && err.message) || err).trim().split('\n'), ln = null;
    lines.forEach(function (l) { var m = l.match(/File "<exec>", line (\d+)/); if (m) ln = m[1]; });
    return (ln ? 'Line ' + ln + ': ' : '') + lines[lines.length - 1];
  }

  // Runs the learner's SQL against an in-memory SQLite database built from the lesson's setup script.
  var SQL_PY = [
    'import sqlite3, json',
    'con = sqlite3.connect(":memory:")',
    'con.executescript(setup_sql)',
    'parts = user_sql.split(";")',
    'stmts, buf = [], ""',
    'for p in parts[:-1]:',
    '    buf += p + ";"',
    '    if sqlite3.complete_statement(buf):',
    '        stmts.append(buf)',
    '        buf = ""',
    'rest = buf + parts[-1]',
    'if rest.strip():',
    '    stmts.append(rest)',
    'out = []',
    'for s in stmts:',
    '    body = chr(10).join(l for l in s.splitlines() if not l.strip().startswith("--")).strip().rstrip(";").strip()',
    '    if not body:',
    '        continue',
    '    try:',
    '        cur = con.execute(s)',
    '        if cur.description:',
    '            out.append({"sql": body, "cols": [d[0] for d in cur.description], "rows": [list(r) for r in cur.fetchall()]})',
    '        else:',
    '            con.commit()',
    '            out.append({"sql": body, "msg": "Done." if cur.rowcount < 0 else "Done. Rows changed: %d" % cur.rowcount})',
    '    except Exception as e:',
    '        out.append({"sql": body, "error": str(e)})',
    '        break',
    'result_json = json.dumps(out)'
  ].join('\n');

  function cell(v) {
    if (v === null) return 'NULL';
    if (typeof v === 'number' && !Number.isInteger(v)) return String(Math.round(v * 100) / 100);
    return String(v);
  }
  function renderSql(results, box) {
    var out = ensure(box, 'sqlout', 'div');
    if (!results.length) { var p0 = document.createElement('p'); p0.className = 'status'; p0.textContent = 'No SQL statement found.'; out.appendChild(p0); }
    results.forEach(function (r) {
      var first = r.sql.split('\n')[0];
      if (r.error || r.msg) {
        var pre = document.createElement('pre');
        pre.className = 'console';
        line(pre, r.error ? 'Error in: ' + first + '\n' + r.error : r.msg, r.error ? 'err' : '');
        out.appendChild(pre);
        return;
      }
      var cap = document.createElement('p');
      cap.className = 'status';
      cap.textContent = r.rows.length + (r.rows.length === 1 ? ' row' : ' rows') + ' from: ' + first;
      var wrap = document.createElement('div');
      wrap.className = 'sqlwrap';
      var t = document.createElement('table');
      t.className = 'sqlt';
      var tr = t.insertRow();
      r.cols.forEach(function (c) { var th = document.createElement('th'); th.textContent = c; tr.appendChild(th); });
      r.rows.forEach(function (row) {
        var x = t.insertRow();
        row.forEach(function (v) { var td = x.insertCell(); td.textContent = cell(v); if (typeof v === 'number') td.className = 'num'; });
      });
      wrap.appendChild(t);
      out.appendChild(cap);
      out.appendChild(wrap);
    });
  }

  // Downloads libraries the code imports (numpy, pandas, scikit-learn...). Python's own modules need nothing.
  var BIG = /^\s*(?:import|from)\s+(?:numpy|pandas|sklearn|scipy|matplotlib)\b/m;
  function loadLibs(py, code, ui) {
    if (!BIG.test(code)) return py.loadPackagesFromImports(code, { messageCallback: function () {} });
    var t1 = Date.now();
    ui.status.textContent = 'Loading libraries…';
    var tick = setInterval(function () {
      ui.status.textContent = 'Loading libraries… ' + Math.round((Date.now() - t1) / 1000) + 's (only the first time)';
    }, 500);
    return py.loadPackagesFromImports(code, { messageCallback: function () {} }).finally(function () {
      clearInterval(tick);
      ui.status.textContent = 'Running…';
    });
  }

  // Collects printed text and shows whole lines. end() shows a last line without a line break.
  function lineWriter(show) {
    var dec = new TextDecoder(), rest = '';
    return {
      write: function (bytes) {
        rest += dec.decode(bytes, { stream: true });
        var parts = rest.split('\n');
        rest = parts.pop();
        parts.forEach(show);
        return bytes.length;
      },
      end: function () { if (rest) show(rest); rest = ''; }
    };
  }

  function runPython(code, ui, sql, setup) {
    var box = ui.result, t0 = Date.now(), ready = false;
    var con = ensure(box, 'console', 'pre');
    con.textContent = '';
    var oldSql = box.querySelector('.sqlout');
    if (oldSql) oldSql.remove();
    ui.status.textContent = 'Loading Python…';
    var tick = setInterval(function () {
      if (!ready) ui.status.textContent = 'Loading Python… ' + Math.round((Date.now() - t0) / 1000) + 's (about 10 MB, only the first time)';
    }, 500);
    return loadPython().then(function (py) {
      ready = true;
      clearInterval(tick);
      ui.status.textContent = 'Running…';
      return (sql ? py.loadPackage('sqlite3') : loadLibs(py, code, ui)).then(function () {
        var out = lineWriter(function (s) { line(con, s); }), errs = lineWriter(function (s) { line(con, s, 'err'); });
        py.setStdout({ write: out.write });
        py.setStderr({ write: errs.write });
        function finish() {
          py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()');
          out.end();
          errs.end();
        }
        var ns = py.globals.get('dict')();
        if (sql) { ns.set('setup_sql', setup || ''); ns.set('user_sql', code); }
        return py.runPythonAsync(sql ? SQL_PY : code, { globals: ns }).then(function () {
          finish();
          if (sql) renderSql(JSON.parse(ns.get('result_json')), box);
          else if (!con.childNodes.length) line(con, 'Nothing was printed. Use print() to show a value.', 'hint');
          ui.status.textContent = 'Done at ' + time();
        }, function (err) {
          finish();
          line(con, pyError(err), 'err');
          ui.status.textContent = 'There is an error: see the message below.';
        }).finally(function () { try { ns.destroy(); } catch (e) { /* already gone */ } });
      });
    }).catch(function (err) {
      clearInterval(tick);
      line(con, (err && err.message) || String(err), 'err');
      ui.status.textContent = '';
    });
  }

  TP.runner = {
    run: function (lang, code, ui, setup) {
      if (lang === 'html' || lang === 'js') return runWeb(lang, code, ui);
      if (lang === 'python') return runPython(code, ui, false);
      if (lang === 'sql') return runPython(code, ui, true, setup);
      ui.status.textContent = 'This language cannot run here.';
      return Promise.resolve();
    },
    SQL_PY: SQL_PY
  };
})();
