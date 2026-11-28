# Nusantara in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/wizzy-bounty/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/wizzy-bounty/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia: people, economy, regions, wellbeing, environment, and a downloadable indicator table. Every headline figure carries its source and reference year; BPS national series and World Bank WDI series are labelled separately where definitions differ.

Run the entry program with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program copies `app/` and `screenshots/` to the output directory and writes `dossier.json` from the vendored make.fun frontend dossier library. The site itself is static HTML, CSS, and JavaScript with no build step and no network loads.
