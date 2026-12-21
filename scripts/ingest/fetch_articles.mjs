#!/usr/bin/env node
// Zenn と Qiita の記事一覧を data/articles.json へ取り込む。取れなかったサイトは前回分を残し、終了コード 1 で知らせる
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../../data/articles.json', import.meta.url);
const ATTEMPTS = 3;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// shortcut: 1サイト100本まで（Qiita の1ページの上限）、超えたらページ送りを足す
const SITES = {
  zenn: {
    api: 'https://zenn.dev/api/articles?username=torifo&order=latest&count=100',
    base: 'https://zenn.dev/',
    parse: (data) =>
      data.articles.map((a) => ({ title: a.title, url: `https://zenn.dev${a.path}`, date: a.published_at.slice(0, 10) })),
  },
  qiita: {
    api: 'https://qiita.com/api/v2/users/qiitarium/items?per_page=100',
    base: 'https://qiita.com/',
    parse: (data) => data.map((a) => ({ title: a.title, url: a.url, date: a.created_at.slice(0, 10) })),
  },
};

async function fetchSite({ api, base, parse }) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(api, { signal: AbortSignal.timeout(15_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const items = parse(await response.json());
      // 応答の形が変わったときや空のときに、今の一覧を壊さない
      const valid = (i) => i.title && i.url.startsWith(base) && /^\d{4}-\d{2}-\d{2}$/.test(i.date);
      if (items.length === 0 || !items.every(valid)) throw new Error('応答の中身がおかしい');
      return items;
    } catch (error) {
      if (attempt >= ATTEMPTS) throw error;
      await sleep(2_000 * attempt);
    }
  }
}

const articles = JSON.parse(await readFile(FILE, 'utf8'));
for (const [name, site] of Object.entries(SITES)) {
  try {
    articles[name] = await fetchSite(site);
    console.log(`  取得  ${name}: ${articles[name].length}本`);
  } catch (error) {
    process.exitCode = 1;
    console.error(`  据置  ${name}: ${error.message} — 前回分を使う`);
  }
}
await writeFile(FILE, `${JSON.stringify(articles, null, 1)}\n`, 'utf8');
