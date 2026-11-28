window.Views = (() => {
  const D = window.NSTATS;
  const { lineChart, barChart, donut, pyramid, esc, fmt } = window.Charts;
  const source = (s) => `<span class="source">${esc(s)}</span>`;
  const kpi = (k) => `<a class="kpi" href="#${k.route}" style="text-decoration:none"><div class="label">${esc(k.label)}</div><div class="value">${esc(k.value)}</div><div class="note">${esc(k.note)}</div>${source(k.source)}</a>`;
  const head = (title, text) => `<div class="section-head"><div><h2>${esc(title)}</h2><p>${esc(text)}</p></div></div>`;

  function overview() {
    const topRegions = D.regions.slice(0, 6).map((r) => ({ label: r.name, value: r.pop, color: r.cls === "java" ? "red" : "" }));
    return `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Indonesia · National statistics</p>
        <h1>283.5 million people, one clear picture.</h1>
        <p class="lead">A fast public dashboard for Indonesia’s people, economy, regions, wellbeing, and environment — every headline figure labelled with its source and year.</p>
        <div class="hero-actions"><a class="button" href="#data">Explore indicators</a><a class="button secondary" href="#regions">Compare regions</a></div>
      </div>
      <aside class="hero-panel">
        <h2>At a glance</h2>
        <p>The archipelago in five numbers. Tap any card below to open the full section.</p>
        <div class="mini-bars">${topRegions.map((r) => `<div class="mini-row"><span>${esc(r.label)}</span><div class="mini-track ${r.color === "red" ? "" : "teal"}"><i style="width:${(r.value / topRegions[0].value) * 100}%"></i></div><strong>${fmt(r.value, 1)}m</strong></div>`).join("")}</div>
        <div class="detail-list" style="margin-top:10px">
          <div class="detail-row"><span>Provinces</span><strong>38</strong></div>
          <div class="detail-row"><span>Java population share</span><strong>55.6%</strong></div>
          <div class="detail-row"><span>Child stunting</span><strong>19.8%</strong></div>
        </div>
        ${source("BPS provincial estimates · 2024")}
      </aside>
    </section>
    <section class="kpi-grid">${D.kpis.map(kpi).join("")}</section>
    ${head("What changed recently", "Growth held near 5%, inflation cooled to 1.57%, and poverty fell to a record low — while regional gaps remain the central story.")}
    <section class="grid two">
      <article class="card"><h3>Population keeps rising, more slowly</h3><p>Indonesia added about 2.3 million people in the latest year, with growth near 0.8%.</p>${lineChart(D.populationSeries, { label: "Population trend", suffix: "m", decimals: 1 })}${source("World Bank WDI · 2015–2024")}</article>
      <article class="card"><h3>Growth recovered after 2020</h3><p>Real GDP growth returned to about 5% after the pandemic contraction.</p>${lineChart(D.gdpGrowth, { label: "GDP growth trend", suffix: "%", decimals: 2, zero: true })}${source("BPS national accounts · 2019–2024")}</article>
    </section>
    <section class="grid three" style="margin-top:16px">
      <article class="card"><h3>People</h3><p>Age structure, urbanisation, density, and fertility.</p><a class="button ghost small" href="#people">Open People</a></article>
      <article class="card"><h3>Regions</h3><p>38 provinces, seven island groups, and a 29.7-point HDI gap.</p><a class="button ghost small" href="#regions">Open Regions</a></article>
      <article class="card"><h3>Data</h3><p>Search, sort, filter, and download the indicator table as CSV.</p><a class="button ghost small" href="#data">Open Data</a></article>
    </section>`;
  }

  function people() {
    return `${head("People", "Indonesia is young, urbanising, and unevenly spread: more than half the population lives on Java, while Papua’s provinces cover vast land with small populations.")}
    <section class="kpi-grid">
      ${kpi({ label: "Population", value: "283.5m", note: "Fourth-largest in the world", source: "World Bank WDI · 2024", route: "people" })}
      ${kpi({ label: "Urban share", value: "58.8%", note: "Share living in urban areas", source: "World Bank WDI · 2024", route: "regions" })}
      ${kpi({ label: "Density", value: "148.6", note: "People per square kilometre of land", source: "World Bank WDI · 2023", route: "regions" })}
      ${kpi({ label: "Fertility", value: "2.13", note: "Births per woman", source: "World Bank WDI · 2023", route: "wellbeing" })}
    </section>
    <section class="grid two">
      <article class="card"><h3>Population trend</h3><p>The total rises every year, but the growth rate has eased to about 0.8%.</p>${lineChart(D.populationSeries, { label: "Population 2015 to 2024", suffix: "m", decimals: 1 })}${source("World Bank WDI · 2015–2024")}</article>
      <article class="card"><h3>Age structure</h3><p>Children under 15 are 24.6% of the population; people aged 65+ are 7.3%. The working-age bulge is the demographic dividend window.</p>${pyramid(D.ageBands)}${source("World Bank WDI age shares · 2024")}</article>
    </section>
    <section class="grid two" style="margin-top:16px">
      <article class="card"><h3>Where people live</h3><p>Java holds about 55.6% of the population on a small share of land. Sumatra is next, then Sulawesi and Kalimantan.</p>${barChart([
        { label: "Java", value: 55.6, color: "red" }, { label: "Sumatra", value: 21.9 }, { label: "Sulawesi", value: 7.0, color: "blue" },
        { label: "Kalimantan", value: 6.3, color: "gold" }, { label: "Nusa Tenggara", value: 5.6, color: "gold" }, { label: "Papua + Maluku", value: 3.6, color: "blue" }
      ], { label: "Population share by island group", suffix: "%", decimals: 1 })}${source("BPS projection · 2025")}</article>
      <article class="card"><h3>Reading the density gap</h3><p>National density hides the real contrast: Jakarta is a dense capital province, while Papua’s provinces have small populations spread over very large areas. Service delivery, transport cost, and school access follow that geography.</p><div class="callout"><strong>Why it matters</strong>Per-person spending can look equal nationally while access differs sharply by island and terrain.</div>${source("BPS provincial geography · 2024")}</article>
    </section>`;
  }

  function economy() {
    return `${head("Economy", "A $1.4 trillion economy growing near 5%, with low inflation in 2024 and a labour market that looks different under national and international definitions.")}
    <section class="kpi-grid">
      ${kpi({ label: "GDP", value: "$1.40tn", note: "$4,925 per person", source: "World Bank WDI · 2024", route: "economy" })}
      ${kpi({ label: "Real growth", value: "5.03%", note: "Annual GDP growth", source: "BPS · 2024", route: "economy" })}
      ${kpi({ label: "Inflation", value: "1.57%", note: "December year-on-year CPI", source: "BPS · Dec 2024", route: "economy" })}
      ${kpi({ label: "Gini ratio", value: "0.379", note: "Income inequality index", source: "BPS · 2024", route: "wellbeing" })}
    </section>
    <section class="grid two">
      <article class="card"><h3>Growth and prices</h3><p>Use the toggle to switch the chart. Growth is real GDP; inflation is December CPI.</p>
        <div class="controls"><div class="seg" role="group" aria-label="Economy chart metric"><button type="button" data-econ="growth" class="active">GDP growth</button><button type="button" data-econ="inflation">Inflation</button></div></div>
        <div id="econChart">${lineChart(D.gdpGrowth, { label: "GDP growth", suffix: "%", decimals: 2, zero: true })}</div>${source("BPS · 2019–2024")}</article>
      <article class="card"><h3>What the economy produces</h3><p>Services are the largest share of value added, industry is close behind, and agriculture remains material for jobs.</p>${donut(D.sectors, { label: "GDP value added by sector" })}${source("OECD Economic Surveys: Indonesia · 2024")}</article>
    </section>
    <section class="grid two" style="margin-top:16px">
      <article class="card"><h3>Labour market, definitions kept apart</h3><p>BPS open unemployment and the ILO-modelled rate answer different questions. This site shows both, labelled.</p>
      ${D.labour.map((x) => `<div class="detail-row"><span>${esc(x.label)}<br><small>${esc(x.note)}</small></span><strong>${esc(x.value)}<br>${source(x.source)}</strong></div>`).join("")}</article>
      <article class="card"><h3>Income picture</h3><p>GDP per person was $4,925 in current US dollars. The Gini ratio eased to 0.379, while national poverty fell to 8.57%.</p>${barChart([
        { label: "GDP per capita", value: 4925, color: "blue" }, { label: "GNI per capita", value: 4910 }, { label: "GDP PPP per capita", value: 16472, color: "gold" }
      ], { label: "Income per person", suffix: "", decimals: 0, labelWidth: 150 })}${source("World Bank WDI · 2024")}</article>
    </section>`;
  }

  function regions(state) {
    const selected = D.regions.find((r) => r.name === state.region) || D.regions[0];
    const sorted = [...D.regions].sort((a, b) => state.regionMetric === "hdi" ? b.hdi - a.hdi : b.pop - a.pop);
    const bars = sorted.slice(0, 8).map((r) => ({ label: r.name, value: state.regionMetric === "hdi" ? r.hdi : r.pop, color: r.cls === "java" ? "red" : r.cls === "pap" ? "gold" : "" }));
    return `${head("Regions", "Indonesia has 38 provinces. This explorer profiles 22 major provinces across seven island groups; select a tile or use the menu and the detail card updates.")}
    <div class="controls"><label for="regionSelect">Province</label><select id="regionSelect">${D.regions.map((r) => `<option ${r.name === selected.name ? "selected" : ""}>${esc(r.name)}</option>`).join("")}</select>
    <div class="seg" role="group" aria-label="Region ranking metric"><button type="button" data-region-metric="pop" class="${state.regionMetric === "pop" ? "active" : ""}">Population</button><button type="button" data-region-metric="hdi" class="${state.regionMetric === "hdi" ? "active" : ""}">HDI</button></div></div>
    <section class="region-layout">
      <article class="card"><h3>Province tiles by island group</h3><p>Tile size is uniform so small provinces stay readable; colour shows the island group. The selected province is outlined.</p>
      <div class="tilemap">${D.regions.map((r) => `<button type="button" class="tile ${r.cls} ${r.name === selected.name ? "selected" : ""}" data-region="${esc(r.name)}"><strong>${esc(r.name)}</strong><span>${fmt(r.pop, 2)}m · HDI ${fmt(r.hdi, 2)}</span></button>`).join("")}</div>
      <div class="legend"><span class="red">Java</span><span class="blue">Sumatra / Sulawesi</span><span class="gold">Nusa Tenggara / Papua</span></div>${source("BPS provincial estimates and HDI · 2024")}</article>
      <article class="card"><h3>${esc(selected.name)}</h3><p>${esc(selected.note)}. Capital: ${esc(selected.capital)}.</p>
        <div class="detail-list">
          <div class="detail-row"><span>Island group</span><strong>${esc(selected.group)}</strong></div>
          <div class="detail-row"><span>Population</span><strong>${fmt(selected.pop, 2)} million</strong></div>
          <div class="detail-row"><span>Share of Indonesia</span><strong>${fmt(selected.share, 1)}%</strong></div>
          <div class="detail-row"><span>Human Development Index</span><strong>${fmt(selected.hdi, 2)} / 100</strong></div>
        </div>
        <p style="margin-top:14px">HDI position against the national 75.02:</p><div class="progress ${selected.hdi < 75.02 ? "red" : ""}"><i style="width:${selected.hdi}%"></i></div>
        <p>${selected.hdi >= 75.02 ? "Above" : "Below"} the national HDI by ${fmt(Math.abs(selected.hdi - 75.02), 2)} points.</p>${source("BPS · 2024")}</article>
    </section>
    <section class="card" style="margin-top:16px"><h3>Top eight by ${state.regionMetric === "hdi" ? "HDI" : "population"}</h3><p>Jakarta leads HDI at 84.15; Highland Papua is lowest at 54.43. West Java alone holds 50.35 million people.</p>${barChart(bars, { label: "Regional ranking", suffix: state.regionMetric === "hdi" ? "" : "m", decimals: state.regionMetric === "hdi" ? 2 : 1, labelWidth: 150 })}${source("BPS · 2024")}</section>`;
  }

  function wellbeing() {
    return `${head("Wellbeing", "Poverty is at a record low and HDI is rising, but child nutrition and regional gaps still separate outcomes across the archipelago.")}
    <section class="grid two">
      ${D.wellbeing.map((x, i) => `<article class="card"><h3>${esc(x.label)}</h3><div class="big">${esc(x.value)}</div><p>${esc(x.detail)}</p><div class="progress ${i === 1 ? "red" : i === 3 ? "blue" : ""}"><i style="width:${x.pct}%"></i></div>${source(x.source)}</article>`).join("")}
    </section>
    <section class="grid two" style="margin-top:16px">
      <article class="card"><h3>Poverty fell to 8.57%</h3><p>24.06 million people were below the national poverty line in September 2024. Extreme poverty was 0.83% on the national measure.</p>${barChart([
        { label: "Mar 2023", value: 9.36, color: "red" }, { label: "Mar 2024", value: 9.03, color: "gold" }, { label: "Sep 2024", value: 8.57 }
      ], { label: "Poverty rate trend", suffix: "%", decimals: 2, labelWidth: 110 })}${source("BPS poverty releases · 2023–2024")}</article>
      <article class="card"><h3>Human development gap</h3><p>National HDI reached 75.02. Jakarta scored 84.15 and Yogyakarta 81.09, while Highland Papua scored 54.43 — a gap of almost 30 points.</p>${barChart([
        { label: "Jakarta", value: 84.15, color: "blue" }, { label: "Yogyakarta", value: 81.09 }, { label: "Indonesia", value: 75.02, color: "gold" }, { label: "Highland Papua", value: 54.43, color: "red" }
      ], { label: "HDI comparison", decimals: 2, labelWidth: 140 })}${source("BPS HDI · 2024")}</article>
    </section>`;
  }

  function environment() {
    return `${head("Environment", "Half the land is forest, emissions per person remain below rich-country levels, and the energy transition is still at an early share.")}
    <section class="grid two">
      ${D.environment.map((x, i) => `<article class="card"><h3>${esc(x.label)}</h3><div class="big">${esc(x.value)}</div><p>${esc(x.detail)}</p><div class="progress ${i === 1 ? "red" : i === 2 ? "gold" : ""}"><i style="width:${x.pct}%"></i></div>${source(x.source)}</article>`).join("")}
    </section>
    <section class="grid two" style="margin-top:16px">
      <article class="card"><h3>Land cover</h3><p>Forest covers 50.7% of land area; agricultural land is 28.9%; protected land is about 12%.</p>${barChart([
        { label: "Forest", value: 50.7 }, { label: "Agricultural land", value: 28.9, color: "gold" }, { label: "Protected land", value: 12.0, color: "blue" }
      ], { label: "Land cover shares", suffix: "%", decimals: 1, labelWidth: 150 })}${source("World Bank WDI · 2024–2025")}</article>
      <article class="card"><h3>Emissions context</h3><p>Indonesia emits about 812 million tonnes of fossil CO₂ in total, or 2.87 tonnes per person. Land-based emissions historically mattered more; energy emissions now drive growth.</p><div class="callout"><strong>Read carefully</strong>Per-person emissions are modest, but the national total is large because the population is large.</div>${source("Global Carbon Project · 2024")}</article>
    </section>`;
  }

  function data(state) {
    const topics = ["All", ...new Set(D.indicators.map((d) => d.topic))];
    let rows = D.indicators.filter((d) => (state.topic === "All" || d.topic === state.topic) && (`${d.topic} ${d.name} ${d.source} ${d.note}`.toLowerCase().includes(state.query.toLowerCase())));
    rows = [...rows].sort((a, b) => {
      const k = state.sortKey; const av = a[k], bv = b[k];
      const cmp = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv));
      return state.sortDir === "asc" ? cmp : -cmp;
    });
    const th = (label, key, cls = "") => `<th class="${cls}"><button type="button" data-sort="${key}">${label}${state.sortKey === key ? (state.sortDir === "asc" ? " ↑" : " ↓") : ""}</button></th>`;
    return `${head("Data explorer", "Search the indicator table, filter by topic, sort any column, then download exactly what is visible as CSV.")}
    <section class="card">
      <div class="controls">
        <label for="dataSearch">Search</label><input id="dataSearch" type="search" value="${esc(state.query)}" placeholder="Try poverty, forest, BPS…">
        <label for="topicSelect">Topic</label><select id="topicSelect">${topics.map((t) => `<option ${t === state.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
        <button class="button small" type="button" id="downloadCsv">Download CSV</button>
        <span class="tag blue">${rows.length} indicators shown</span>
      </div>
      <div class="table-wrap"><table><thead><tr>${th("Topic", "topic")}${th("Indicator", "name")}${th("Value", "value", "num")}${th("Unit", "unit")}${th("Year", "year", "num")}${th("Source", "source")}<th>Note</th></tr></thead>
      <tbody>${rows.length ? rows.map((d) => `<tr><td><span class="tag">${esc(d.topic)}</span></td><td><strong>${esc(d.name)}</strong></td><td class="num">${fmt(d.value, d.value < 10 && d.value % 1 ? 2 : d.value % 1 ? 1 : 0)}</td><td>${esc(d.unit)}</td><td class="num">${d.year}</td><td>${esc(d.source)}</td><td>${esc(d.note)}</td></tr>`).join("") : `<tr><td colspan="7" class="empty">No indicators match that search. Clear the search or choose All topics.</td></tr>`}</tbody></table></div>
      <p style="margin-top:12px">Definitions: BPS poverty uses the Indonesian national poverty line. World Bank WDI values are international series and may use modelled estimates. The year column is the reference year, not the download date.</p>
    </section>`;
  }

  return { overview, people, economy, regions, wellbeing, environment, data };
})();
