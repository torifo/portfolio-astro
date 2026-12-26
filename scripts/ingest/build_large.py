#!/usr/bin/env python3
"""旅のページで大きく見せる写真（data/journey/trip_highlights.json）だけ、1080px の webp を作る。

サムネ（480px）はスマホの画面いっぱいや PC の大きい枠ではぼやける。全部の投稿を大きくすると
リポジトリが重くなるので、人が選んだものだけにする。写真を選び直したら `npm run journey:large` を回す。
すでにあるものは取り直さず、選ばれなくなったものは消す。トークンは sync_instagram.py と同じ場所から読む。

出力: public/journey/large/<id>.webp
"""
from __future__ import annotations

import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from build_thumbs import to_webp  # noqa: E402
from fetch_permalinks import ENV_FILE, read_token  # noqa: E402
from sync_instagram import cover_url, download, fetch_pages  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "journey" / "large"
SIZE, QUALITY = 1080, 74


def main():
    trips = json.loads((ROOT / "data" / "journey" / "trip_highlights.json").read_text(encoding="utf-8"))["trips"]
    wanted = {post_id for ids in trips.values() for post_id in ids}
    OUT.mkdir(parents=True, exist_ok=True)
    for path in OUT.glob("*.webp"):
        if path.stem not in wanted:
            path.unlink()
            print(f"  選ばれていないので消した {path.name}")
    missing = {post_id for post_id in wanted if not (OUT / f"{post_id}.webp").exists()}
    if not missing:
        print(f"{len(wanted)} 枚とも揃っている。")
        return

    token, _ = read_token()
    if not token:
        sys.exit(f"アクセストークンが見つからない（{ENV_FILE} の INSTAGRAM_ACCESS_TOKEN）")
    items = {item["id"]: item for item in fetch_pages(token, set())}
    failed = []
    for post_id in sorted(missing):
        url = cover_url(items.get(post_id, {}))
        try:
            ok, error = to_webp(download(url), OUT / f"{post_id}.webp", SIZE, ".jpg", QUALITY) if url else (False, "API に画像が無い")
        except OSError as problem:
            ok, error = False, str(problem)
        if not ok:
            failed.append(post_id)
            print(f"  取れなかった {post_id}: {error}", file=sys.stderr)
    print(f"作った {len(missing) - len(failed)} 枚 / 取れなかった {len(failed)} 枚")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
