# Toriforium Portfolio - works, skills and travel records

[日本語](README.md)

<p align="center">
  <img src="public/images/toriforium_circle.png" alt="Toriforium logo, a four-leaf clover" width="96">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Astro">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" alt="nginx">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
</p>

A personal portfolio that brings together the things I build, the technologies I use, my articles and my travel photos. Photos posted to Instagram are imported automatically and can be browsed by prefecture, trip, anime pilgrimage and theme.

**Open**: https://portorifo.riumu.net (Japanese)

<p align="center">
  <img src="docs/images/trip-pc.webp" alt="A trip page on desktop: day 4 with its date and prefectures on the left, a large waterfall photo and smaller photos on the right" width="820">
</p>

## Features

- **Works**: filter by kind and open a page for each one
- **Skills**: eight fields, each with a meter showing how much I use the technology
- **Articles**: the latest from Zenn and Qiita, refreshed every day
- **Trips**: photos run in order from the day of departure, with scenery shown large and signs or food shown small
- **Places**: pick a visited prefecture from the list of all 47. Prefecture pages shade the areas where photos were posted and count the most used tags
- **Pilgrimages and themes**: places visited for each anime with its official trailers, and photos grouped by themes such as sky, water and railways
- **Day and night**: colors follow sunrise and sunset in Tokyo, or your own choice

## Tech

| | |
|---|---|
| Front end | Astro 7, TypeScript, Tailwind CSS 4 (static site) |
| Content | microCMS (profile, skills, works, games), Instagram API (travel photos), public Zenn and Qiita APIs (articles) |
| Sorting photos | Python. Prefectures and trips are decided by fixed rules from captions, tags and a place-name dictionary |
| Production | Docker, nginx, GitHub Actions. Changes to `main` go live |

The build never calls an outside service. It reads data fetched beforehand, so the site still builds with the last good copy when one of them is down.

## Run locally

Node.js 22.22 or later. No keys needed.

```bash
npm install
npm run dev     # → http://localhost:4321
```

Developer documents are in Japanese: [development](docs/development.md), [deployment](docs/deployment/DEPLOYMENT.md), [troubleshooting](docs/troubleshooting/TROUBLESHOOTING.md).

## Data sources

- [National Land Numerical Information, administrative areas (N03)](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2026.html) by MLIT Japan, 2026 edition: prefecture and municipality shapes, modified
- [Wikidata](https://www.wikidata.org/) (CC0): place-name candidates
- [Sunrise Sunset](https://sunrise-sunset.org/api): sunrise and sunset times

## License

© 2025–2026 torifo. All rights reserved.

No part of this project may be used, modified, or redistributed without permission.

Third-party materials such as artwork images and official trailers belong to their respective owners.
