/* Interactive figures shown inside the project dialog.
   A project opts in with  interactive: "<name>"  in data/site.js.
   Each entry is a function(el) that builds the figure inside el. */
(function () {
  const I = {};
  const NS = 'http://www.w3.org/2000/svg';
  const fmt = (n, d = 0) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });

  function slider(id, label, min, max, step, value, unit, digits) {
    return `<label class="ix-ctl" for="${id}">
      <span class="ix-k">${label}</span>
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

  window.Interactives = I;
})();
