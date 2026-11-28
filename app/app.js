(() => {
  const app = document.getElementById("app");
  const routes = ["overview", "people", "economy", "regions", "wellbeing", "environment", "data"];
  const state = { region: "West Java", regionMetric: "pop", query: "", topic: "All", sortKey: "topic", sortDir: "asc" };

  function route() {
    const r = location.hash.replace("#", "");
    return routes.includes(r) ? r : "overview";
  }

  function setActive(r) {
    document.querySelectorAll("[data-route]").forEach((a) => a.classList.toggle("active", a.dataset.route === r));
    document.title = `${r[0].toUpperCase()}${r.slice(1)} · Nusantara in Numbers`;
  }

  function render() {
    const r = route();
    setActive(r);
    app.innerHTML = window.Views[r](state);
    bind(r);
    document.getElementById("mobileNav").classList.remove("open");
    document.getElementById("menuButton").setAttribute("aria-expanded", "false");
  }

  function bind(r) {
    if (r === "economy") {
      document.querySelectorAll("[data-econ]").forEach((btn) => btn.addEventListener("click", () => {
        document.querySelectorAll("[data-econ]").forEach((b) => b.classList.toggle("active", b === btn));
        const target = document.getElementById("econChart");
        target.innerHTML = btn.dataset.econ === "inflation"
          ? window.Charts.lineChart(window.NSTATS.inflation, { label: "Inflation trend", suffix: "%", decimals: 2, zero: true, tone: "teal" })
          : window.Charts.lineChart(window.NSTATS.gdpGrowth, { label: "GDP growth trend", suffix: "%", decimals: 2, zero: true });
      }));
    }
    if (r === "regions") {
      const select = document.getElementById("regionSelect");
      select.addEventListener("change", () => { state.region = select.value; render(); });
      document.querySelectorAll("[data-region]").forEach((btn) => btn.addEventListener("click", () => { state.region = btn.dataset.region; render(); }));
      document.querySelectorAll("[data-region-metric]").forEach((btn) => btn.addEventListener("click", () => { state.regionMetric = btn.dataset.regionMetric; render(); }));
    }
    if (r === "data") {
      const search = document.getElementById("dataSearch");
      search.addEventListener("input", () => { state.query = search.value; render(); const next = document.getElementById("dataSearch"); next.focus(); next.setSelectionRange(next.value.length, next.value.length); });
      document.getElementById("topicSelect").addEventListener("change", (e) => { state.topic = e.target.value; render(); });
      document.querySelectorAll("[data-sort]").forEach((btn) => btn.addEventListener("click", () => {
        const key = btn.dataset.sort;
        if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        else { state.sortKey = key; state.sortDir = "asc"; }
        render();
      }));
      document.getElementById("downloadCsv").addEventListener("click", downloadCsv);
    }
  }

  function visibleRows() {
    return window.NSTATS.indicators.filter((d) => (state.topic === "All" || d.topic === state.topic) && (`${d.topic} ${d.name} ${d.source} ${d.note}`.toLowerCase().includes(state.query.toLowerCase())));
  }

  function csvCell(v) { return `"${String(v).replaceAll('"', '""')}"`; }
  function downloadCsv() {
    const rows = [["topic", "indicator", "value", "unit", "year", "source", "note"], ...visibleRows().map((d) => [d.topic, d.name, d.value, d.unit, d.year, d.source, d.note])];
    const blob = new Blob([rows.map((r) => r.map(csvCell).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "indonesia-national-statistics.csv";
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(a.href);
    a.remove();
  }

  document.getElementById("menuButton").addEventListener("click", () => {
    const nav = document.getElementById("mobileNav");
    const open = nav.classList.toggle("open");
    document.getElementById("menuButton").setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", render);
  render();
})();
