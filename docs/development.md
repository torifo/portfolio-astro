# 作業する人向けの説明

サイトの紹介は [README](../README.md)、本番への出し方は [DEPLOYMENT.md](deployment/DEPLOYMENT.md)、
決めたことと決めた人は [DECISIONS.md](journey/DECISIONS.md)。

## 手元で動かす

Node.js 22.22 以上が要る（Astro 7.4 の要件。本番のビルドも Node 22）。

```bash
npm install
npm run dev       # → http://localhost:4321
npm run build     # dist/ に静的ファイルを作る
npm run preview
```

microCMS のキーが無くても動く。ビルドはコミット済みの `data/microcms/*.json` を読むだけで、外部のサービスを呼ばない。
microCMS から取り直すときだけ `.env.example` を `.env` に写してキーを入れ、`node scripts/ingest/fetch_microcms.mjs` を回す。

## 構成

```
portfolio-astro/
├── src/
│   ├── pages/
│   │   ├── index.astro               # トップ
│   │   ├── opus/[slug].astro         # 作品のページ
│   │   ├── journey/[slug].astro      # 県のページ（訪問済みの県すべて）
│   │   ├── journey/trips/            # 旅の一覧と旅のページ
│   │   ├── journey/pilgrimage/       # 聖地巡礼の一覧と作品のページ
│   │   ├── journey/themes/           # テーマの一覧とテーマのページ
│   │   └── contact / privacy-policy / terms / 404
│   ├── components/
│   │   ├── Header.astro              # トップのヘッダー（メニュー）
│   │   ├── DetailHeader.astro        # トップ以外のヘッダー（戻る・題・時計）
│   │   ├── ThemeToggle.astro         # 時計・日の出と日没・昼夜の切り替え
│   │   ├── Fold.astro・FoldPanel.astro   # 先頭だけ見せて残りを開く（Skills と Opus）
│   │   ├── SkillMeter.astro          # 技術のレベルの目盛り
│   │   ├── WorkRow・WorkName・WorkLinks  # 作品の一覧の行・題・リンク
│   │   ├── GameSNS.astro             # 関連 SNS のカード（Games と Opus）
│   │   ├── Footer.astro
│   │   ├── sections/                 # トップの節（Hero・About・Skills・Opus・Articles・Journey・Games）。OpusMore は Opus の下の案内と数
│   │   └── journey/
│   │       ├── TripTimeline.astro        # 旅のページの写真。日ごと・投稿順に並べ、選んだ写真を大きく見せる
│   │       ├── PostGrid.astro            # 投稿の一覧（県・聖地巡礼・テーマ）
│   │       ├── PrefectureHeatmap.astro   # 県のページの「投稿した場所」の地図
│   │       ├── TripCard.astro            # 旅のカード
│   │       ├── CoverHero.astro           # 旅と作品のページの背景画像
│   │       ├── WorkBand.astro            # 聖地巡礼の一覧の作品の帯
│   │       ├── OfficialEmbeds.astro・ReelStrip.astro  # 公式 PV と公式サイトのサムネ
│   │       └── PrefectureChips.astro     # 県の名前の札
│   ├── lib/
│   │   ├── microcms.ts               # data/microcms/*.json を読む
│   │   ├── journey.ts                # data/journey/*.json を読む
│   │   ├── reel.ts                   # 流れる帯の動き
│   │   ├── prefecture-maps.json      # 県の形とエリア（build_municipality_maps.py が作る）
│   │   └── region-silhouettes.json   # 地方の形（build_region_silhouettes.py が作る）
│   ├── layouts/Layout.astro
│   └── styles/
│       ├── global.css                # 昼の画面の色の上書きもここ
│       └── home.css                  # トップの並び（1024px 以上で節を 2 つずつ横に組む）
├── public/journey/
│   ├── thumbs/                       # 投稿のサムネ（480px の webp）
│   ├── large/                        # 旅のページの大きい写真（1080px の webp）
│   ├── trips/                        # 旅の背景画像
│   └── works/                        # 聖地巡礼の作品の背景画像
├── data/
│   ├── microcms/                     # microCMS の取得結果（デプロイのときに CI が書き換える）
│   ├── articles.json                 # Zenn と Qiita の記事（CI が毎日取り直す）
│   ├── journey/                      # 投稿・県の判定・旅・聖地巡礼・テーマ
│   └── ontology/                     # 地名の候補と県境
├── scripts/
│   ├── ingest/                       # Instagram・microCMS・記事の取り込み
│   ├── journey/                      # 県の判定、旅・聖地巡礼・テーマの抽出、背景画像、地図、同期の PR
│   └── ontology/                     # 地名と県境のデータ作り
└── .github/workflows/                # 本番デプロイ・Instagram の同期・記事の同期
```

## 中身がどこから来るか

