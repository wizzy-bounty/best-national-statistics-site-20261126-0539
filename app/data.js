window.NSTATS = {
  meta: {
    title: "Nusantara in Numbers",
    country: "Indonesia",
    updated: "Reference years shown on every figure",
    note: "BPS national series and World Bank WDI series are labelled separately where definitions differ."
  },
  kpis: [
    { label: "Population", value: "283.5m", note: "Fourth-largest population in the world", source: "World Bank WDI · 2024", route: "people" },
    { label: "GDP", value: "$1.40tn", note: "Current US dollars; $4,925 per person", source: "World Bank WDI · 2024", route: "economy" },
    { label: "Poverty rate", value: "8.57%", note: "24.06 million people below the national line", source: "BPS · Sep 2024", route: "wellbeing" },
    { label: "Human development", value: "75.02", note: "BPS HDI scale, 0–100", source: "BPS · 2024", route: "wellbeing" }
  ],
  populationSeries: [
    { year: 2015, value: 258.2 }, { year: 2018, value: 267.7 }, { year: 2020, value: 274.9 },
    { year: 2021, value: 276.8 }, { year: 2022, value: 278.8 }, { year: 2023, value: 281.2 }, { year: 2024, value: 283.5 }
  ],
  ageBands: [
    { label: "0–14", male: 12.7, female: 11.9 }, { label: "15–24", male: 8.2, female: 7.8 },
    { label: "25–54", male: 21.4, female: 21.8 }, { label: "55–64", male: 4.4, female: 4.8 },
    { label: "65+", male: 3.2, female: 4.1 }
  ],
  gdpGrowth: [
    { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 }, { year: 2021, value: 3.69 },
    { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 }
  ],
  inflation: [
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 }
  ],
  sectors: [
    { label: "Services", value: 44.8, color: "teal" }, { label: "Industry incl. construction", value: 42.1, color: "blue" },
    { label: "Agriculture, forestry, fishing", value: 13.1, color: "gold" }
  ],
  labour: [
    { label: "Open unemployment", value: "4.91%", note: "BPS labour-force survey, Aug 2024", source: "BPS · 2024" },
    { label: "ILO-modelled unemployment", value: "3.3%", note: "International modelled series; definition differs from BPS open unemployment", source: "WB-WDI · 2024" },
    { label: "Labour force participation", value: "67.0%", note: "Share of working-age population in the labour force", source: "WB-WDI · 2024" },
    { label: "Youth unemployment", value: "13.1%", note: "Ages 15–24, modelled international series", source: "WB-WDI · 2024" }
  ],
  wellbeing: [
    { label: "Life expectancy", value: "71.3 years", detail: "Women 73.4 years; men 69.2 years", source: "WB-WDI · 2024", pct: 71 },
    { label: "Child stunting", value: "19.8%", detail: "Down from 24.4% in 2021; still above the 14% national target", source: "SSGI · 2024", pct: 20 },
    { label: "Infant mortality", value: "15.2", detail: "Deaths per 1,000 live births", source: "WB-WDI · 2024", pct: 15 },
    { label: "Adult literacy", value: "96%", detail: "Adults able to read and write", source: "UNESCO via WDI · 2020", pct: 96 }
  ],
  environment: [
    { label: "Forest area", value: "50.7%", detail: "Share of land area under forest", source: "WB-WDI · 2024", pct: 51 },
    { label: "CO₂ per person", value: "2.87 t", detail: "Fossil CO₂ emissions per capita", source: "Global Carbon Project · 2024", pct: 29 },
    { label: "Renewable energy share", value: "20.2%", detail: "Share of total final energy consumption", source: "WB-WDI · latest", pct: 20 },
    { label: "Protected land", value: "12%", detail: "Terrestrial protected areas as a share of land", source: "WB-WDI · 2025", pct: 12 }
  ],
  regions: [
    { name: "West Java", group: "Java", cls: "java", pop: 50.35, share: 17.6, hdi: 74.24, capital: "Bandung", note: "Largest provincial population" },
    { name: "East Java", group: "Java", cls: "java", pop: 41.81, share: 14.6, hdi: 74.65, capital: "Surabaya", note: "Second-largest population" },
    { name: "Central Java", group: "Java", cls: "java", pop: 37.89, share: 13.3, hdi: 73.39, capital: "Semarang", note: "Dense agricultural and industrial base" },
    { name: "North Sumatra", group: "Sumatra", cls: "sum", pop: 15.59, share: 5.5, hdi: 75.13, capital: "Medan", note: "Largest province outside Java" },
    { name: "Banten", group: "Java", cls: "java", pop: 11.83, share: 4.1, hdi: 75.77, capital: "Serang", note: "Jakarta commuter and port belt" },
    { name: "Jakarta", group: "Java", cls: "java", pop: 11.14, share: 3.9, hdi: 84.15, capital: "Jakarta", note: "Highest provincial HDI" },
    { name: "South Sulawesi", group: "Sulawesi", cls: "sul", pop: 9.46, share: 3.3, hdi: 74.60, capital: "Makassar", note: "Eastern Indonesia trade hub" },
    { name: "Lampung", group: "Sumatra", cls: "sum", pop: 9.42, share: 3.3, hdi: 72.48, capital: "Bandar Lampung", note: "Southern gateway to Sumatra" },
    { name: "South Sumatra", group: "Sumatra", cls: "sum", pop: 8.84, share: 3.1, hdi: 73.18, capital: "Palembang", note: "Energy and river-trade province" },
    { name: "Riau", group: "Sumatra", cls: "sum", pop: 6.64, share: 2.3, hdi: 74.95, capital: "Pekanbaru", note: "Oil, palm, and Malacca Strait trade" },
    { name: "West Sumatra", group: "Sumatra", cls: "sum", pop: 5.84, share: 2.0, hdi: 75.64, capital: "Padang", note: "High HDI relative to income" },
    { name: "West Nusa Tenggara", group: "Nusa Tenggara", cls: "nus", pop: 5.56, share: 1.9, hdi: 72.37, capital: "Mataram", note: "Lombok and Sumbawa" },
    { name: "East Nusa Tenggara", group: "Nusa Tenggara", cls: "nus", pop: 5.45, share: 1.9, hdi: 68.40, capital: "Kupang", note: "Dry islands; lower HDI" },
    { name: "Aceh", group: "Sumatra", cls: "sum", pop: 5.55, share: 1.9, hdi: 74.70, capital: "Banda Aceh", note: "Special autonomy province" },
    { name: "West Kalimantan", group: "Kalimantan", cls: "kal", pop: 5.47, share: 1.9, hdi: 70.47, capital: "Pontianak", note: "Equator province" },
    { name: "Bali", group: "Nusa Tenggara", cls: "nus", pop: 4.43, share: 1.5, hdi: 78.01, capital: "Denpasar", note: "Tourism-heavy economy" },
    { name: "Papua", group: "Papua", cls: "pap", pop: 1.05, share: 0.4, hdi: 63.01, capital: "Jayapura", note: "Capital province after the 2022 Papua splits" },
    { name: "East Kalimantan", group: "Kalimantan", cls: "kal", pop: 3.77, share: 1.3, hdi: 78.20, capital: "Samarinda", note: "Nusantara capital region" },
    { name: "Yogyakarta", group: "Java", cls: "java", pop: 3.76, share: 1.3, hdi: 81.09, capital: "Yogyakarta", note: "Second-highest provincial HDI" },
    { name: "Riau Islands", group: "Sumatra", cls: "sum", pop: 2.06, share: 0.7, hdi: 79.08, capital: "Tanjung Pinang", note: "Batam manufacturing and ports" },
    { name: "Highland Papua", group: "Papua", cls: "pap", pop: 1.41, share: 0.5, hdi: 54.43, capital: "Jayawijaya", note: "Lowest provincial HDI" },
    { name: "West Papua", group: "Papua", cls: "pap", pop: 0.59, share: 0.2, hdi: 67.47, capital: "Manokwari", note: "Small population, large land area" }
  ],
  indicators: [
    { topic: "People", name: "Population", value: 283.5, unit: "million", year: 2024, source: "World Bank WDI", note: "Mid-year estimate" },
    { topic: "People", name: "Population growth", value: 0.8, unit: "% per year", year: 2024, source: "World Bank WDI", note: "Annual growth rate" },
    { topic: "People", name: "Urban population", value: 58.8, unit: "% of population", year: 2024, source: "World Bank WDI", note: "UN urban definition" },
    { topic: "People", name: "Population density", value: 148.6, unit: "people per km²", year: 2023, source: "World Bank WDI", note: "Land-area basis" },
    { topic: "People", name: "Fertility rate", value: 2.13, unit: "births per woman", year: 2023, source: "World Bank WDI", note: "Total fertility rate" },
    { topic: "Economy", name: "GDP", value: 1396.3, unit: "US$ billion", year: 2024, source: "World Bank WDI", note: "Current prices" },
    { topic: "Economy", name: "GDP per capita", value: 4925, unit: "US$", year: 2024, source: "World Bank WDI", note: "Current prices" },
    { topic: "Economy", name: "Real GDP growth", value: 5.03, unit: "%", year: 2024, source: "BPS", note: "Annual national accounts" },
    { topic: "Economy", name: "Inflation", value: 1.57, unit: "% year on year", year: 2024, source: "BPS", note: "December 2024" },
    { topic: "Economy", name: "Open unemployment", value: 4.91, unit: "% of labour force", year: 2024, source: "BPS", note: "August labour-force survey" },
    { topic: "Economy", name: "Gini ratio", value: 0.379, unit: "index", year: 2024, source: "BPS", note: "Lower is more equal" },
    { topic: "Wellbeing", name: "Poverty rate", value: 8.57, unit: "% of population", year: 2024, source: "BPS", note: "September 2024; 24.06 million people" },
    { topic: "Wellbeing", name: "Extreme poverty", value: 0.83, unit: "% of population", year: 2024, source: "BPS / Ministry of Finance", note: "National extreme-poverty measure" },
    { topic: "Wellbeing", name: "Human Development Index", value: 75.02, unit: "index 0–100", year: 2024, source: "BPS", note: "Health, education, living standard" },
    { topic: "Wellbeing", name: "Life expectancy", value: 71.3, unit: "years", year: 2024, source: "World Bank WDI", note: "At birth" },
    { topic: "Wellbeing", name: "Child stunting", value: 19.8, unit: "% under five", year: 2024, source: "SSGI", note: "Indonesian Nutritional Status Survey" },
    { topic: "Wellbeing", name: "Infant mortality", value: 15.2, unit: "per 1,000 live births", year: 2024, source: "World Bank WDI", note: "Under-one mortality" },
    { topic: "Environment", name: "Forest area", value: 50.7, unit: "% of land", year: 2024, source: "World Bank WDI", note: "Includes planted forest" },
    { topic: "Environment", name: "CO₂ per person", value: 2.87, unit: "tonnes", year: 2024, source: "Global Carbon Project", note: "Fossil CO₂" },
    { topic: "Environment", name: "Renewable energy share", value: 20.2, unit: "% of final energy", year: 2021, source: "World Bank WDI", note: "Latest comparable WDI point" },
    { topic: "Regions", name: "Provinces", value: 38, unit: "provinces", year: 2024, source: "BPS", note: "Four Papua provinces added in 2022" },
    { topic: "Regions", name: "Java population share", value: 55.6, unit: "% of population", year: 2025, source: "BPS projection", note: "Six Java provinces combined" },
    { topic: "Regions", name: "Highest provincial HDI", value: 84.15, unit: "Jakarta, index", year: 2024, source: "BPS", note: "Provincial HDI range" },
    { topic: "Regions", name: "Lowest provincial HDI", value: 54.43, unit: "Highland Papua, index", year: 2024, source: "BPS", note: "Provincial HDI range" }
  ]
};
