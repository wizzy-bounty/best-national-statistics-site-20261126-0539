window.Charts = (() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n, d = 1) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  function lineChart(points, opts = {}) {
    const w = 640, h = 280, pad = { l: 48, r: 18, t: 24, b: 38 };
    const vals = points.map((p) => p.value);
    let min = Math.min(...vals), max = Math.max(...vals);
    if (opts.zero) min = Math.min(0, min);
    const span = (max - min) || 1;
    min -= span * 0.12; max += span * 0.12;
    const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, points.length - 1);
    const y = (v) => pad.t + ((max - v) * (h - pad.t - pad.b)) / (max - min);
    const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(" ");
    const ticks = [min, min + (max - min) / 2, max];
    const grid = ticks.map((t) => `<line class="gridline" x1="${pad.l}" y1="${y(t)}" x2="${w - pad.r}" y2="${y(t)}"/><text class="chart-label" x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end">${fmt(t, opts.decimals ?? 1)}</text>`).join("");
    const dots = points.map((p, i) => `<circle class="dot ${opts.tone || ""}" cx="${x(i)}" cy="${y(p.value)}" r="4.5"/><text class="chart-value" x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle">${fmt(p.value, opts.decimals ?? 1)}${opts.suffix || ""}</text><text class="chart-label" x="${x(i)}" y="${h - 12}" text-anchor="middle">${p.year}</text>`).join("");
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Line chart")}">${grid}<path class="line ${opts.tone || ""}" d="${path}"/>${dots}</svg>`;
  }

  function barChart(items, opts = {}) {
    const w = 640, rowH = 42, h = Math.max(190, items.length * rowH + 34), padL = opts.labelWidth || 190, padR = 74;
    const max = Math.max(...items.map((d) => d.value)) * 1.12;
    const rows = items.map((d, i) => {
      const y = 18 + i * rowH;
      const bw = ((w - padL - padR) * d.value) / max;
      return `<text class="chart-label" x="${padL - 10}" y="${y + 19}" text-anchor="end">${esc(d.label)}</text><rect class="bar ${d.color || opts.tone || ""}" x="${padL}" y="${y + 5}" width="${bw.toFixed(1)}" height="18" rx="6"/><text class="chart-value" x="${padL + bw + 8}" y="${y + 19}">${fmt(d.value, opts.decimals ?? 1)}${opts.suffix || ""}</text>`;
    }).join("");
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}">${rows}</svg>`;
  }

  function donut(items, opts = {}) {
    const colors = ["#087f78", "#315f9e", "#d99a2b", "#c8402e"];
    const total = items.reduce((a, d) => a + d.value, 0) || 1;
    let start = -90;
    const arcs = items.map((d, i) => {
      const sweep = (d.value / total) * 360;
      const end = start + sweep;
      const large = sweep > 180 ? 1 : 0;
      const r = 78, cx = 120, cy = 120;
      const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
      const [x1, y1] = p(start), [x2, y2] = p(end);
      start = end;
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="34"/>`;
    }).join("");
    const labels = items.map((d, i) => `<text class="chart-label" x="255" y="${58 + i * 34}"><tspan font-weight="800" fill="#14213d">${esc(d.label)}</tspan> — ${fmt(d.value, 1)}%</text>`).join("");
    return `<svg class="chart" viewBox="0 0 520 240" role="img" aria-label="${esc(opts.label || "Donut chart")}">${arcs}<circle cx="120" cy="120" r="45" fill="#fffdf8"/><text x="120" y="116" text-anchor="middle" class="chart-value">GDP</text><text x="120" y="134" text-anchor="middle" class="chart-label">value added</text>${labels}</svg>`;
  }

  function pyramid(bands) {
    const max = Math.max(...bands.flatMap((b) => [b.male, b.female]));
    const rows = bands.map((b) => `<div class="pyr-row"><span>${b.label}</span><div class="pyr-bar left"><i style="width:${(b.male / max) * 100}%"></i></div><div class="pyr-bar right"><i style="width:${(b.female / max) * 100}%"></i></div><span>${fmt(b.female, 1)}%</span></div>`).join("");
    return `<div class="pyramid" aria-label="Population by broad age band">${rows}</div><div class="legend"><span class="blue">Male share</span><span class="red">Female share</span></div>`;
  }

  return { lineChart, barChart, donut, pyramid, esc, fmt };
})();
