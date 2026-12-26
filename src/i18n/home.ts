export type Locale = 'zh' | 'en';

const zh = {
  meta: {
    title: 'LOST IN ORBIT · 个人主页',
    description:
      '一个关于代码、工具与失重场景的个人主页。Rust、TypeScript 与 AI 工具链。',
    imageAlt: 'LOST IN ORBIT — 个人主页',
    skipLabel: '跳到主要内容',
  },
  nav: {
    work: '项目',
    writing: '日志',
    about: '关于',
    github: 'GITHUB',
    theme: '切换明暗主题',
    language: 'EN',
    languageLabel: '切换到英文',
    home: '回到首页',
    homeTitle: '回到首页',
    mainNav: '主导航',
    openMenu: '打开菜单',
  },
  hero: {
    line1: '在失重中，',
    line2Prefix: '构建',
    emphasis: '有用的东西',
    line2Suffix: '。',
    sub: '我是一名在杭州写代码的工程师。日常在 Rust、TypeScript 和 AI 工具链之间来回切换，喜欢把复杂系统拆成小而锋利的工具。',
    primary: '查看项目',
    github: 'GitHub',
    focus: ['Rust', 'TypeScript', 'LLM infra', 'Developer tools'],
  },
  scene: {
    kicker: 'MISSION 01 / LOST IN ORBIT',
    system: 'SYSTEM ONLINE',
    gravity: 'GRAVITY',
    drift: 'DRIFT',
    files: 'MISSION FILES',
    scan: '扫描下一个',
    bump: '碰撞',
    bumpLabel: '立即触发一次碰撞',
    complete: '任务完成',
    reset: '重置任务',
    archive: '项目 ↓',
    hint: '拖拽宇航员 · 撞击带信标的岩石解锁项目',
    hintMobile: '轻点宇航员 · 等待岩石靠近解锁项目',
    tooltipHint: '点击查看档案',
    close: '关闭项目档案',
    unlockedTemplate: '已解锁项目：{name}。{tagline}',
    completeMessage: '任务完成。所有项目档案已解锁。',
    astronautLabel: '戴着头盔的宇航员，面罩里是一张 GitHub 头像',
    viewDocs: '查看文档',
  },
  project: {
    file: 'FILE //',
    language: '语言',
    stars: '星标',
    updated: '更新',
    github: 'GITHUB',
    docs: '查看文档',
    moreTitle: '还有更多实验、草稿和未命名的想法。',
    moreBody:
      '上面的项目与文档站保持一致。完整的仓库列表、Issue 和正在进行的提交，都在 GitHub。',
    moreEyebrow: 'MORE SIGNALS // GITHUB',
    moreLabel: 'OPEN SOURCE',
    repositories: '79 PUBLIC REPOSITORIES',
    snapshot: 'STAR / LANGUAGE DATA SNAPSHOT · 2026.11',
  },
  about: {
    eyebrow: 'MISSION BRIEF',
    title: '把复杂系统，拆成小而锋利的工具。',
    description:
      '我不太相信「大而全」。更喜欢找到一个足够小的切口，用合适的语言和边界把它做扎实。',
    paragraphs: [
      '我是一名在杭州写代码的工程师。日常在 Rust、TypeScript 和 LLM 工具链之间来回切换。',
      '做过字符串相似度库、NLP 工具、API 网关，也做过把飞书消息接到本地编码代理上的机器人。我关心的不只是「能不能跑」，还有边界是否清楚、失败时是否可解释、半年后还敢不敢改。',
      '这个站点是一艘小小的飞船：岩石是项目，碰撞是相遇。你可以拖拽宇航员，也可以直接查看下面的项目列表。',
    ],
    stats: [
      { value: '79', label: 'public repos' },
      { value: '1k+', label: 'stars on flagship' },
      { value: '09', label: 'mission files' },
    ],
    telemetry: 'LIVE TELEMETRY',
    online: 'ONLINE',
    nowLabel: 'NOW',
    nowText: '构建本地优先的开发者工具，和会自己写代码的代理。',
    buildingLabel: 'BUILDING',
    buildingText: 'OpenScout · Fleet · Fastcart',
    baseLabel: 'BASE',
    baseText: 'Hangzhou, China · UTC+8',
    signalLabel: 'SIGNAL',
    signalText: '开源、协议、AI 基础设施，以及奇怪但有用的工具。',
    channel: 'OPEN A CHANNEL',
  },
  work: {
    eyebrow: 'PROJECTS // DOCS',
    title: '{count} 块岩石，{count} 段项目记录。',
    description: '与文档站保持同步。每个项目都有对应文档页面，点击卡片即可进入。',
  },
  writing: {
    eyebrow: 'TRANSMISSIONS',
    title: '偶尔写点东西。',
    description:
      '工程笔记、设计取舍，以及那些不值得单独发一条推文、但值得留下来的思考。',
    all: 'ALL TRANSMISSIONS',
    logLabel: 'LOG //',
    rssEyebrow: 'SUBSCRIBE // RSS',
    rssTitle: '不想错过下一段信号？',
    rssBody: '把 RSS 丢进阅读器。没有算法，没有推送，只有新文章。',
    rssButton: 'RSS FEED',
    note: '',
  },
  contact: {
    eyebrow: 'OPEN CHANNEL // CONTACT',
    title: '有想法，或者只是想说声嗨？',
    body: '开源协作、协议设计、AI 工具链，或者你正在做一件很奇怪但很酷的事——都欢迎。最快的方式是在 GitHub 上开一个 Issue 或 Discussions。',
    github: 'GITHUB',
    rss: 'RSS',
    coordinates: 'HANGZHOU, CN / 29.8°N 120.1°E / UTC+8',
  },
  footer: {
    eyebrow: 'END OF TRANSMISSION',
    title: '保持联系，坐标不变。',
    body: '如果你也在做有意思的工具、协议或 AI 基础设施，欢迎来 GitHub 找我。',
    github: 'GITHUB',
    rss: 'RSS',
    tech: 'ASTRO + TAILWIND',
    built: 'BUILT IN ORBIT',
    back: 'BACK TO TOP ↑',
  },
};

