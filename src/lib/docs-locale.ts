import type { SidebarItem } from "@cloudflare/nimbus-docs/types";

export interface LanguageSwitch {
  href: string;
  label: string;
  hreflang: string;
  title: string;
}

export type DocLocale = "en" | "zh";

const ZH_SIDEBAR_LABELS: Record<string, string> = {
  "Getting Started": "快速开始",
  "Core Concepts": "核心概念",
  Configuration: "配置",
  Plugins: "插件",
  Builtins: "内置插件",
  "E Commerce": "电商",
  "E-commerce": "电商",
  Guides: "指南",
  Reference: "参考",
  "How It Works": "工作原理",
  Project: "项目",
};

function normalizePath(value: string): string {
  const clean = value.replace(/[?#].*$/, "").replace(/\/+$/, "");
  return clean || "/";
}

function stripLocalePrefix(path: string): string {
  const clean = normalizePath(path);
  if (clean === "/en") return "/";
  if (clean.startsWith("/en/")) return clean.slice(3) || "/";
  return clean;
}

export function getDocsLocale(path: string): DocLocale {
  const clean = normalizePath(path);
  return clean === "/en" || clean.startsWith("/en/") ? "en" : "zh";
}

export function getDocsProject(path: string): string {
  const clean = normalizePath(path);
  const segments = clean.split("/").filter(Boolean);
  return (clean === "/en" || clean.startsWith("/en/") ? segments[1] : segments[0]) ?? "";
}

export function getLocaleHomeHref(path: string): string {
  return getDocsLocale(path) === "en" ? "/en/" : "/";
}

export function localizeDocsPath(path: string, locale: DocLocale): string {
  const bare = stripLocalePrefix(path);
  if (locale === "zh") return bare === "/" ? "/" : `${bare}/`;
  return bare === "/" ? "/en/" : `/en${bare}/`;
}

export function getDocsBarePath(path: string): string {
  return stripLocalePrefix(path);
}

const enDocsUi = {
  home: "Home",
  homeTitle: "Back to home",
  breadcrumbHome: "Home",
  sections: "Sections",
  openNavigation: "Open navigation",
  overview: "Overview",
  switchToChinese: "Switch to Chinese",
  switchToEnglish: "Switch to English",
  skipToContent: "Skip to content",
  sidebar: "Sidebar",
  documentation: "Documentation",
  onThisPage: "On this page",
  toc: "Table of contents",
  jumpToSection: "Jump to section",
  pageActions: "Page actions",
  updated: "Updated",
  copyPage: "Copy page",
  copied: "Copied",
  copyFailed: "Couldn't copy",
  viewAsMarkdown: "View as Markdown",
  markdown: "Markdown",
  pagination: "Pagination",
  previous: "Previous",
  next: "Next",
  filterPlaceholder: "Filter…",
  filterNavigation: "Filter navigation",
  breadcrumb: "Breadcrumb",
  showMoreSegments: "Show {count} more path segments",
  themeToggle: "Dark mode",
  close: "Close",
  enlargedImage: "Enlarged image",
  dismissBanner: "Dismiss banner",
  singleKeyShortcuts: "Single-key shortcuts",
  search: "Search",
  searchSuffix: "documentation",
  searchDocumentation: "Search documentation",
  searchPlaceholder: "Search documentation…",
  searchEmpty: "Type to search…",
  searchResults: "Results",
  searchNavigate: "↑↓ navigate",
  searchSelect: "↵ select",
  searchClose: "Esc close",
  searching: "Searching…",
  noResults: "No results found.",
  searchUnavailable: "Search is temporarily unavailable.",
  searchLoadError:
    "Search could not load. Check your connection and reload the page. If it persists, ask the site owner to rebuild and deploy the search index.",
  searchDevError: "Search is available after a production build.",
  editThisPage: "Edit this page",
  draft: "Draft",
  forHumans: "For humans",
  siteNavigation: "Site navigation",
  closeSidebar: "Close sidebar",
  forAiAgents: "For AI agents",
  agentBothPrefix:
    "This page is available in Markdown format. Markdown is recommended for AI consumption. See ",
  agentBothMiddle: " for this page, or ",
  agentBothSuffix: " for the full documentation index.",
  agentMarkdownPrefix:
    "This page is available in Markdown format. Markdown is recommended for AI consumption. See ",
  agentMarkdownSuffix: " for this page.",
  agentLlmsPrefix: "See ",
  agentLlmsSuffix:
    " for the full documentation index. Markdown is recommended for AI consumption.",
  copyMcpTitle: "Copy MCP server URL",
  copyMcpLabel: "Copy MCP URL",
  copiedMcpLabel: "Copied",
};

const zhDocsUi: typeof enDocsUi = {
  home: "回到首页",
  homeTitle: "回到首页",
  breadcrumbHome: "首页",
  sections: "栏目",
  openNavigation: "打开导航",
  overview: "概览",
  switchToChinese: "切换到中文",
  switchToEnglish: "切换到英文",
  skipToContent: "跳到主要内容",
  sidebar: "侧边栏",
  documentation: "文档",
  onThisPage: "本页目录",
  toc: "目录",
  jumpToSection: "跳转到小节",
  pageActions: "页面操作",
  updated: "更新于",
  copyPage: "复制页面",
  copied: "已复制",
  copyFailed: "复制失败",
  viewAsMarkdown: "查看 Markdown",
  markdown: "Markdown",
  pagination: "分页",
  previous: "上一篇",
  next: "下一篇",
  filterPlaceholder: "筛选…",
  filterNavigation: "筛选导航",
  breadcrumb: "面包屑导航",
  showMoreSegments: "显示其余 {count} 级路径",
  themeToggle: "深色模式",
  close: "关闭",
  enlargedImage: "放大的图片",
  dismissBanner: "关闭提示",
  singleKeyShortcuts: "单键快捷键",
  search: "搜索",
  searchSuffix: "文档",
  searchDocumentation: "搜索文档",
  searchPlaceholder: "搜索文档…",
  searchEmpty: "输入关键词开始搜索…",
  searchResults: "搜索结果",
  searchNavigate: "↑↓ 导航",
  searchSelect: "↵ 选择",
  searchClose: "Esc 关闭",
  searching: "搜索中…",
  noResults: "没有找到结果。",
  searchUnavailable: "搜索暂时不可用。",
  searchLoadError:
    "搜索加载失败。请检查网络连接并刷新页面；如果仍然失败，请联系站长重新构建并部署搜索索引。",
  searchDevError: "搜索功能仅在构建生产版本后可用。",
  editThisPage: "编辑此页",
  draft: "草稿",
  forHumans: "面向人类",
  siteNavigation: "站点导航",
  closeSidebar: "关闭侧边栏",
  forAiAgents: "面向 AI 代理",
  agentBothPrefix: "本页提供 Markdown 格式，推荐供 AI 使用。查看本页 ",
  agentBothMiddle: "，或查看完整文档索引 ",
  agentBothSuffix: "。",
  agentMarkdownPrefix: "本页提供 Markdown 格式，推荐供 AI 使用。查看本页 ",
  agentMarkdownSuffix: "。",
  agentLlmsPrefix: "查看完整文档索引 ",
  agentLlmsSuffix: "。推荐使用 Markdown 格式供 AI 使用。",
  copyMcpTitle: "复制 MCP 服务器 URL",
  copyMcpLabel: "复制 MCP URL",
  copiedMcpLabel: "已复制",
};

export type DocsUiCopy = typeof enDocsUi;

const docsUi: Record<DocLocale, DocsUiCopy> = { en: enDocsUi, zh: zhDocsUi };

export function getDocsUiCopy(path: string): DocsUiCopy {
  return docsUi[getDocsLocale(path)];
}

function hrefMatchesLocale(href: string | undefined, locale: DocLocale): boolean {
  if (!href) return true;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) return true;
  const clean = normalizePath(href);
  const english = clean === "/en" || clean.startsWith("/en/");
  return locale === "en" ? english : !english;
}

function filterItem(item: SidebarItem, locale: DocLocale): SidebarItem | null {
  if (item.type === "group") {
    const children = item.children
      .map((child) => filterItem(child, locale))
      .filter((child): child is SidebarItem => child !== null);
    const indexHref =
      item.indexHref && hrefMatchesLocale(item.indexHref, locale)
        ? item.indexHref
        : undefined;
    if (children.length === 0 && !indexHref) return null;
    const label = locale === "zh" ? (ZH_SIDEBAR_LABELS[item.label] ?? item.label) : item.label;
    return { ...item, label, children, indexHref };
  }
  if (item.type === "link") {
    if (!item.href || !hrefMatchesLocale(item.href, locale)) return null;
    return locale === "zh" && item.label === "Overview" ? { ...item, label: "概览" } : item;
  }
  return item;
}

export function filterSidebarForLocale(items: SidebarItem[], path: string): SidebarItem[] {
  const locale = getDocsLocale(path);
  return items
    .map((item) => filterItem(item, locale))
    .filter((item): item is SidebarItem => item !== null);
}

export function getLanguageSwitch(
  path: string,
  routes: ReadonlySet<string>,
): LanguageSwitch {
  const clean = normalizePath(path);
  const locale = getDocsLocale(clean);
  const project = getDocsProject(clean);
  const ui = getDocsUiCopy(clean);
  const targetLocale: DocLocale = locale === "zh" ? "en" : "zh";
  const bare = stripLocalePrefix(clean);
  const targetBase = targetLocale === "en" ? `/en${bare}` : bare;
  const target = targetBase.endsWith("/") ? targetBase : `${targetBase}/`;

  let href: string;
  const projectHome = project ? (targetLocale === "en" ? `/en/${project}/` : `/${project}/`) : undefined;
  if (project && routes.has(target)) {
    href = target;
  } else if (projectHome && routes.has(projectHome)) {
    href = projectHome!;
  } else {
    href = targetLocale === "en" ? "/en/" : "/";
  }

  return {
    href,
    label: targetLocale === "en" ? "EN" : "中文",
    hreflang: targetLocale === "en" ? "en" : "zh-CN",
    title: targetLocale === "en" ? ui.switchToEnglish : ui.switchToChinese,
  };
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
  const project = getDocsProject(path);
  return project ? (DOCS_GITHUB_REPOS[project] ?? null) : null;
}