| 節 | 中身 | 出どころ |
|---|---|---|
| Hero・About | 名前・自己紹介・経歴 | microCMS `/profile` |
| Skills | 分野ごとの技術。先頭の 3 つは `SkillsSection.astro` の `pin`、残りはレベルの高い順 | microCMS `/skills` |
| Opus | 種類ごとの作品と作品のページ。開発用の SNS は `OpusSection.astro` の `devSNS` | microCMS `/opus` |
| Articles | Zenn と Qiita の最新 3 本ずつ | `data/articles.json` |
| Journey | 県・旅・聖地巡礼・テーマ | `data/journey/`（Instagram の投稿） |
| Games | 遊んでいるゲームと SNS | microCMS `/games` |

- microCMS は、デプロイの前の段の `scripts/ingest/fetch_microcms.mjs` だけが呼ぶ。取れなかった分は前回の結果で出るため、
  microCMS が落ちていてもサイトは出る。キーは HTML に入らない
- microCMS の画像は、表示する大きさの webp にして取る（`cmsImage()`）
- 昼夜は東京の日の出と日没（Sunrise Sunset API）で切り替わる。手で選んだほうは、次の日の出か日没まで続く

## Journey の更新

**新着は GitHub Actions が取り込んで PR にする。** マージすると本番に出る。
ビルド自体は外部を一切呼ばない。

```
毎日 2:47 JST（GitHub の遅れで実際は5〜7時ごろ。または Actions の「Journey sync」→ Run workflow）
  └─ 新着を取り込み、県・旅を判定 → journey/sync-日付 の PR を作る
       本文: 要確認 / 新着の一覧（旅・撮影日ごと。サムネ・リンク・判定された県）/ 旅の変化
       ├─ 日付の後ろに場所（または「趣味」）を書いた投稿だけで、要確認0件 → そのままマージ
       ├─ それ以外 → PR を開いたまま（確認してマージ）
       └─ 混ざる → 書いた側をマージし、残りを journey/sync-日付-hold の PR にする
```

Instagram API は位置情報を返さないため、投稿するときに本文の日付の行に場所を書く
（2026-09-30 以降の投稿）。サイトに載せたくない投稿は「趣味」と書く。

```
2025-06-28 横浜        … 神奈川県（「横浜➝東京」なら先頭の横浜）。書いた県なら、訪問済みでなくても最初の投稿でも自動マージ
2025-09-13 北海道(旭川) … 北海道。括弧の中は県のページの県名の下に「エリア」として出る（多い順）
2025-10-04 趣味        … サイトに載せない（記録には残す）
```

PR の「要確認」は、本番で実際に起きた誤りの型を機械で探したもの
（旅タグの語で県が決まった、初めての県、同じ日の投稿と県が違う、旅の期間外、撮影日が不明、作品のページが無い、など）。
日付の後ろに書いた県には「初めての県」を出さない。訪問済み（`prefectures.json` の `visited`）は観光したかで決め、通っただけの県は付けない。
直すときは PR のブランチで次のファイルを直し、`npm run journey:build` してコミットする。

| 直したいもの | ファイル | 書き方 |
|---|---|---|
| 県 | `data/journey/overrides.json` | `"投稿ID": ["13"]` または `"タグ": ["14"]`（タグならそのタグの投稿すべてに効く）。`[]` はどの県にも入れない（複数の場所の寄せ集めなど） |
| 撮影日 | `data/journey/date_overrides.json` | `"投稿ID": "2023-09-05"`。月までなら `"2023-09"`、年までなら `"2022"`、分からなければ `"unknown"`（「日付不明」と出る） |
| テーマ | `data/journey/themes.json` の `extraPostIds` | `["投稿ID"]`（タグの無い投稿をテーマに入れる） |
| 再利用できる地名 | `data/journey/gazetteer.json` | `"地名": ["27"]` |
| 離島の辞書 | `data/journey/islands.json`（作るもの） | 直接書かない。`scripts/journey/build_islands.py` の人の一覧（`EXTRA`）に島を足すか、外す名前（`AMBIGUOUS`）に足して `npm run journey:islands`。`gazetteer.json` の語が勝つ |
| 聖地巡礼の作品 | `data/journey/pilgrimages.json` の `works` | `{"slug": "hyouka", "title": "氷菓", "aliases": []}`（タグに作品名か別名があればその作品に入る）。聖地の場所のタグは `"spots"`、個別の投稿は `"extraPostIds"` に書くと、聖地巡礼タグがなくても入る。聖地巡礼タグがあって作品のタグが無い投稿は、同じ日（無ければ同じ旅）の投稿の作品が1つならその作品に入る。2つ以上なら「作品が複数」で同期 PR が止まるため、`extraPostIds` で決める。作品名をサイトに出したくない作品は `"hidden": true`（作品のページを作らず、投稿は旅と県のページにだけ出る） |
| 旅のページの大きい写真 | `data/journey/trip_highlights.json` | `"2025-07-12": ["投稿ID"]`（日付は探すためのもので、判定には投稿 ID だけを使う）。書いたら `npm run journey:large` で 1080px の画像を `public/journey/large/` に取る。書いていない旅は全部小さく出る。新しい旅は、本人が背景画像を用意するときに一緒に選ぶ |
| 旅の背景画像 | `~/dev/data/trip-covers/<slug>.<拡張子>`（リポジトリの外。slug は旅の開始日 `2025-08-31`） | 置いてから `npm run journey:covers`。EXIF を消した webp（800w・1600w）が `public/journey/trips/` にでき、一覧が `data/journey/trip_covers.json` に入る。画像がない旅は投稿のサムネで出る |
| 聖地巡礼の作品の背景画像 | `~/dev/data/work-covers/<slug>.<拡張子>`（リポジトリの外）と同じフォルダの `meta.json` | 置いてから `npm run journey:work-covers`。`meta.json` には作品ごとに `credit`（他人の写真の出典の表示）・`source`（出典のページ）・`mode`（一覧の帯で `cover`＝切り取る／`fit`＝全体を見せる）・`focus`（切り取る中心）を書く。風景の写真だけの版は `~/dev/data/work-covers/_landscape/` にあり、`npm run journey:work-covers -- --source ~/dev/data/work-covers/_landscape --force` で戻せる |
| 聖地巡礼の公式リンク | `data/journey/work_links.json` | 作品ごとに公式の PV（YouTube の id・題・チャンネル）・公式サイト（`officialSite`）・カード（`site` の題と og:image の URL。og:image は公式サイトから直接出す）。作品のページに置く（画像はこちらに置かない）。公式 X は表示していない。シリーズのある作品は `series` に期ごと（放送順）の `label`（`2期（続）` など）・`year`・`kind`・`youtube`・`officialSite`・`siteImage`（サムネ。横長の共有用画像が無いサイトはその期の PV のコマ）を書く。TV は全期、TV 以外は聖地巡礼のモデル地があるものだけ、実写は入れない |
| 「投稿した場所」のエリアの中心 | `data/journey/area_hubs.json` | 県コードごとに `hubs`（中心にする市区町村名）と `radiusKm`（書かなければ県の大きさから決まる）。変えたら下の地図のスクリプトを流す |

