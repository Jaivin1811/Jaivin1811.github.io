/* Interactive figures shown inside the project dialog.
   A project opts in with  interactive: "<name>"  in data/site.js.
   Each entry is a function(el) that builds the figure inside el. */
(function () {
  const I = {};
  const NS = 'http://www.w3.org/2000/svg';
  const fmt = (n, d = 0) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });

  function slider(id, label, min, max, step, value, unit, digits) {
    return `<label class="ix-ctl" for="${id}">
      <span class="ix-k">${label.replace(/σ/g, '<span class="nc">σ</span>')}</span>
      <output class="ix-v" for="${id}" data-unit="${unit}" data-d="${digits}"></output>
      <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
    </label>`;
  }
  function syncOutputs(el) {
    el.querySelectorAll('.ix-ctl').forEach((c) => {
      const inp = c.querySelector('input'), out = c.querySelector('output');
      out.textContent = fmt(inp.value, +out.dataset.d) + out.dataset.unit;
    });
  }

  /* ---------- SMV capacity and manpower planner ---------- */
  I.smvPlanner = (el) => {
    el.innerHTML = `
      <div class="ix-title"><span>SMV manpower planner</span><span class="ix-sub">Workers = SMV × pieces ÷ (days × shift min × efficiency)</span></div>
      <div class="ix-grid"><div class="ix-left">
      <svg class="ix-svg" viewBox="0 0 320 196" role="img" aria-label="Sewing line with one square per operator: recommended operators filled, extra operators in the target-based plan outlined in red"></svg>
      <div class="readout ix-ro">
        <div><span class="k">Std min / day</span><span class="v" data-o="smd"></span></div>
        <div><span class="k">At target</span><span class="v" data-o="wt"></span></div>
        <div><span class="k">At achieved</span><span class="v" data-o="wa"></span></div>
        <div><span class="k">Recommended</span><span class="v ix-acc" data-o="rec"></span></div>
        <div><span class="k">Vs target plan</span><span class="v" data-o="gap"></span></div>
      </div></div>
      <div class="ix-right"><div class="ix-ctls">
        ${slider('smv-smv', 'SMV', 5, 60, 0.01, 22.52, ' min', 2)}
        ${slider('smv-qty', 'Order qty', 1000, 40000, 500, 23500, ' pcs', 0)}
        ${slider('smv-days', 'Days available', 1, 30, 1, 10, ' d', 0)}
        ${slider('smv-shift', 'Shift minutes', 420, 600, 10, 520, ' min', 0)}
        ${slider('smv-et', 'Target efficiency', 40, 95, 0.1, 76.4, ' %', 1)}
        ${slider('smv-ea', 'Achieved efficiency', 40, 95, 0.1, 85.5, ' %', 1)}
        ${slider('smv-m', 'Safety margin', 0, 20, 1, 0, ' %', 0)}
      </div>
      <p class="ix-note">Starts on style S-22.52 from the Power BI planner (23,500 pcs in 10 days). Drag any value to re-plan.</p></div></div>`;

    const svg = el.querySelector('svg');
    const v = (id) => +el.querySelector('#' + id).value;
    const out = (k, s) => { el.querySelector(`[data-o="${k}"]`).textContent = s; };

    function draw() {
      syncOutputs(el);
      const smd = v('smv-smv') * v('smv-qty') / v('smv-days');
      const cap = v('smv-shift');
      const wt = smd / (cap * v('smv-et') / 100);
      const wa = smd / (cap * v('smv-ea') / 100);
      const rec = Math.ceil(wa * (1 + v('smv-m') / 100));
      const plan = Math.ceil(wt);
      const gap = rec - plan;

      out('smd', smd >= 10000 ? fmt(smd / 1000, 2) + 'K' : fmt(smd));
      out('wt', fmt(wt, 1));
      out('wa', fmt(wa, 1));
      out('rec', fmt(rec));
      out('gap', (gap > 0 ? '+' : '') + fmt(gap));

      // Sewing line: up to 160 stations, 20 per row. Scale up if the order needs more.
      const cols = 20, rows = 8, cell = 13.2, x0 = 28, y0 = 30;
      const per = Math.max(1, Math.ceil(Math.max(rec, plan) / (cols * rows)));
      const nRec = Math.ceil(rec / per), nPlan = Math.ceil(plan / per);
      const total = Math.max(nRec, nPlan);
      let s = `<text x="${x0}" y="16" class="d-text" text-anchor="start">SEWING LINE</text>
               <text x="${x0 + cols * cell}" y="16" class="d-text d-dimtext" text-anchor="end">1 □ = ${per} operator${per > 1 ? 's' : ''}</text>`;
      for (let i = 0; i < Math.min(total, cols * rows); i++) {
        const c = i % cols, r = Math.floor(i / cols);
        const x = x0 + c * cell, y = y0 + r * cell;
        let cls;
        if (i < Math.min(nRec, nPlan)) cls = 'd-node-fill';
        else if (i < nRec) cls = 'd-acc-fill';          // recommended needs more than the target plan
        else cls = 'ix-extra';                           // target plan carries more than needed
        s += `<rect x="${x + 1.5}" y="${y + 1.5}" width="${cell - 3}" height="${cell - 3}" class="${cls}"/>`;
      }
      // conveyor centre line and dimension line for the recommended headcount
      const lastRow = Math.ceil(Math.min(total, cols * rows) / cols);
      const yb = y0 + rows * cell + 12;
      const wRec = Math.min(nRec, cols) * cell;
      s += `<path d="M${x0 - 10} ${y0 + rows * cell + 3}H${x0 + cols * cell + 10}" class="d-thin d-center"/>
            <path d="M${x0} ${yb}H${x0 + wRec}" class="d-dim"/>
            <path d="M${x0} ${yb - 5}V${yb + 5}M${x0 + wRec} ${yb - 5}V${yb + 5}" class="d-dim"/>
            <text x="${x0 + wRec / 2}" y="${yb + 15}" class="d-text d-dimtext" text-anchor="middle">${rec} recommended</text>`;
      // legend
      const ly = 190;
      s += `<rect x="${x0}" y="${ly - 8}" width="9" height="9" class="d-node-fill"/><text x="${x0 + 13}" y="${ly}" class="d-text" text-anchor="start">Both plans</text>
            <rect x="${x0 + 78}" y="${ly - 8}" width="9" height="9" class="ix-extra"/><text x="${x0 + 91}" y="${ly}" class="d-text" text-anchor="start">Target plan: extra</text>
            <rect x="${x0 + 186}" y="${ly - 8}" width="9" height="9" class="d-acc-fill"/><text x="${x0 + 199}" y="${ly}" class="d-text" text-anchor="start">Target: short</text>`;
      svg.innerHTML = s;
      svg.dataset.rows = lastRow;
    }
    el.addEventListener('input', draw);
    draw();
  };


  /* ---------- OEE by machine and shift, with a downtime Pareto ---------- */
  I.oeeLosses = (el) => {
    // Values from the Excel workbook pivot: average OEE per machine-shift (Kaggle dataset, January 2025).
    const oee = { M1: { A: 90.08, B: 79.47, C: 94.59 }, M2: { A: 97.77, B: 96.47, C: 90.91 } };
    const overall = 91.67, target = 85;
    // Downtime causes as share of total downtime minutes (from the Pareto's cumulative %).
    const cum = [['Electrical', .2212], ['Starved', .4423], ['Changeover', .6322], ['Mechanical', .7752], ['Quality', .8978], ['Blocked', 1]];
    const causes = cum.map((c, i) => ({ n: c[0], s: c[1] - (i ? cum[i - 1][1] : 0) }));
    let sel = { m: 'M1', sh: 'B' };
    const off = new Set();

    el.innerHTML = `
      <div class="ix-title"><span>OEE explorer</span><span class="ix-sub">OEE = Availability × Performance × Quality · 2 machines × 3 shifts</span></div>
      <div class="ix-grid">
        <div class="ix-left">
          <svg class="ix-svg ix-heat" viewBox="0 0 320 200" role="img" aria-label="OEE heatmap by machine and shift. Select a cell to compare it with the 85 percent world-class target."></svg>
          <div class="readout ix-ro">
            <div><span class="k">Selected</span><span class="v" data-o="cell"></span></div>
            <div><span class="k">OEE</span><span class="v ix-acc" data-o="oee"></span></div>
            <div><span class="k">Vs 85% target</span><span class="v" data-o="vt"></span></div>
            <div><span class="k">Vs best cell</span><span class="v" data-o="vb"></span></div>
          </div>
        </div>
        <div class="ix-right">
          <svg class="ix-svg ix-par" viewBox="0 0 320 206" role="img" aria-label="Downtime Pareto by cause. Select a bar to mark that cause as fixed and see how much downtime would remain."></svg>
          <div class="readout ix-ro">
            <div><span class="k">Causes fixed</span><span class="v" data-o="nf"></span></div>
            <div><span class="k">Downtime removed</span><span class="v ix-acc" data-o="cut"></span></div>
            <div><span class="k">Remaining</span><span class="v" data-o="rem"></span></div>
          </div>
          <p class="ix-note">Select a cell to inspect it. Select a bar to mark that downtime cause as fixed. Overall OEE across both machines was ${overall}%.</p>
        </div>
      </div>`;

    const heat = el.querySelector('.ix-heat'), par = el.querySelector('.ix-par');
    const out = (k, t) => { el.querySelector(`[data-o="${k}"]`).textContent = t; };
    const best = Math.max(...Object.values(oee).flatMap((r) => Object.values(r)));

    function drawHeat() {
      const x0 = 70, y0 = 40, w = 76, h = 52;
      let s = `<text x="${x0 + 1.5 * w}" y="22" class="d-text" text-anchor="middle">SHIFT</text>`;
      ['A', 'B', 'C'].forEach((sh, j) => { s += `<text x="${x0 + j * w + w / 2}" y="34" class="d-text">${sh}</text>`; });
      ['M1', 'M2'].forEach((m, i) => {
        s += `<text x="${x0 - 12}" y="${y0 + i * h + h / 2 + 4}" class="d-text" text-anchor="end">${m}</text>`;
        ['A', 'B', 'C'].forEach((sh, j) => {
          const v = oee[m][sh], x = x0 + j * w, y = y0 + i * h;
          const low = v < target;
          const pct = Math.round(25 + (v - 88) / (best - 88) * 60);
          const fill = low ? 'var(--accent)' : `color-mix(in srgb,var(--ok) ${Math.max(20, pct)}%,var(--card))`;
          const on = sel.m === m && sel.sh === sh;
          s += `<g class="ix-cell" tabindex="0" role="button" aria-pressed="${on}" aria-label="${m} shift ${sh}: ${v}% OEE" data-m="${m}" data-sh="${sh}">
                  <rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" style="fill:${fill}"/>
                  <text x="${x + w / 2}" y="${y + h / 2 + 5}" class="d-strong ix-cell-t${low || pct > 60 ? ' inv' : ''}" text-anchor="middle">${v.toFixed(1)}%</text>
                  ${on ? `<rect x="${x - 1}" y="${y - 1}" width="${w + 2}" height="${h + 2}" class="ix-sel"/>` : ''}
                </g>`;
        });
      });
      // OEE scale with the world-class target, drawn like a dimension line
      const sx = (v) => x0 + (v - 75) / 25 * (3 * w);
      const ys = 172, v = oee[sel.m][sel.sh];
      s += `<path d="M${sx(75)} ${ys}H${sx(100)}" class="d-line"/>`;
      [75, 80, 85, 90, 95, 100].forEach((t) => { s += `<path d="M${sx(t)} ${ys - 3}V${ys + 3}" class="d-thin"/><text x="${sx(t)}" y="${ys + 15}" class="d-text d-faint">${t}</text>`; });
      s += `<path d="M${sx(target)} ${ys - 14}V${ys + 4}" class="d-dim d-dash"/><text x="${sx(target)}" y="${ys - 18}" class="d-text d-dimtext">85% world class</text>
            <path d="M${sx(v)} ${ys - 9}l-5 -8h10z" class="d-acc-fill"/>`;
      heat.innerHTML = s;
      out('cell', `${sel.m} · Shift ${sel.sh}`);
      out('oee', v.toFixed(2) + '%');
      const dt = v - target, db = v - best;
      out('vt', (dt >= 0 ? '+' : '') + dt.toFixed(1) + ' pts');
      out('vb', db === 0 ? 'best' : db.toFixed(1) + ' pts');
    }

    function drawPar() {
      const x0 = 34, y0 = 30, H = 132, W = 252, bw = W / causes.length, max = .25;
      let s = `<path d="M${x0} ${y0}V${y0 + H}H${x0 + W}" class="d-line"/>
               <text x="${x0}" y="16" class="d-text" text-anchor="start">SHARE OF DOWNTIME</text>
               <text x="${x0 + W}" y="16" class="d-text d-dimtext" text-anchor="end">cumulative %</text>`;
      [0, .1, .2].forEach((t) => { const y = y0 + H - t / max * H; s += `<text x="${x0 - 5}" y="${y + 3}" class="d-text d-faint" text-anchor="end">${t * 100}</text><path d="M${x0} ${y}h-3" class="d-thin"/>`; });
      const y80 = y0 + H - .8 * H;
      s += `<path d="M${x0 + W} ${y0}V${y0 + H}" class="d-dim"/>`;
      [0, .5, 1].forEach((t) => { const y = y0 + H - t * H; s += `<path d="M${x0 + W} ${y}h3" class="d-dim"/><text x="${x0 + W + 6}" y="${y + 3}" class="d-text d-dimtext" text-anchor="start">${t * 100}</text>`; });
      s += `<path d="M${x0} ${y80}H${x0 + W}" class="d-dim d-dash" opacity=".55"/><text x="${x0 + W + 6}" y="${y80 + 3}" class="d-text d-dimtext" text-anchor="start">80</text>`;
      let line = '', c = 0;
      causes.forEach((k, i) => {
        const x = x0 + i * bw, bh = k.s / max * H, fixed = off.has(k.n);
        c += k.s;
        s += `<g class="ix-bar" tabindex="0" role="button" aria-pressed="${fixed}" aria-label="${k.n}: ${(k.s * 100).toFixed(1)}% of downtime${fixed ? ', marked fixed' : ''}" data-n="${k.n}">
                <rect x="${x}" y="${y0}" width="${bw}" height="${H}" fill="transparent"/>
                <rect x="${x + 6}" y="${y0 + H - bh}" width="${bw - 12}" height="${bh}" class="${fixed ? 'ix-extra' : 'd-hatch'}"/>
                <text x="${x + bw / 2}" y="${y0 + H - bh - 5}" class="d-text" text-anchor="middle">${(k.s * 100).toFixed(1)}</text>
                <text x="${x + bw / 2}" y="${y0 + H + 14 + (i % 2) * 12}" class="d-text${fixed ? ' d-faint' : ''}" text-anchor="middle">${k.n}</text>
                ${fixed ? `<path d="M${x + 8} ${y0 + H - bh / 2}h${bw - 16}" class="d-acc-line"/>` : ''}
              </g>`;
        line += (i ? 'L' : 'M') + (x + bw / 2) + ' ' + (y0 + H - c * H);
      });
      s += `<path d="${line}" class="d-dim"/>` + causes.map((k, i) => '').join('');
      par.innerHTML = s;
      const cut = causes.filter((k) => off.has(k.n)).reduce((a, k) => a + k.s, 0);
      out('nf', `${off.size} of ${causes.length}`);
      out('cut', (cut * 100).toFixed(1) + '%');
      out('rem', ((1 - cut) * 100).toFixed(1) + '%');
    }

    function act(e) {
      const cell = e.target.closest('.ix-cell'), bar = e.target.closest('.ix-bar');
      if (cell) { sel = { m: cell.dataset.m, sh: cell.dataset.sh }; drawHeat(); el.querySelector(`.ix-cell[data-m="${sel.m}"][data-sh="${sel.sh}"]`).focus(); }
      if (bar) { const n = bar.dataset.n; off.has(n) ? off.delete(n) : off.add(n); drawPar(); el.querySelector(`.ix-bar[data-n="${n}"]`).focus(); }
    }
    el.addEventListener('click', act);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest('.ix-cell,.ix-bar')) { e.preventDefault(); act(e); } } });
    drawHeat(); drawPar();
  };

  /* ---------- I-chart with Minitab-style tests for special causes ---------- */
  I.controlChart = (el) => {
    // Simulated example: shaft diameter, nominal 10.00 mm, spec 10.00 ± 0.15 mm.
    const N = 30, BASE = 20, LSL = 9.85, USL = 10.15;
    function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function sample(seed) {
      const r = rng(seed), a = [];
      for (let i = 0; i < N; i++) { const z = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); a.push(+(10 + 0.035 * z).toFixed(3)); }
      return a;
    }
    let seed = 7, data, base;
    // Control limits come from the first 20 points (phase I) and stay fixed, as in practice.
    function setLimits() {
      const b = data.slice(0, BASE), m = b.reduce((x, y) => x + y, 0) / BASE;
      let mr = 0; for (let i = 1; i < BASE; i++) mr += Math.abs(b[i] - b[i - 1]);
      const sg = mr / (BASE - 1) / 1.128;
      base = { cl: m, sg };
    }
    function reset(newSeed) { if (newSeed) seed = newSeed; data = sample(seed); setLimits(); }
    reset();

    el.innerHTML = `
      <div class="ix-title"><span>Control chart lab</span><span class="ix-sub">I-chart · limits from points 1–20 · Minitab tests 1, 2, 3 and 5</span></div>
      <div class="ix-grid">
        <div class="ix-left">
          <svg class="ix-svg ix-cc" viewBox="0 0 320 200" role="img" aria-label="Individuals control chart. Drag a point up or down, or focus it and use the arrow keys, to see which tests for special causes it fails."></svg>
          <div class="readout ix-ro">
            <div><span class="k">Points flagged</span><span class="v ix-acc" data-o="nf"></span></div>
            <div><span class="k">Mean</span><span class="v" data-o="mean"></span></div>
            <div><span class="k">Cp</span><span class="v" data-o="cp"></span></div>
            <div><span class="k">Cpk</span><span class="v" data-o="cpk"></span></div>
          </div>
        </div>
        <div class="ix-right">
          <div class="ix-seg" role="group" aria-label="Add a special cause">
            <button type="button" data-a="shift">Shift mean</button>
            <button type="button" data-a="trend">Add trend</button>
            <button type="button" data-a="spike">Add outlier</button>
            <button type="button" data-a="new">New sample</button>
            <button type="button" data-a="reset">Reset</button>
          </div>
          <ul class="ix-tests" aria-live="polite"></ul>
          <p class="ix-note">Simulated data: a shaft diameter of 10.00 ± 0.15 mm. Drag any point, or use the buttons to inject a special cause and watch which test catches it.</p>
        </div>
      </div>`;

    const svg = el.querySelector('.ix-cc');
    const out = (k, t) => { el.querySelector(`[data-o="${k}"]`).textContent = t; };
    const X0 = 18, X1 = 258, Y0 = 18, Y1 = 166;
    const lo = () => base.cl - 4.2 * base.sg, hi = () => base.cl + 4.2 * base.sg;
    const px = (i) => X0 + i * (X1 - X0) / (N - 1);
    const py = (v) => Y1 - (v - lo()) / (hi() - lo()) * (Y1 - Y0);
    const vy = (y) => lo() + (Y1 - y) / (Y1 - Y0) * (hi() - lo());

    function tests() {
      const { cl, sg } = base, z = data.map((v) => (v - cl) / sg), f = data.map(() => []);
      const T = { 1: '1 point more than 3σ from the centre line', 2: '9 points in a row on the same side', 3: '6 points in a row all increasing or all decreasing', 5: '2 out of 3 points more than 2σ on the same side' };
      z.forEach((v, i) => { if (Math.abs(v) > 3) f[i].push(1); });
      for (let i = 8; i < N; i++) { const w = z.slice(i - 8, i + 1); if (w.every((v) => v > 0) || w.every((v) => v < 0)) f[i].push(2); }
      for (let i = 5; i < N; i++) { const w = data.slice(i - 5, i + 1); let up = true, dn = true; for (let k = 1; k < 6; k++) { if (w[k] <= w[k - 1]) up = false; if (w[k] >= w[k - 1]) dn = false; } if (up || dn) f[i].push(3); }
      for (let i = 2; i < N; i++) { const w = z.slice(i - 2, i + 1); if (w.filter((v) => v > 2).length >= 2 || w.filter((v) => v < -2).length >= 2) if (Math.abs(z[i]) > 2) f[i].push(5); }
      return { f, T };
    }

    function draw() {
      const { cl, sg } = base, { f, T } = tests();
      const lim = [[3, 'UCL'], [2, ''], [-2, ''], [-3, 'LCL']];
      let s = `<path d="M${X0} ${Y0 - 6}V${Y1}H${X1 + 4}" class="d-thin"/>
               <rect x="${px(0) - 4}" y="${Y0 - 8}" width="${px(BASE - 1) - px(0) + 8}" height="${Y1 - Y0 + 10}" class="ix-phase"/>
               <text x="${(px(0) + px(BASE - 1)) / 2}" y="${Y1 + 14}" class="d-text d-faint">limits set on points 1–20</text>
               <path d="M${X0} ${py(cl)}H${X1}" class="d-line"/><text x="${X1 + 6}" y="${py(cl) + 3}" class="d-text" text-anchor="start">CL ${cl.toFixed(3)}</text>`;
      lim.forEach(([k, l]) => {
        const y = py(cl + k * sg);
        s += `<path d="M${X0} ${y}H${X1}" class="${Math.abs(k) === 3 ? 'd-acc-line ix-lim' : 'd-thin d-dash'}"/>`;
        if (l) s += `<text x="${X1 + 6}" y="${y + 3}" class="d-text" text-anchor="start">${l} ${(cl + k * sg).toFixed(3)}</text>`;
      });
      [1, 10, 20, 30].forEach((n) => { s += `<text x="${px(n - 1)}" y="${Y1 + 26}" class="d-text d-faint">${n}</text>`; });
      s += `<path d="${data.map((v, i) => (i ? 'L' : 'M') + px(i) + ' ' + py(v)).join('')}" class="d-thin" style="stroke:var(--ink-2)"/>`;
      data.forEach((v, i) => {
        const bad = f[i].length > 0;
        s += `<g class="ix-pt" tabindex="0" role="slider" aria-label="Point ${i + 1}" aria-valuenow="${v.toFixed(3)}" aria-valuetext="${v.toFixed(3)} mm${bad ? ', fails test ' + f[i].join(', ') : ''}" data-i="${i}">
                <circle cx="${px(i)}" cy="${py(v)}" r="9" fill="transparent"/>
                <circle cx="${px(i)}" cy="${py(v)}" r="${bad ? 3.6 : 2.8}" class="${bad ? 'd-acc-fill' : 'd-node-fill'}"/>
                ${bad ? `<text x="${px(i)}" y="${py(v) - 7}" class="d-text ix-tno">${f[i].join(',')}</text>` : ''}
              </g>`;
      });
      svg.innerHTML = s;

      const flagged = f.filter((x) => x.length).length;
      const m = data.reduce((a, b) => a + b, 0) / N;
      let mr = 0; for (let i = 1; i < N; i++) mr += Math.abs(data[i] - data[i - 1]);
      const sw = mr / (N - 1) / 1.128;
      out('nf', `${flagged} of ${N}`);
      out('mean', m.toFixed(3));
      out('cp', ((USL - LSL) / (6 * sw)).toFixed(2));
      out('cpk', (Math.min(USL - m, m - LSL) / (3 * sw)).toFixed(2));

      const hits = {};
      f.forEach((x, i) => x.forEach((t) => { (hits[t] = hits[t] || []).push(i + 1); }));
      const ul = el.querySelector('.ix-tests');
      ul.innerHTML = Object.keys(hits).length
        ? Object.keys(hits).map((t) => `<li><b>Test ${t}</b><span>${T[t]}</span><small>Point${hits[t].length > 1 ? 's' : ''} ${hits[t].join(', ')}</small></li>`).join('')
        : '<li class="ok"><b>In control</b><span>No test for special causes failed.</span></li>';
    }

    // Drag and keyboard editing
    let drag = null;
    const toSvgY = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()).y; };
    svg.addEventListener('pointerdown', (e) => { const g = e.target.closest('.ix-pt'); if (!g) return; drag = +g.dataset.i; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
    svg.addEventListener('pointermove', (e) => { if (drag === null) return; const y = Math.max(Y0, Math.min(Y1, toSvgY(e))); data[drag] = +vy(y).toFixed(3); draw(); });
    const end = () => { if (drag !== null) { const i = drag; drag = null; const g = svg.querySelector(`.ix-pt[data-i="${i}"]`); if (g) g.focus({ preventScroll: true }); } };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    svg.addEventListener('keydown', (e) => {
      const g = e.target.closest('.ix-pt'); if (!g || !/^Arrow(Up|Down)$/.test(e.key)) return;
      e.preventDefault(); const i = +g.dataset.i;
      data[i] = +Math.max(lo(), Math.min(hi(), data[i] + (e.key === 'ArrowUp' ? 1 : -1) * base.sg * 0.25)).toFixed(3);
      draw(); svg.querySelector(`.ix-pt[data-i="${i}"]`).focus();
    });

    el.querySelector('.ix-seg').addEventListener('click', (e) => {
      const a = e.target.closest('button'); if (!a) return;
      const sg = base.sg;
      if (a.dataset.a === 'shift') for (let i = BASE; i < N; i++) data[i] = +(data[i] + 1.6 * sg).toFixed(3);
      if (a.dataset.a === 'trend') for (let i = 21; i < 28; i++) data[i] = +(base.cl - 1.2 * sg + (i - 21) * 0.45 * sg).toFixed(3);
      if (a.dataset.a === 'spike') data[28] = +(base.cl + 3.6 * sg).toFixed(3);
      if (a.dataset.a === 'new') reset(Math.floor(Math.random() * 1e6));
      if (a.dataset.a === 'reset') reset(7);
      draw();
    });
    draw();
  };

  /* ---------- Shared helpers for the quality lab ---------- */
  const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  function verdict(el, cls, text) { el.className = 'ix-verdict ' + cls; el.textContent = text; }

  /* ---------- Process capability ---------- */
  I.capability = (el) => {
    const LSL = 9.85, USL = 10.15, TGT = 10.00, N = 120;
    // Fixed standard-normal scores, so the histogram moves smoothly as the sliders change.
    const zs = []; let seed = 11;
    const r = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < N; i++) zs.push(Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()));
    el.innerHTML = `
      <div class="ix-grid">
        <div class="ix-left">
          <svg class="ix-svg" viewBox="0 0 320 200" role="img" aria-label="Histogram of shaft diameters with a fitted normal curve and the specification limits. Parts outside the limits are shaded red."></svg>
          <div class="readout ix-ro">
            <div><span class="k">Cp</span><span class="v" data-o="cp"></span></div>
            <div><span class="k">Cpk</span><span class="v ix-acc" data-o="cpk"></span></div>
            <div><span class="k">Expected PPM out</span><span class="v" data-o="ppm"></span></div>
            <div><span class="k">In this sample</span><span class="v" data-o="obs"></span></div>
          </div>
        </div>
        <div class="ix-right">
          <div class="ix-ctls">
            ${slider('cap-mu', 'Process mean', 9.90, 10.10, 0.001, 10.02, ' mm', 3)}
            ${slider('cap-sd', 'Process σ', 0.010, 0.070, 0.001, 0.035, ' mm', 3)}
          </div>
          <p class="ix-verdict" aria-live="polite"></p>
          <p class="ix-note">Cp compares the tolerance with the process spread. Cpk also checks how centred the process is, so moving the mean off target lowers Cpk but not Cp. A common target is Cpk ≥ 1.33. Simulated data, spec 10.00 ± 0.15 mm.</p>
        </div>
      </div>`;
    const svg = el.querySelector('svg'), v = (id) => +el.querySelector('#' + id).value;
    const out = (k, t) => { el.querySelector(`[data-o="${k}"]`).textContent = t; };
    const X0 = 16, X1 = 304, B = 150, lo = 9.78, hi = 10.22;
    const px = (x) => X0 + (x - lo) / (hi - lo) * (X1 - X0);
    function draw() {
      syncOutputs(el);
      const mu = v('cap-mu'), sd = v('cap-sd');
      const xs = zs.map((z) => mu + sd * z);
      const bins = 22, bw = (hi - lo) / bins, cnt = new Array(bins).fill(0);
      xs.forEach((x) => { const k = Math.floor((x - lo) / bw); if (k >= 0 && k < bins) cnt[k]++; });
      const peak = N * bw / (sd * Math.sqrt(2 * Math.PI));
      const scale = 108 / Math.max(peak, ...cnt, 1);
      let s = `<path d="M${X0} ${B}H${X1}" class="d-line"/>`;
      cnt.forEach((c, k) => {
        const a = lo + k * bw, out = a + bw <= LSL || a >= USL;
        if (c) s += `<rect x="${px(a) + .6}" y="${B - c * scale}" width="${px(a + bw) - px(a) - 1.2}" height="${c * scale}" class="${out ? 'd-acc-fill' : 'd-hatch'}"/>`;
      });
      let curve = '';
      for (let i = 0; i <= 120; i++) { const x = lo + (hi - lo) * i / 120, y = N * bw * Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI)); curve += (i ? 'L' : 'M') + px(x).toFixed(1) + ' ' + (B - y * scale).toFixed(1); }
      s += `<path d="${curve}" class="d-dim" style="stroke-width:1.6"/>`;
      [[LSL, 'LSL 9.85'], [USL, 'USL 10.15']].forEach(([x, l]) => { s += `<path d="M${px(x)} 26V${B + 4}" class="d-acc-line ix-lim"/><text x="${px(x)}" y="20" class="d-text">${l}</text>`; });
      s += `<path d="M${px(TGT)} 34V${B}" class="d-thin d-center"/><text x="${px(TGT)}" y="30" class="d-text d-faint">target</text>`;
      // ±3σ dimension line under the axis
      const a3 = Math.max(X0, px(mu - 3 * sd)), b3 = Math.min(X1, px(mu + 3 * sd)), yd = B + 14;
      s += `<path d="M${a3} ${yd}H${b3}M${a3} ${yd - 4}V${yd + 4}M${b3} ${yd - 4}V${yd + 4}" class="d-dim"/>
            <text x="${(a3 + b3) / 2}" y="${yd - 4}" class="d-text d-dimtext">6σ spread</text>`;
      svg.innerHTML = s;
      const cp = (USL - LSL) / (6 * sd), cpk = Math.min(USL - mu, mu - LSL) / (3 * sd);
      const ppm = (Phi((LSL - mu) / sd) + 1 - Phi((USL - mu) / sd)) * 1e6;
      out('cp', cp.toFixed(2)); out('cpk', cpk.toFixed(2));
      out('ppm', ppm < 1 ? '< 1' : fmt(ppm));
      out('obs', `${xs.filter((x) => x < LSL || x > USL).length} of ${N} out`);
      const vEl = el.querySelector('.ix-verdict');
      if (cpk >= 1.33) verdict(vEl, 'ok', 'Capable: Cpk ≥ 1.33');
      else if (cpk >= 1) verdict(vEl, 'warn', 'Marginal: Cpk between 1.00 and 1.33');
      else verdict(vEl, 'bad', 'Not capable: Cpk below 1.00');
    }
    el.addEventListener('input', draw); draw();
  };

  /* ---------- Gage R&R (components of variation) ---------- */
  I.gageRR = (el) => {
    const TOL = 0.30;
    el.innerHTML = `
      <div class="ix-grid">
        <div class="ix-left">
          <svg class="ix-svg" viewBox="0 0 320 214" role="img" aria-label="Components of variation bar chart: Gage R&amp;R, repeatability, reproducibility and part-to-part, as percent of study variation, with 10 and 30 percent guide lines."></svg>
          <div class="readout ix-ro">
            <div><span class="k">%Study var</span><span class="v ix-acc" data-o="sv"></span></div>
            <div><span class="k">%Tolerance</span><span class="v" data-o="tol"></span></div>
            <div><span class="k">Distinct categories</span><span class="v" data-o="ndc"></span></div>
          </div>
        </div>
        <div class="ix-right">
          <div class="ix-ctls one">
            ${slider('grr-ev', 'Repeatability σ', 0.000, 0.015, 0.0005, 0.004, ' mm', 4)}
            ${slider('grr-av', 'Reproducibility σ', 0.000, 0.015, 0.0005, 0.002, ' mm', 4)}
            ${slider('grr-pv', 'Part-to-part σ', 0.005, 0.050, 0.0005, 0.030, ' mm', 4)}
          </div>
          <p class="ix-verdict" aria-live="polite"></p>
          <p class="ix-note">Repeatability is the same operator measuring the same part again. Reproducibility is different operators measuring it. Guidelines: under 10% acceptable, 10–30% may be acceptable depending on the use, over 30% unacceptable, and at least 5 distinct categories. Simulated study, tolerance 0.30 mm.</p>
        </div>
      </div>`;
    const svg = el.querySelector('svg'), v = (id) => +el.querySelector('#' + id).value;
    const out = (k, t) => { el.querySelector(`[data-o="${k}"]`).textContent = t; };
    function draw() {
      syncOutputs(el);
      const ev = v('grr-ev'), av = v('grr-av'), pv = v('grr-pv');
      const grr = Math.hypot(ev, av), tv = Math.hypot(grr, pv);
      const pct = (x) => x / tv * 100;
      const rows = [['Gage R&R', pct(grr), true], ['Repeatability', pct(ev)], ['Reproducibility', pct(av)], ['Part-to-part', pct(pv)]];
      const X0 = 96, X1 = 296, Y0 = 30, rh = 26, px = (p) => X0 + p / 100 * (X1 - X0);
      let s = `<rect x="${X0}" y="${Y0 - 8}" width="${px(10) - X0}" height="${rows.length * rh + 8}" class="ix-zone ok"/>
               <rect x="${px(10)}" y="${Y0 - 8}" width="${px(30) - px(10)}" height="${rows.length * rh + 8}" class="ix-zone warn"/>
               <rect x="${px(30)}" y="${Y0 - 8}" width="${X1 - px(30)}" height="${rows.length * rh + 8}" class="ix-zone bad"/>
               <text x="${X0}" y="16" class="d-text" text-anchor="start">% STUDY VARIATION</text>`;
      [0, 10, 30, 50, 100].forEach((t) => { s += `<path d="M${px(t)} ${Y0 + rows.length * rh}v4" class="d-thin"/><text x="${px(t)}" y="${Y0 + rows.length * rh + 15}" class="d-text d-faint">${t}</text>`; });
      [10, 30].forEach((t) => { s += `<path d="M${px(t)} ${Y0 - 8}V${Y0 + rows.length * rh}" class="d-dim d-dash"/>`; });
      rows.forEach(([n, p, key], i) => {
        const y = Y0 + i * rh;
        s += `<text x="${X0 - 8}" y="${y + 15}" class="d-text${key ? ' d-strong' : ''}" text-anchor="end">${n}</text>
              <rect x="${X0}" y="${y + 4}" width="${Math.max(0.5, px(Math.min(p, 100)) - X0)}" height="16" class="${key ? (p > 30 ? 'd-acc-fill' : 'd-node-fill') : 'd-hatch'}"/>
              <text x="${Math.min(px(Math.min(p, 100)) + 5, X1 - 2)}" y="${y + 16}" class="d-text" text-anchor="${px(p) + 34 > X1 ? 'end' : 'start'}">${p.toFixed(1)}%</text>`;
      });
      // 6σ spreads against the tolerance, drawn to the same scale
      const sc = 150 / TOL, y1 = 172;
      [['Tolerance', TOL, 'd-thin d-dash'], ['Parts 6σ', 6 * pv, 'd-line'], ['Gauge 6σ', 6 * grr, 'd-acc-line']].forEach(([l, w, c], i) => {
        const y = y1 + i * 13, w2 = Math.min(w, TOL * 1.25) * sc / 2, cx = X0 + 75;
        s += `<text x="${X0 - 8}" y="${y + 3}" class="d-text" text-anchor="end">${l}</text><path d="M${cx - w2} ${y}H${cx + w2}" class="${c}"/>`;
      });
      svg.innerHTML = s;
      const sv = pct(grr), ndc = Math.max(1, Math.floor(1.41 * pv / Math.max(grr, 1e-9)));
      out('sv', sv.toFixed(1) + '%');
      out('tol', (6 * grr / TOL * 100).toFixed(1) + '%');
      out('ndc', ndc >= 50 ? '50+' : String(ndc));
      const vEl = el.querySelector('.ix-verdict');
      if (sv < 10 && ndc >= 5) verdict(vEl, 'ok', 'Acceptable measurement system');
      else if (sv <= 30 && ndc >= 5) verdict(vEl, 'warn', 'May be acceptable, depending on the application');
      else verdict(vEl, 'bad', sv > 30 ? 'Unacceptable: the gauge hides real part differences' : 'Too few distinct categories to tell parts apart');
    }
    el.addEventListener('input', draw); draw();
  };

  /* ---------- Quality lab: tabs that hold the three tools ---------- */
  I.qualityLab = (el) => {
    const tabs = [['controlChart', 'Control chart'], ['capability', 'Capability'], ['gageRR', 'Gage R&R']];
    el.innerHTML = `
      <div class="ix-title"><span>Quality methods lab</span><span class="ix-sub">Three tools from the library, on simulated shaft-diameter data</span></div>
      <div class="ix-tabs" role="tablist" aria-label="Quality tools">
        ${tabs.map(([k, l], i) => `<button type="button" role="tab" id="ql-tab-${k}" aria-controls="ql-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-k="${k}">${l}</button>`).join('')}
      </div>
      <div class="ix-panel" id="ql-panel" role="tabpanel"></div>`;
    const list = el.querySelector('.ix-tabs');
    let panelRef = el.querySelector('.ix-panel');
    function show(k) {
      list.querySelectorAll('button').forEach((b) => { const on = b.dataset.k === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      const fresh = panelRef.cloneNode(false); panelRef.replaceWith(fresh); // drop old listeners
      fresh.setAttribute('aria-labelledby', 'ql-tab-' + k);
      panelRef = fresh; I[k](fresh);
      if (k === 'controlChart') { const t = fresh.querySelector('.ix-title'); if (t) t.remove(); }
    }
    list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.k); });
    list.addEventListener('keydown', (e) => {
      if (!/^Arrow(Left|Right)$/.test(e.key)) return;
      const bs = [...list.querySelectorAll('button')], i = bs.indexOf(document.activeElement);
      const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; n.focus(); show(n.dataset.k);
    });
    show('controlChart');
  };

  /* ---------- Recall-driven FMEA explorer ---------- */
  I.recallFmea = (el) => {
    // From the Excel workbook: [failure mode, recall campaigns, potentially affected units]
    const modes = [
      ["Loose connection", 66, 1225098],
      ["Fuel pump failure", 46, 9031713],
      ["Crack or fracture", 42, 3808970],
      ["Seal or gasket", 32, 572946],
      ["Leak, cause not stated", 29, 489246],
      ["Wear or chafing", 28, 318160],
      ["Wrong/missing part", 27, 96582],
      ["Crash integrity", 13, 463199],
      ["Other", 12, 2028668],
      ["Electrical fault", 12, 1052321],
      ["Software", 12, 831448],
      ["Material degradation", 9, 750270],
      ["Corrosion", 8, 357230],
      ["Heat damage", 7, 440007],
      ["Contamination", 6, 27627],
      ["Fuel level error", 6, 74613]
    ];
    // FMEA cause lines: now / aft = [S, O, D, Action Priority]
    const lines = [
      { n: 1, m: "Fuel pump failure", c: "Supplier part", k: 7, now: [8, 4, 9, "H"], aft: [8, 4, 6, "M"], a: "Plating thickness and adhesion tests in PPAP and lot release; supplier process audit." },
      { n: 2, m: "Fuel pump failure", c: "Manufacturing process", k: 5, now: [8, 4, 9, "H"], aft: [8, 4, 5, "M"], a: "Impeller Cpk of 1.67 or better, crimp force monitoring, flow and pressure test of every pump." },
      { n: 3, m: "Fuel pump failure", c: "Material", k: 2, now: [8, 3, 9, "M"], aft: [8, 3, 7, "M"], a: "Fuel immersion test (E10, E85) before release; re-validate every material change." },
      { n: 4, m: "Fuel pump failure", c: "Unknown", k: 31, now: [8, 8, 9, "H"], aft: [8, 6, 7, "H"], a: "Teardown of field returns, Weibull analysis of warranty data, endurance run-in per lot." },
      { n: 5, m: "Crack or fracture", c: "Unknown", k: 29, now: [10, 8, 9, "H"], aft: [10, 6, 7, "H"], a: "Pressure-pulse and thermal-cycle fatigue tests; periodic burst tests per lot." },
      { n: 6, m: "Crack or fracture", c: "Manufacturing process", k: 6, now: [10, 4, 7, "H"], aft: [10, 3, 4, "L"], a: "Weld monitoring with automatic reject; 100% leak test; periodic weld peel test." },
      { n: 7, m: "Crack or fracture", c: "Design", k: 5, now: [10, 4, 9, "H"], aft: [10, 3, 7, "H"], a: "Thermal mapping, heat shields and a minimum clearance rule in design." },
      { n: 8, m: "Loose connection", c: "Assembly", k: 49, now: [10, 8, 4, "H"], aft: [10, 3, 2, "L"], a: "Torque and angle monitoring with reject; connector click check; lock-ring sensor." },
      { n: 9, m: "Loose connection", c: "Manufacturing process", k: 2, now: [10, 3, 7, "H"], aft: [10, 3, 4, "L"], a: "Crimp force monitoring with 100% reject; pull-test samples every shift." },
      { n: 10, m: "Loose connection", c: "Unknown", k: 14, now: [10, 5, 7, "H"], aft: [10, 3, 7, "H"], a: "Prevailing-torque or thread-locking fasteners; vibration test of fuel joints." },
      { n: 11, m: "Seal or gasket", c: "Manufacturing process", k: 9, now: [10, 5, 6, "H"], aft: [10, 3, 2, "L"], a: "100% helium leak test of tanks and sealed assemblies; seam process monitoring." },
      { n: 12, m: "Seal or gasket", c: "Material", k: 4, now: [10, 4, 9, "H"], aft: [10, 3, 6, "M"], a: "Heat and fuel ageing test of seal materials; material certificates per lot." },
      { n: 13, m: "Seal or gasket", c: "Design", k: 4, now: [10, 4, 9, "H"], aft: [10, 3, 5, "M"], a: "Tolerance stack-up of cap and neck; rollover valve seal test; go/no-go gauge." },
      { n: 14, m: "Seal or gasket", c: "Assembly", k: 3, now: [10, 3, 4, "L"], aft: [10, 3, 2, "L"], a: "Vision check of O-ring seating; assembly lubricant; leak test after assembly." },
      { n: 15, m: "Wear or chafing", c: "Design", k: 15, now: [10, 7, 9, "H"], aft: [10, 3, 7, "H"], a: "Clearance study with a minimum gap rule; protective sleeves; routing standard." },
      { n: 16, m: "Wear or chafing", c: "Assembly", k: 11, now: [10, 5, 7, "H"], aft: [10, 3, 5, "M"], a: "Routing fixture and fixed clips; photo standard and end-of-line routing check." }
    ];
    const N = modes.reduce((a, m) => a + m[1], 0), U = modes.reduce((a, m) => a + m[2], 0);
    const inFmea = new Set(lines.map((l) => l.m));
    const AP = { H: 'High', M: 'Medium', L: 'Low' };
    let by = 1, when = 'now', mode = 'Loose connection', sel = 8;

    el.innerHTML = `
      <div class="ix-title"><span>Recall FMEA explorer</span><span class="ix-sub">${N} NHTSA campaigns · ${fmt(U / 1e6, 1)} M potentially affected units · 16 FMEA cause lines</span></div>
      <div class="ix-grid">
        <div class="ix-left">
          <div class="ix-seg" role="group" aria-label="Rank failure modes by" style="margin:0 0 10px">
            <button type="button" data-by="1">By campaigns</button><button type="button" data-by="2">By affected units</button>
          </div>
          <svg class="ix-svg ix-modes" viewBox="0 0 320 262" role="group" aria-label="Failure modes ranked. Select one of the five modes covered by the FMEA to mark its cause lines."></svg>
          <div class="readout ix-ro">
            <div><span class="k">Failure mode</span><span class="v" data-o="mode"></span></div>
            <div><span class="k">Campaigns</span><span class="v" data-o="camp"></span></div>
            <div><span class="k">Affected units</span><span class="v" data-o="units"></span></div>
            <div><span class="k">Share of units</span><span class="v ix-acc" data-o="share"></span></div>
          </div>
        </div>
        <div class="ix-right">
          <div class="ix-seg" role="group" aria-label="FMEA state" style="margin-bottom:10px">
            <button type="button" data-when="now">Current</button><button type="button" data-when="aft">After actions</button>
          </div>
          <svg class="ix-svg ix-ap" viewBox="0 0 320 176" role="group" aria-label="Action Priority of the 16 FMEA cause lines. Select a line to see its scores and action."></svg>
          <ul class="ix-tests" aria-live="polite"></ul>
          <p class="ix-note">Select a failure mode in bold to outline its cause lines, or a numbered line to see its scores and action. After-action scores are estimates.</p>
        </div>
      </div>`;
    const $m = el.querySelector('.ix-modes'), $a = el.querySelector('.ix-ap'), $d = el.querySelector('.ix-tests');
    const out = (k, t) => { el.querySelector(`[data-o="${k}"]`).textContent = t; };

    function drawModes() {
      const rows = modes.slice().sort((a, b) => b[by] - a[by]), max = rows[0][by], x0 = 122, W = 150, rh = 14.6, y0 = 22;
      let s = `<text x="8" y="14" class="d-text" text-anchor="start">FAILURE MODE</text><text x="312" y="14" class="d-text d-dimtext" text-anchor="end">${by === 1 ? 'campaigns' : 'units, millions'}</text>`;
      rows.forEach((m, i) => {
        const y = y0 + i * rh, w = Math.max(1, m[by] / max * W), can = inFmea.has(m[0]), on = m[0] === mode;
        const val = by === 1 ? m[1] : fmt(m[2] / 1e6, 2);
        s += `<g${can ? ` class="ix-cell" tabindex="0" role="button" aria-pressed="${on}" data-m="${m[0]}" aria-label="${m[0]}: ${m[1]} campaigns, ${fmt(m[2] / 1e6, 2)} million units"` : ''}>
          <rect x="4" y="${y}" width="312" height="${rh}" fill="transparent"/>
          <text x="${x0 - 6}" y="${y + 10.6}" class="d-text${can ? ' d-strong' : ' d-faint'}" style="font-size:10px" text-anchor="end">${m[0]}</text>
          <rect x="${x0}" y="${y + 2.3}" width="${w}" height="${rh - 4.6}" class="${on ? 'd-acc-fill' : can ? 'd-node-fill' : 'd-hatch'}"/>
          <text x="${x0 + w + 5}" y="${y + 10.6}" class="d-text" style="font-size:10px" text-anchor="start">${val}</text></g>`;
      });
      $m.innerHTML = s;
      const m = modes.find((q) => q[0] === mode);
      out('mode', m[0]); out('camp', `${m[1]} of ${N}`); out('units', fmt(m[2] / 1e6, 2) + ' M'); out('share', fmt(m[2] / U * 100, 1) + '%');
      el.querySelectorAll('[data-by]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.by === by));
    }
    function drawAp() {
      const x0 = 16, y0 = 28, w = 72, h = 28;
      const high = lines.filter((l) => l[when][3] === 'H').length;
      let s = `<text x="${x0}" y="17" class="d-text" text-anchor="start">ACTION PRIORITY</text><text x="${x0 + 4 * w}" y="17" class="d-text d-strong" text-anchor="end">${high} of 16 high</text>`;
      lines.forEach((l, i) => {
        const x = x0 + (i % 4) * w, y = y0 + Math.floor(i / 4) * h, p = l[when][3], on = l.n === sel;
        s += `<g class="ix-cell" tabindex="0" role="button" aria-pressed="${on}" data-n="${l.n}" aria-label="Line ${l.n}, ${l.m}, ${l.c}: ${AP[p]}">
          <rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" class="ix-ap-${p}"/>
          <text x="${x + 9}" y="${y + h / 2 + 4}" class="d-text${p === 'H' ? ' ix-inv' : ''}" text-anchor="start">${l.n}</text>
          <text x="${x + w - 9}" y="${y + h / 2 + 4}" class="d-text d-strong${p === 'H' ? ' ix-inv' : ''}" text-anchor="end">${p}</text>
          ${l.m === mode ? `<rect x="${x + 3.5}" y="${y + 3.5}" width="${w - 7}" height="${h - 7}" class="ix-mark${p === 'H' ? ' inv' : ''}"/>` : ''}
          ${on ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="ix-sel"/>` : ''}</g>`;
      });
      [['H', 'High'], ['M', 'Medium'], ['L', 'Low']].forEach(([p, t], i) => {
        const x = x0 + 2 + i * 62; s += `<rect x="${x}" y="153" width="10" height="10" class="ix-ap-${p}"/><text x="${x + 15}" y="162" class="d-text" text-anchor="start">${t}</text>`;
      });
      s += `<rect x="${x0 + 190}" y="153" width="10" height="10" class="ix-mark"/><text x="${x0 + 205}" y="162" class="d-text" text-anchor="start">Selected mode</text>`;
      $a.innerHTML = s;
      const l = lines.find((q) => q.n === sel), f = (q) => `S${q[0]} · O${q[1]} · D${q[2]} → ${AP[q[3]]}`;
      $d.innerHTML = `<li class="${{ H: 'bad', M: 'warn', L: 'ok' }[l[when][3]]}"><b>${l.n}</b><span><strong>${l.m}, ${l.c === 'Unknown' ? 'cause not stated' : l.c.toLowerCase()}</strong> (${l.k} campaigns)</span><small>Current: ${f(l.now)}</small><small>After: ${f(l.aft)}</small><span style="grid-column:2">${l.a}</span></li>`;
      el.querySelectorAll('[data-when]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.when === when));
    }
    function act(e) {
      const t = e.target, b = t.closest('[data-by]'), w = t.closest('[data-when]'), m = t.closest('[data-m]'), n = t.closest('[data-n]');
      if (b) { by = +b.dataset.by; drawModes(); }
      if (w) { when = w.dataset.when; drawAp(); }
      if (m) { mode = m.dataset.m; sel = lines.filter((l) => l.m === mode).sort((p, q) => q.k - p.k)[0].n; drawModes(); drawAp(); el.querySelector(`[data-m="${mode}"]`).focus(); }
      if (n) { sel = +n.dataset.n; mode = lines.find((l) => l.n === sel).m; drawModes(); drawAp(); el.querySelector(`[data-n="${sel}"]`).focus(); }
    }
    el.addEventListener('click', act);
    el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.ix-cell')) { e.preventDefault(); act(e); } });
    drawModes(); drawAp();
  };

  window.Interactives = I;
})();