const en: typeof zh = {
  meta: {
    title: 'LOST IN ORBIT · Personal Lab',
    description:
      'A personal lab about code, tools, and a weightless space scene. Rust, TypeScript and AI tooling.',
    imageAlt: 'LOST IN ORBIT — Personal Lab',
    skipLabel: 'Skip to content',
  },
  nav: {
    work: 'PROJECTS',
    writing: 'JOURNAL',
    about: 'ABOUT',
    github: 'GITHUB',
    theme: 'Toggle theme',
    language: '中文',
    languageLabel: 'Switch to Chinese',
    home: 'HOME',
    homeTitle: 'Back to home',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
  },
  hero: {
    line1: 'BUILDING IN',
    line2Prefix: '',
    emphasis: 'ZERO GRAVITY',
    line2Suffix: '.',
    sub: "I'm an engineer in Hangzhou, moving between Rust, TypeScript and AI tooling. I like turning complex systems into small, sharp tools.",
    primary: 'Explore projects',
    github: 'GitHub',
    focus: ['Rust', 'TypeScript', 'LLM infra', 'Developer tools'],
  },
  scene: {
    kicker: 'MISSION 01 / LOST IN ORBIT',
    system: 'SYSTEM ONLINE',
    gravity: 'GRAVITY',
    drift: 'DRIFT',
    files: 'MISSION FILES',
    scan: 'Scan next',
    bump: 'BUMP',
    bumpLabel: 'Trigger a collision now',
    complete: 'All files',
    reset: 'Reset',
    archive: 'Projects ↓',
    hint: 'Drag the astronaut · hit a beacon rock to unlock a project',
    hintMobile: 'Tap the astronaut · wait for a rock to drift closer',
    tooltipHint: 'Click to open file',
    close: 'Close project file',
    unlockedTemplate: 'Project unlocked: {name}. {tagline}',
    completeMessage: 'Mission complete. All project files unlocked.',
    astronautLabel: 'An astronaut wearing a helmet with a GitHub avatar inside the visor',
    viewDocs: 'VIEW DOCS',
  },
  project: {
    file: 'FILE //',
    language: 'LANGUAGE',
    stars: 'STARS',
    updated: 'UPDATED',
    github: 'GITHUB',
    docs: 'DOCS',
    moreTitle: 'More experiments, drafts, and unnamed ideas.',
    moreBody:
      'The projects above mirror the docs site. The full repository list, issues, and work in progress live on GitHub.',
    moreEyebrow: 'MORE SIGNALS // GITHUB',
    moreLabel: 'OPEN SOURCE',
    repositories: '79 PUBLIC REPOSITORIES',
    snapshot: 'STAR / LANGUAGE DATA SNAPSHOT · 2026.11',
  },
  about: {
    eyebrow: 'MISSION BRIEF',
    title: 'Small, sharp tools for complex systems.',
    description:
      "I don't believe in one-size-fits-all. I'd rather find a small enough seam and build it well, with the right language and boundaries.",
    paragraphs: [
      'I am an engineer in Hangzhou, moving between Rust, TypeScript and the LLM toolchain.',
      'I have built string-similarity libraries, NLP tools, API gateways, and a bot that connects Feishu to local coding agents. I care not only about whether it runs, but whether the boundaries are clear, failures are explainable, and the code is still safe to change six months later.',
      'This site is a small spaceship: rocks are projects, collisions are encounters. Drag the astronaut, or browse the project list below.',
    ],
    stats: [
      { value: '79', label: 'public repos' },
      { value: '1k+', label: 'stars on flagship' },
      { value: '09', label: 'mission files' },
    ],
    telemetry: 'LIVE TELEMETRY',
    online: 'ONLINE',
    nowLabel: 'NOW',
    nowText: 'Building local-first developer tools and agents that write code.',
    buildingLabel: 'BUILDING',
    buildingText: 'OpenScout · Fleet · Fastcart',
    baseLabel: 'BASE',
    baseText: 'Hangzhou, China · UTC+8',
    signalLabel: 'SIGNAL',
    signalText: 'Open source, protocols, AI infrastructure, and strange but useful tools.',
    channel: 'OPEN A CHANNEL',
  },
  work: {
    eyebrow: 'PROJECTS // DOCS',
    title: '{count} rocks. {count} missions.',
    description:
      'Aligned with the docs site. Every project has its own documentation page.',
  },
  writing: {
    eyebrow: 'TRANSMISSIONS',
    title: 'Occasional transmissions.',
    description:
      'Engineering notes, design trade-offs, and thoughts worth keeping beyond a single post.',
    all: 'ALL TRANSMISSIONS',
    logLabel: 'LOG //',
    rssEyebrow: 'SUBSCRIBE // RSS',
    rssTitle: 'Never miss the next signal.',
    rssBody: 'Drop the RSS feed into your reader. No algorithm, no push notifications.',
    rssButton: 'RSS FEED',
    note: 'The journal is currently available in Chinese only.',
  },
  contact: {
    eyebrow: 'OPEN CHANNEL // CONTACT',
    title: 'Have an idea, or just want to say hi?',
    body: 'Open-source collaboration, protocol design, AI tooling, or something strange and cool you are building — all welcome. The fastest way is an Issue or Discussion on GitHub.',
    github: 'GITHUB',
    rss: 'RSS',
    coordinates: 'HANGZHOU, CN / 29.8°N 120.1°E / UTC+8',
  },
  footer: {
    eyebrow: 'END OF TRANSMISSION',
    title: 'Keep in touch. Coordinates unchanged.',
    body: 'If you are building interesting tools, protocols, or AI infrastructure, come find me on GitHub.',
    github: 'GITHUB',
    rss: 'RSS',
    tech: 'ASTRO + TAILWIND',
    built: 'BUILT IN ORBIT',
    back: 'BACK TO TOP ↑',
  },
};

