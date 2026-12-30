# Toriforium Portfolio - 作品・技術・旅の記録をまとめた個人サイト

[English](README.en.md)

<p align="center">
  <img src="public/images/toriforium_circle.png" alt="Toriforium のマーク。四つ葉のクローバー" width="96">
</p>

<!-- tech-stack:start (auto-generated) -->
<p align="center">
  <img src="https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Astro">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" alt="nginx">
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
</p>
<!-- tech-stack:end -->

作った作品、使っている技術、書いた記事、旅の写真、遊んでいるゲームを 1 つにまとめたポートフォリオサイト。旅の写真は Instagram に投稿すると自動で取り込まれ、都道府県・旅・聖地巡礼・テーマから探せる。

**開く**: https://portorifo.riumu.net

## 画面

### トップ

<p align="center">
  <img src="docs/images/top.webp" alt="トップの最初の画面。左半分が夜、右半分が昼の色" width="820">
</p>

東京の日の出と日没に合わせて、画面の色が夜（左）と昼（右）で切り替わる。手でも選べる。

### About Me

<p align="center">
  <img src="docs/images/about.webp" alt="自己紹介、連絡先、経歴" width="820">
</p>

自己紹介と連絡先、経歴。経歴は Academic・Technology・Opus などの札で絞り込める。

### Skills

<p align="center">
  <img src="docs/images/skills.webp" alt="8 つの分野ごとに、技術のロゴと目盛りが並ぶ" width="820">
</p>

技術を 8 つの分野に分け、使っている度合いを目盛りで見せる。分野ごとに 3 つを先に出し、残りは押すと開く。

### Opus と Articles

<p align="center">
  <img src="docs/images/opus-articles.webp" alt="左に種類ごとの作品、右に Zenn と Qiita の新しい記事" width="820">
</p>

作品は種類で絞り込み、1 件ずつのページで画面と説明を読める。隣の記事は Zenn と Qiita の新しいもので、毎日自動で入れ替わる。

### Journey

<p align="center">
  <img src="docs/images/journey.webp" alt="これまでの旅の表紙が横に並び、下に旅の記録・聖地巡礼・テーマの入口" width="820">
</p>

終わった旅には、それぞれ表紙の絵がある。下に続く 47 都道府県の一覧からは、行った県を選べる。

| 旅の記録 | 旅のページ | 県のページ |
|:---:|:---:|:---:|
| <img src="docs/images/trips.webp" alt="スマホの旅の記録。旅の表紙が縦に並ぶ" width="250"> | <img src="docs/images/trip.webp" alt="スマホの旅のページ。表紙の下に、1日目の写真が並ぶ" width="250"> | <img src="docs/images/pref.webp" alt="スマホの香川県のページ。よく付けたタグと、この県を含む旅" width="250"> |

- **旅のページ**: 出発した日から順に写真が並ぶ。景色は大きく、看板や食べ物は小さい
- **県のページ**: 投稿した場所を地図の濃さで、よく付けたタグを件数で見せる
- **聖地巡礼とテーマ**: アニメの作品ごとに行った場所と公式 PV を、空・水辺・鉄道などのテーマごとに写真をまとめて見られる

### Games

<p align="center">
  <img src="docs/images/games.webp" alt="遊んでいるゲーム 4 本と、プレイヤー名・UID、関連 SNS" width="820">
</p>

遊んでいるゲームとプレイヤー名。UID は押すとコピーできる。

## 技術

| | |
|---|---|
| 画面 | Astro 7・TypeScript・Tailwind CSS 4（静的サイト） |
| 中身 | microCMS（自己紹介・技術・作品・ゲーム）、Instagram API（旅の写真）、Zenn と Qiita の公開 API（記事） |
| 旅の写真の整理 | Python。投稿の本文・タグ・地名の辞書から、都道府県と旅を決まった規則で判定する |
| 本番 | Docker・nginx・GitHub Actions。`main` に入ると本番が入れ替わる |

サイトを組み立てるときに外のサービスを呼ばない。先に取っておいたデータを使うため、どれかが止まっていても、最後に取れた内容で出る。

## 手元で動かす

Node.js 22.22 以上が要る。キーは要らない。

```bash
npm install
npm run dev     # → http://localhost:4321
```

## 構成

```
portfolio-astro/
├── src/          # 画面
├── data/         # 取り込んだ中身（作品・記事・旅・地名）
├── public/       # 画像
├── scripts/      # 取り込みと、旅の写真の整理
└── docs/         # 文書と、README の画像
```

- [作業する人向けの説明](docs/development.md)（構成の詳細・旅の写真の更新のしかた）
- [本番への出し方](docs/deployment/DEPLOYMENT.md)
- [困ったとき](docs/troubleshooting/TROUBLESHOOTING.md)
- [決めたことの記録](docs/journey/DECISIONS.md)
- [文書の一覧](docs/README.md)

## データの出典

- [国土数値情報 行政区域データ (N03)](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2026.html)（国土交通省、2026年版）: 県と市区町村の形。加工して使用
- [Wikidata](https://www.wikidata.org/)（CC0）: 地名の候補
- [Sunrise Sunset](https://sunrise-sunset.org/api): 日の出と日没の時刻

## ライセンス

© 2025–2026 torifo. All rights reserved.

無断での利用・改変・再配布はできません。

作品の画像や公式 PV など、ほかの人の素材の権利は、それぞれの権利者にあります。
