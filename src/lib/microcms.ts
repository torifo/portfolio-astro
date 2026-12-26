// microCMS のデータ読み出し。
//
// **ビルドは microCMS を呼ばない。** 取得は scripts/ingest/fetch_microcms.mjs が
// 先に済ませ、data/microcms/*.json に置く。ここはそれを読むだけ。
//
// 以前はビルド中に叩いており、TLS 接続が一瞬切れただけでデプロイが丸ごと落ちた
// （read ECONNRESET・全ページ生成後の最後の1本で失敗）。取得を切り離したことで、
// microCMS が落ちていても最後に取れた内容でサイトが出る。空にもならず、
// デプロイも止まらない。Journey のデータと同じ扱いに揃えてある。
//
// 手元のリポジトリには空の種ファイルが入っている（鍵が無くてもビルドが通るように）。
// CI が実データで上書きする。

import profileData from '../../data/microcms/profile.json';
import opusData from '../../data/microcms/opus.json';
import skillsData from '../../data/microcms/skills.json';
import gamesData from '../../data/microcms/games.json';

export interface HistoryEntry {
  fieldId: string;
  date: string;
  event: string;
  tag: string[];
}

export interface Profile {
  name: string;
  title: string;
  /** いまの部署。冒頭でだけ肩書きの後ろに付ける（変わるので microCMS の「部署」で書き替える） */
  department?: string;
  introduction: string;
  avatar: {
    url: string;
    height: number;
    width: number;
  };
  occupation_mail?: string;
  develop_mail?: string;
  history: HistoryEntry[];
}

export async function fetchProfile(): Promise<Profile | null> {
  const data = profileData as Profile & { _placeholder?: boolean };
  return data?._placeholder ? null : data;
}

export interface RelatedSkill {
  id: string;
  name: string;
  icon?: {
    url: string;
    height: number;
    width: number;
  };
  category: string[];
  level: number;
}

export interface RelatedLink {
  fieldId: string;
  service: string;
  thumbnail: {
    url: string;
    height: number;
    width: number;
  }[];
  repoUrl?: string;
  opusUrl?: string;
  context?: string;
  relatedSkill?: RelatedSkill[];
}

export interface Opus {
  id: string;
  title: string;
  description: string;
  galleryTypes: {
    url: string;
    height: number;
    width: number;
  }[];
  category: string[];
  relatedLinks: RelatedLink[];
}

export interface OpusResponse {
  contents: Opus[];
  totalCount: number;
}

export async function fetchAllOpus(): Promise<Opus[]> {
  // Application と PWA は microCMS のカテゴリーの選択肢に無く空で届くので、タイトルをカテゴリとして使う
  return ((opusData as OpusResponse).contents ?? []).map((item) =>
    item.category.length > 0 ? item : { ...item, category: [item.title] },
  );
}

export interface Skill {
  id: string;
  createdAt: string;
  name: string;
  icon?: { url: string; height: number; width: number };
  category: string[];
  level: number;
  usedIn?: { id: string; title: string }[];
}

// microCMS の画像が横長のバナーで、小さく出すとロゴに見えないもの。公式のロゴを public に置いて差し替える
const skillLogos: Record<string, string> = { Astro: '/images/skills/astro.svg' };

export function loadSkills(): Skill[] {
  return ((skillsData as { contents?: Skill[] }).contents ?? []).map((skill) =>
    skillLogos[skill.name] ? { ...skill, icon: { url: skillLogos[skill.name], width: 128, height: 128 } } : skill,
  );
}

export function loadGames<T>(): T[] {
  return ((gamesData as { contents?: T[] }).contents ?? []) as T[];
}

// microCMS の画像を表示の大きさに合わせて取る（画像 API で縮小して webp にする）。高精細の画面向けに表示の2倍、
// 元より大きくはしない（fit=max）。以前は元の画像をそのまま読んでいて、56px のアイコンに 3000×2000 の PNG を
// 使うなど、トップだけで約46MB を読んでいた（2026-10-29）。
// SVG は変換しても同じものが返り、GIF は動きを保って webp にするとかえって大きくなることがあるので、どちらも元のまま
export function cmsImage(url: string, size: { w: number; h?: number }): string {
  if (url.startsWith('/') || /\.(svg|gif)$/i.test(new URL(url).pathname)) return url;
  const params = new URLSearchParams({ w: String(size.w * 2), fit: 'max', fm: 'webp' });
  if (size.h) params.set('h', String(size.h * 2));
  return `${url}${url.includes('?') ? '&' : '?'}${params}`;
}

// 作品のカテゴリ別の色（トップのカードと作品のページで共用）
export const getCategoryColor = (category: string) => {
  const categoryColors: Record<string, string> = {
    'Web': 'bg-cyan-500/20 text-cyan-300',
    'Discord Bot': 'bg-purple-500/20 text-purple-300',
    'Bot': 'bg-indigo-500/20 text-indigo-300',
    'Game': 'bg-green-500/20 text-green-300',
    'TODO': 'bg-orange-500/20 text-orange-300',
    'LP': 'bg-pink-500/20 text-pink-300',
    'CLI': 'bg-yellow-500/20 text-yellow-300',
    'Application': 'bg-blue-500/20 text-blue-300',
  };
  return categoryColors[category] || 'bg-gray-500/20 text-gray-300';
};

// opus.id + linkIndex から一意なslugを生成
export function generateSlug(opusId: string, linkIndex: number): string {
  return `${opusId}-${linkIndex}`;
}

// スキルカテゴリ → SkillsセクションアンカーID用スラッグ
export const SKILL_CATEGORY_SLUG: Record<string, string> = {
  'プログラミング言語': 'lang',
  'フレームワーク・ライブラリ': 'fw',
  'データベース': 'db',
  'マークアップ・スタイルシート': 'markup',
  'Web技術 / アーキテクチャ / ネットワーク': 'web',
  'デプロイ・インフラ・OS': 'deploy',
  '開発ツール・CI/CD': 'tools',
  '数値解析・自動化(マクロ)': 'analytics',
};
