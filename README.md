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

作った作品、使っている技術、書いた記事、旅の写真を 1 つにまとめたポートフォリオサイト。旅の写真は Instagram に投稿すると自動で取り込まれ、都道府県・旅・聖地巡礼・テーマから探せる。

**開く**: https://portorifo.riumu.net

<p align="center">
  <img src="docs/images/trip-pc.webp" alt="PC で旅のページを見ている画面。左に「4日目」と日付と県、右に大きい滝の写真と、小さい写真が並ぶ" width="820">
</p>

| トップ | 旅のページ | 県のページ |
|:---:|:---:|:---:|
| <img src="docs/images/top.webp" alt="スマホのトップ。名前と紹介文、作品へのボタン" width="250"> | <img src="docs/images/trip.webp" alt="スマホの旅のページ。2日目の写真が旅の順に並び、うずしおの写真だけ大きい" width="250"> | <img src="docs/images/pref.webp" alt="スマホの香川県のページ。よく付けたタグと、この県を含む旅" width="250"> |

## できること

- **作品を見る**: 種類で絞り込み、1 件ずつのページで画面と説明を読める
- **技術を見る**: 8 つの分野ごとに、使っている度合いを目盛りで見せる
- **記事を読む**: Zenn と Qiita の新しい記事。毎日自動で入れ替わる
- **旅をたどる**: 旅のページは、出発した日から順に写真が並ぶ。景色は大きく、看板や食べ物は小さい
- **場所から探す**: 47 都道府県の一覧から、行った県を選べる。県のページでは、投稿した場所を地図の濃さで、よく付けたタグを件数で見せる
- **聖地巡礼とテーマ**: アニメの作品ごとに行った場所と公式 PV を、空・水辺・鉄道などのテーマごとに写真をまとめて見られる
- **昼と夜**: 東京の日の出と日没に合わせて、画面の色が切り替わる。手でも選べる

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
