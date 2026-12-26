# オントロジーと境界データ

Journey（Instagram 連携）の都道府県判定に使う参照データ。いずれも生成物であり、
再生成の手順をここに残す。**確定辞書ではなく候補源**である点に注意
（Wikidata 由来の誤りが実際に混ざっている）。最終的な正は
`data/journey/gazetteer.json` と `data/journey/overrides.json`。

| ファイル | 中身 | 生成 |
|---|---|---|
| `prefectures.json` | 47都道府県。団体コード2桁が正 | `scripts/ontology/build_municipalities.py` |
| `municipalities.json` | 1,979市区町村。所在地を遡るときの停止点 | 同上 |
| `places.json` | 地名 98,320件・索引語 88,801語・県境またぎ 886件 | `scripts/ontology/build_places.py`（30〜40分・県ごとキャッシュで再開可） |
| `places.json.gz` | 上の圧縮版。**Git に入っているのはこちら** | `places.json` を作り直したら `gzip -kf places.json`（`build_places.py` は作らない） |
| `prefectures.geojson` | 県境ポリゴン 1,253個。GPS から県を引く。トップの地方シルエットの元にもなる | 下記 |
| `municipality-shapes.json.gz` | 市区町村の形 1,747個（政令指定都市は市にまとめ、約50mに簡略化、約400m未満の岩礁は捨てる）。投稿の座標から市区町村を引くのと、県のページの地図に使う | 下記 |

`places.json`（11.7MB）は `.git/info/exclude` で外してあり、無ければ `scripts/journey/gazetteer.py` が
`places.json.gz` を読む。GitHub Actions の Journey 同期はこちらを使う。`places.json` を作り直したら
`places.json.gz` も作り直すこと（片方だけ新しいと、手元と Actions で判定が食い違う）。

## prefectures.geojson

出典: 国土数値情報「行政区域データ」N03（国土交通省）2026-01-01 版。

```bash
# 803MB。リポジトリの外に置く
mkdir -p ~/dev/data/kokudo && cd ~/dev/data/kokudo
curl -sSL -O https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2026/N03-20260101_GML.zip
unzip -o N03-20260101_GML.zip N03-20260101_prefecture.geojson

cd ~/dev/web/portfolio-astro
python3 scripts/ontology/build_boundaries.py \
  ~/dev/data/kokudo/N03-20260101_prefecture.geojson -t 0.002 -m 0.005
```

1,101万点を9万点に落としている（0.8%）。`-m 0.005` は差し渡し約600m未満の岩礁を
捨てる指定で、与論島（約20km）のような実際に投稿がある島は残る。捨てた島の上の
写真は `scripts/journey/geo.py` の最近傍（15km以内）で拾われる。

実測 943 点での比較では、より簡略な dataofjapan/land 版に対して内側判定が
920→931 に増え、最近傍での補正が 23→12 に減った。差が出た 13 点はすべて
県境上（四国カルスト・よみうりランド・十和田湖周辺）。

## 地方シルエット

トップの地方グリッドのヘッダーに透かしで入れている各地方の形は、`prefectures.geojson` から作る。

```bash
python3 scripts/journey/build_region_silhouettes.py   # → src/lib/region-silhouettes.json
```

地方ごとに県境をまとめて平面に投影し、簡略化する。透かしの大きさで点にしかならない小島は落とし、
沖縄は本島だけを九州の左下へ差し込みの要領で寄せる（そのままだと九州が小さくなる）。

## 県のページの地図（投稿した場所）

市区町村の形（`municipality-shapes.json.gz`）は、上と同じ N03 の zip に入っている**市区町村**の GeoJSON（553MB）から作る。
N03 の版を上げるときだけ流す。

```bash
cd ~/dev/data/kokudo
unzip -o N03-20260101_GML.zip N03-20260101.geojson

cd ~/dev/web/portfolio-astro
python3 scripts/journey/build_municipality_maps.py --shapes ~/dev/data/kokudo/N03-20260101.geojson
```

- `build_municipality_maps.py` は `journey:build` の最後に流れ、`data/journey/post_municipalities.json`（投稿ID → 市区町村コード）と
  `data/journey/prefecture_maps.json`（訪問済みの県ごとの県境とエリア）を書く。撮影地の座標は公開しないので、市区町村に丸めたものだけを置く
- `data/journey/gps.json`（Git に入っていない）が無い環境では、前に決まった市区町村を引き継ぎ、新しい投稿だけを決める
- 座標の無い投稿は本文の地名・名所・短いタグから市区町村を引く（名所は `places.json(.gz)` の地名で探す）。
  名所の座標が `data/journey/place_coords.json` に無ければ Wikidata に問い合わせ、このファイルを書き換える
- 政令指定都市の区は市にまとめ、東京23区は区のまま。エリアの中心は `data/journey/area_hubs.json`（人が書く）