export const homeCopy: Record<Locale, typeof zh> = { zh, en };

export const projectCopy: Record<
  Locale,
  Record<string, { tagline: string; summary: string }>
> = {
  zh: {
    'amazon-sp-go': {
      tagline: '亚马逊 SP-API 的 Go SDK。',
      summary: '面向 Amazon Selling Partner API (SP-API) 的 Go SDK，包含类型化 API 包，自动处理 LWA、STS AssumeRole 与 SigV4 签名。',
    },
    'anyapi-go': {
      tagline: '零依赖 Go SDK，一套接口访问 AnyAPI。',
      summary: 'AnyAPI 的零依赖 Go SDK：覆盖 107 个平台、622 个 SKU 的类型化输入输出。',
    },
    'etsy-go': {
      tagline: 'Etsy Open API v3 的 Go SDK。',
      summary: '面向 Etsy Open API v3 的 Go SDK，提供类型化客户端、OAuth 2.0 PKCE 辅助与自动 token 刷新。',
    },
    edgecart: {
      tagline: '在 Cloudflare 边缘运行的电商后台与店面。',
      summary: '基于单个 Cloudflare Worker 的电商平台，集成管理后台、服务端渲染店面、插件沙箱与声明式主题。',
    },
    fastcart: {
      tagline: '独立商家也配得上一套轻量的店。',
      summary: 'Rust + React 的自托管多店电商平台，目标是轻量、可掌控，把数据和店面的控制权还给商家。',
    },
    fleet: {
      tagline: '自己掌控编码代理的控制平面。',
      summary: '自托管的编码代理控制平面，让你在自有机器上启动会话、浏览代码、审查 Git 变更并审批工具权限。',
    },
    larkline: {
      tagline: '把飞书里的消息接到本机编程 Agent。',
      summary: '单个静态 Rust 二进制，把飞书 / Lark 与 Claude Code、Codex、OpenCode、Pi 和 OMP 接入本地工作目录，并持久化运行与任务。',
    },
    logs: {
      tagline: '关于 Cloudflare、Kong Gateway 与自托管的笔记。',
      summary: 'Cloudflare、Kong Gateway、Docker、电商与自托管实践的技术笔记，包含中英文内容。',
    },
    minigateway: {
      tagline: '小，但该有的网关能力都有。',
      summary: '受 Kong 启发的轻量 LLM API 网关，负责路由、鉴权、限流和用量统计。',
    },
    openscout: {
      tagline: '本地优先的 AI 选品工作台。',
      summary: '本地优先的 AI 选品工作台，把采集、证据库、确定性引擎与可审计 Agent 放在同一台电脑上。',
    },
    'python-string-similarity': {
      tagline: '把「像不像」变成可计算的答案。',
      summary: '用 Rust 实现、面向 Python 的字符串相似度算法集合，覆盖编辑距离、Jaro-Winkler、余弦相似度等十余种度量。',
    },
  },
  en: {
    'amazon-sp-go': {
      tagline: 'Typed Go SDK for Amazon SP-API.',
      summary: 'Go SDK for the Amazon Selling Partner API (SP-API) with typed API packages and automatic LWA, STS AssumeRole, and SigV4 authentication.',
    },
    'anyapi-go': {
      tagline: 'Zero-dependency Go SDK for AnyAPI.',
      summary: 'Typed inputs and outputs for 622 SKUs across 107 platforms through one interface and one API key.',
    },
    'etsy-go': {
      tagline: 'Go SDK for the Etsy Open API v3.',
      summary: 'Typed clients, OAuth 2.0 PKCE helpers, and automatic token refresh for the Etsy Open API v3.',
    },
    edgecart: {
      tagline: 'Commerce admin and storefront on Cloudflare edge.',
      summary: 'A single-Worker commerce platform with an admin dashboard, server-rendered storefront, sandboxed plugins, and declarative themes.',
    },
    fastcart: {
      tagline: 'Independent shops deserve a light storefront.',
      summary: 'A lightweight, self-hosted, multi-store commerce platform built with Rust and React.',
    },
    fleet: {
      tagline: 'A control plane for coding agents on your machines.',
      summary: 'A self-hosted control plane for coding agents running on machines you own.',
    },
    larkline: {
      tagline: 'Bridge Feishu messages to local coding agents.',
      summary: 'One static Rust binary connecting Feishu / Lark to Claude Code, Codex, OpenCode, Pi, and OMP on local working directories with durable runs and task orchestration.',
    },
    logs: {
      tagline: 'Notes on Cloudflare, Kong Gateway, and self-hosting.',
      summary: 'Technical notes on Cloudflare, Kong Gateway, Docker, e-commerce, and self-hosting, in English and Chinese.',
    },
    minigateway: {
      tagline: 'Small, but a real gateway.',
      summary: 'A lightweight LLM API gateway inspired by Kong: routing, auth, rate limits and usage stats.',
    },
    openscout: {
      tagline: 'Local-first product research workbench.',
      summary: 'Brings collection, an evidence store, deterministic engines, and auditable agents onto one local machine.',
    },
    'python-string-similarity': {
      tagline: 'Turn similarity into a computable answer.',
      summary: 'A Rust-backed Python library of string similarity and distance measures, from edit distance to Jaro-Winkler and cosine.',
    },
  },
};

export function getHomeCopy(locale: Locale): typeof zh {
  return homeCopy[locale];
}

export function getProjectCopy(
  locale: Locale,
  slug: string,
  fallback?: { tagline: string; summary: string },
): { tagline: string; summary: string } {
  return projectCopy[locale][slug] ?? projectCopy.zh[slug] ?? fallback ?? { tagline: slug, summary: '' };
}
