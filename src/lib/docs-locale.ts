import type { SidebarItem } from "@cloudflare/nimbus-docs/types";

export interface LanguageSwitch {
  href: string;
  label: string;
  hreflang: string;
  title: string;
}

type BilingualProject = "logs" | "openscout";
type DocLocale = "en" | "zh";

interface LocaleInfo {
  project: BilingualProject;
  locale: DocLocale;
}

function normalizePath(value: string): string {
  const clean = value.replace(/[?#].*$/, "").replace(/\/+$/, "");
  return clean || "/";
}

function isUnder(path: string, base: string): boolean {
  return path === base || path.startsWith(`${base}/`);
}

function getLocaleInfo(path: string): LocaleInfo | null {
  const clean = normalizePath(path);
  if (isUnder(clean, "/logs/zh")) return { project: "logs", locale: "zh" };
  if (isUnder(clean, "/logs")) return { project: "logs", locale: "en" };
  if (isUnder(clean, "/openscout/en")) return { project: "openscout", locale: "en" };
  if (isUnder(clean, "/openscout")) return { project: "openscout", locale: "zh" };
  return null;
}

function hrefBelongsToLocale(href: string, info: LocaleInfo): boolean {
  const path = normalizePath(href);
  if (!path.startsWith("/")) return false;
  if (info.project === "logs") {
    if (!isUnder(path, "/logs")) return false;
    const chinese = isUnder(path, "/logs/zh");
    return info.locale === "zh" ? chinese : !chinese;
  }
  if (!isUnder(path, "/openscout")) return false;
  const english = isUnder(path, "/openscout/en");
  return info.locale === "en" ? english : !english;
}

function filterItem(item: SidebarItem, info: LocaleInfo): SidebarItem | null {
  if (item.type === "group") {
    const children = item.children
      .map((child) => filterItem(child, info))
      .filter((child): child is SidebarItem => child !== null);
    const indexHref =
      item.indexHref && hrefBelongsToLocale(item.indexHref, info)
        ? item.indexHref
        : undefined;
    if (children.length === 0 && !indexHref) return null;
    return { ...item, children, indexHref };
  }
  if (item.type === "link") {
    return item.href && hrefBelongsToLocale(item.href, info) ? item : null;
  }
  return item;
}

export function filterSidebarForLocale(items: SidebarItem[], path: string): SidebarItem[] {
  const info = getLocaleInfo(path);
  if (!info) return items;
  const filtered = items
    .map((item) => filterItem(item, info))
    .filter((item): item is SidebarItem => item !== null);
  if (
    info.project === "logs" &&
    info.locale === "zh" &&
    filtered.length === 1 &&
    filtered[0].type === "group" &&
    filtered[0].label === "中文"
  ) {
    return filtered[0].children;
  }
  return filtered;
}

export function getLanguageSwitch(
  path: string,
  routes: ReadonlySet<string>,
): LanguageSwitch | null {
  const clean = normalizePath(path);

  if (isUnder(clean, "/logs/zh")) {
    const suffix = clean.slice("/logs/zh".length);
    const target = `/logs${suffix}/`;
    return {
      href: routes.has(target) ? target : "/logs/",
      label: "EN",
      hreflang: "en",
      title: "Switch to English",
    };
  }
  if (isUnder(clean, "/logs")) {
    const suffix = clean.slice("/logs".length);
    const target = `/logs/zh${suffix}/`;
    return {
      href: routes.has(target) ? target : "/logs/zh/",
      label: "中文",
      hreflang: "zh-CN",
      title: "切换到中文",
    };
  }
  if (isUnder(clean, "/openscout/en")) {
    const suffix = clean.slice("/openscout/en".length);
    const target = `/openscout${suffix}/`;
    return {
      href: routes.has(target) ? target : "/openscout/",
      label: "中文",
      hreflang: "zh-CN",
      title: "切换到中文",
    };
  }
  if (isUnder(clean, "/openscout")) {
    const suffix = clean.slice("/openscout".length);
    const target = `/openscout/en${suffix}/`;
    return {
      href: routes.has(target) ? target : "/openscout/en/",
      label: "EN",
      hreflang: "en",
      title: "Switch to English",
    };
  }
  return null;
}

const DOCS_GITHUB_REPOS: Record<string, string> = {
  "etsy-go": "https://github.com/luozhouyang/etsy-go",
  "anyapi-go": "https://github.com/luozhouyang/anyapi-go",
  "amazon-sp-go": "https://github.com/luozhouyang/amazon-sp-go",
  "python-string-similarity": "https://github.com/luozhouyang/python-string-similarity",
  openscout: "https://github.com/luozhouyang/openscout",
  fleet: "https://github.com/luozhouyang/fleet",
  fastcart: "https://github.com/luozhouyang/fastcart",
  minigateway: "https://github.com/luozhouyang/minigateway",
  logs: "https://github.com/luozhouyang/logs",
};

export function getDocsGithubUrl(path: string): string | null {
  const segment = normalizePath(path).split("/").filter(Boolean)[0];
  return segment ? (DOCS_GITHUB_REPOS[segment] ?? null) : null;
}