Instagram 側のキャプションを直しても、同期（新着しか読まない）では取り込み済みの投稿に届かない。
直したら `npm run journey:refresh` で読み直す（下記）。

手元で回す場合:

```bash
# 新着だけを API から取り込む（トークンは環境変数か ~/dev/.env.dev）
npm run journey:sync

# Instagram 側で直したキャプション・タグを、取り込み済みの投稿に読み直す（新着は足さない）
npm run journey:refresh

# 同期 PR を手元から作る（別の作業ツリーで行うので手元は触らない）
bash scripts/journey/auto_sync.sh            # --dry-run で PR を作らない

# 旅のページで大きく見せる写真だけ、1080px の画像を取る（選び直したら回す。選ばれなくなったものは消える）
npm run journey:large

# エクスポート zip から作り直す（EXIF の GPS が取れるのはこちらだけ）
python3 scripts/ingest/parse_export.py <エクスポートの展開先>
python3 scripts/ingest/build_thumbs.py
python3 scripts/ingest/fetch_permalinks.py
npm run journey:build

# 文字だけの県判定の精度を測る（判定の規則を変える前に --save、変えた後に --compare）
python3 scripts/journey/eval_resolve.py

# 県のページの「投稿した場所」の地図を作り直す（gps.json と N03 の市区町村 GeoJSON が要る。手元でだけ動く）
python3 scripts/journey/build_municipality_maps.py ~/dev/data/kokudo/N03-20260101.geojson   # --report で決まらない投稿を出す
```

撮影地の座標（`data/journey/gps.json`）は公開しないため Git に入れていない。Actions など
座標が無い環境では、GPS で決まった判定を前回の結果から引き継ぐ（座標がある環境と結果は同じ）。
**「投稿した場所」の地図だけは引き継がない。** 投稿 → 市区町村（`data/journey/post_municipalities.json`）と
県の形・エリア（`src/lib/prefecture-maps.json`）は上の `build_municipality_maps.py` が作り、同期にも
`journey:build` にも入っていないため、新しい投稿はこれを手元で流してコミットするまで地図に入らない。
座標の無い投稿は本文の地名・名所・短いタグから市区町村を引き、名所の座標が控え（`data/journey/place_coords.json`）に
無ければ Wikidata に問い合わせて控えを書き換える。N03 の市区町村 GeoJSON の用意は [data/ontology/README.md](../data/ontology/README.md)。
仕組みの詳細は [設計書の 2026-09-29・2026-10-04 改訂](superpowers/specs/2026-09-11-journey-instagram-design.md)、
[精度改善の設計](superpowers/specs/2026-09-30-journey-accuracy-design.md)、
[PR の分割の設計](superpowers/specs/2026-10-04-journey-sync-pr-split-design.md)、
[旅の背景画像の設計](superpowers/specs/2026-10-08-journey-trip-covers-design.md)、
[旅の URL を開始日にする設計](superpowers/specs/2026-10-18-journey-trip-date-slugs-design.md)、
[作品の期ごとの PV の設計](superpowers/specs/2026-10-31-pilgrimage-series-pvs-design.md) にある。
決めたことと決めた人は [DECISIONS.md](journey/DECISIONS.md)。
