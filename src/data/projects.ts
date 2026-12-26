import { githubStats } from './github-stats.generated';
import { getProjectCopy, type Locale } from '../i18n/home';

export type ProjectShape = 'angular' | 'round' | 'shard' | 'cluster';

export interface Project {
  slug: string;
  url: string;
  repo: string;
  repoName: string;
  kicker: string;
  tagline: string;
  summary: string;
  language: string;
  stars: number;
  pushedAt: string;
  topics: string[];
  accent: string;
  glyph: string;
  shape: ProjectShape;
  rockScale: number;
  year: number;
  featured: boolean;
}

interface ProjectPresentation {
  kicker: string;
  topics: string[];
  accent: string;
  glyph: string;
  shape: ProjectShape;
  rockScale: number;
  year: number;
  language: string;
}

interface DocsProjectEntry {
  id: string;
  data: {
    title?: string;
    description?: string;
  };
}

const presentation: Record<string, ProjectPresentation> = {
  'amazon-sp-go': {
    kicker: 'SDK // GO',
    topics: ['go', 'sdk', 'amazon', 'sp-api'],
    accent: '#FFB26B',
    glyph: 'A',
    shape: 'angular',
    rockScale: 1.02,
    year: 2025,
    language: 'Go',
  },
  'anyapi-go': {
    kicker: 'SDK // GO',
    topics: ['go', 'sdk', 'api', 'openapi'],
    accent: '#8FB8FF',
    glyph: 'Y',
    shape: 'shard',
    rockScale: 1.08,
    year: 2025,
    language: 'Go',
  },
  'etsy-go': {
    kicker: 'SDK // GO',
    topics: ['go', 'sdk', 'etsy', 'oauth'],
    accent: '#F7A072',
    glyph: 'E',
    shape: 'round',
    rockScale: 1.0,
    year: 2025,
    language: 'Go',
  },
  edgecart: {
    kicker: 'COMMERCE // CLOUDFLARE',
    topics: ['ecommerce', 'cloudflare', 'typescript', 'plugins'],
    accent: '#F59EC0',
    glyph: 'E',
    shape: 'angular',
    rockScale: 1.08,
    year: 2026,
    language: 'TypeScript',
  },
  fastcart: {
    kicker: 'COMMERCE // RUST',
    topics: ['ecommerce', 'rust', 'react', 'self-hosted'],
    accent: '#FFD37A',
    glyph: 'F',
    shape: 'cluster',
    rockScale: 1.0,
    year: 2026,
    language: 'Rust',
  },
  fleet: {
    kicker: 'AGENTS // RUST',
    topics: ['coding-agents', 'control-plane', 'rust', 'self-hosted'],
    accent: '#C4A7FF',
    glyph: 'F',
    shape: 'cluster',
    rockScale: 1.14,
    year: 2025,
    language: 'Rust',
  },
  larkline: {
    kicker: 'MESSENGER // RUST',
    topics: ['feishu', 'lark', 'coding-agents', 'rust'],
    accent: '#8FB8FF',
    glyph: 'L',
    shape: 'shard',
    rockScale: 1.02,
    year: 2026,
    language: 'Rust',
  },
  logs: {
    kicker: 'NOTES // DOCS',
    topics: ['notes', 'cloudflare', 'kong', 'self-hosting'],
    accent: '#9BE28F',
    glyph: 'L',
    shape: 'shard',
    rockScale: 0.94,
    year: 2025,
    language: 'MDX',
  },
  minigateway: {
    kicker: 'INFRA // TYPESCRIPT',
    topics: ['api-gateway', 'llm', 'typescript'],
    accent: '#66D9C0',
    glyph: 'M',
    shape: 'round',
    rockScale: 0.84,
    year: 2026,
    language: 'TypeScript',
  },
  openscout: {
    kicker: 'DESKTOP // ELECTRON',
    topics: ['ai', 'research', 'typescript', 'electron'],
    accent: '#7DE3E0',
    glyph: 'O',
    shape: 'cluster',
    rockScale: 1.18,
    year: 2026,
    language: 'TypeScript',
  },
  'python-string-similarity': {
    kicker: 'LIBRARY // RUST + PYTHON',
    topics: ['string-similarity', 'rust', 'python', 'algorithms'],
    accent: '#7DE3E0',
    glyph: 'Σ',
    shape: 'round',
    rockScale: 1.32,
    year: 2020,
    language: 'Rust',
  },
};

const fallbackPalette = ['#7DE3E0', '#8FB8FF', '#FFB26B', '#C4A7FF', '#9BE28F', '#FFD37A'];
const fallbackShapes: ProjectShape[] = ['round', 'shard', 'angular', 'cluster'];

function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function fallbackPresentation(slug: string): ProjectPresentation {
  const hash = hashString(slug);
  return {
    kicker: `PROJECT // ${slug.toUpperCase()}`,
    topics: [slug],
    accent: fallbackPalette[hash % fallbackPalette.length]!,
    glyph: slug.slice(0, 1).toUpperCase() || 'P',
    shape: fallbackShapes[hash % fallbackShapes.length]!,
    rockScale: 0.9 + ((hash % 40) / 100),
    year: 2026,
    language: 'Open Source',
  };
}

export function buildProjects(entries: DocsProjectEntry[], locale: Locale): Project[] {
  const bySlug = new Map<string, { zh?: DocsProjectEntry; en?: DocsProjectEntry }>();
  for (const entry of entries) {
    let lang: Locale;
    let slug: string;
    const english = /^en\/([^/]+)$/.exec(entry.id);
    if (english) {
      lang = 'en';
      slug = english[1]!;
    } else if (/^[^/]+$/.test(entry.id)) {
      lang = 'zh';
      slug = entry.id;
    } else {
      continue;
    }
    const bucket = bySlug.get(slug) ?? {};
    if (lang === 'en') bucket.en = entry;
    else bucket.zh = entry;
    bySlug.set(slug, bucket);
  }

  return Array.from(bySlug.entries())
    .map(([slug, bucket]) => {
      const entry = (locale === 'en' ? bucket.en : bucket.zh) ?? bucket.en ?? bucket.zh;
      const meta = presentation[slug] ?? fallbackPresentation(slug);
      const repo = `luozhouyang/${slug}`;
      const stats = githubStats[repo];
      const description =
        entry?.data.description?.trim() || entry?.data.title?.trim() || slug;
      const localized = getProjectCopy(locale, slug, {
        tagline: description,
        summary: description,
      });
      return {
        slug,
        url: locale === 'zh' && bucket.zh ? `/${slug}/` : `/en/${slug}/`,
        repo,
        repoName: slug,
        kicker: meta.kicker,
        tagline: localized.tagline,
        summary: localized.summary,
        language: stats?.language ?? meta.language,
        stars: stats?.stars ?? 0,
        pushedAt: stats?.pushedAt ?? `${meta.year}-01-01T00:00:00Z`,
        topics: meta.topics,
        accent: meta.accent,
        glyph: meta.glyph,
        shape: meta.shape,
        rockScale: meta.rockScale,
        year: meta.year,
        featured: false,
      } satisfies Project;
    })
    .sort((a, b) => a.repoName.localeCompare(b.repoName));
}
