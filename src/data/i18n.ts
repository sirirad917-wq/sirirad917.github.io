export type Lang = "en" | "zh";

export const siteMeta = {
  url: "https://your-domain.example",
  lastUpdated: "2026-06-26",
  author: {
    en: "Waveplate Lab Editorial",
    zh: "Waveplate Lab 编辑部"
  },
  currentPatch: {
    en: "Editorial starter build",
    zh: "编辑部起步模板"
  }
};

export const locales = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    name: "Waveplate Lab",
    brandSmall: "Unofficial strategy desk",
    tagline: "Wuthering Waves builds, teams, farming routes, and patch planning.",
    disclaimer:
      "Waveplate Lab is an unofficial fan strategy site and is not affiliated with Kuro Games.",
    navLabel: "Primary navigation",
    footerLabel: "Footer navigation",
    languageLabel: "Language",
    nav: [
      { href: "/", label: "Dashboard" },
      { href: "/characters/", label: "Characters" },
      { href: "/version/", label: "Version" },
      { href: "/codes/", label: "Codes" },
      { href: "/about/", label: "About" }
    ],
    footer: {
      privacy: "Privacy",
      about: "About",
      sitemap: "Sitemap"
    },
    home: {
      metaTitle: "Wuthering Waves Builds and Patch Planner",
      updated: "Updated",
      heroTitle: "Wuthering Waves Builds",
      heroLead:
        "Fast character builds, team notes, redeem-code tracking, and version checklists for an unofficial fan strategy site.",
      browseBuilds: "Browse builds",
      patchChecklist: "Patch checklist",
      quickActionsLabel: "Popular sections",
      imageAlt: "Original command-board artwork with waveforms and guide panels",
      metricsLabel: "Site status",
      starterPages: "starter build pages",
      corePages: "core pages to verify first",
      queuedIdeas: "content ideas queued",
      priorityEyebrow: "Priority pages",
      priorityTitle: "Builds to finish before launch",
      weaponLabel: "Weapon",
      setLabel: "Set",
      editorialEyebrow: "Editorial queue",
      editorialTitle: "Content that can earn repeat visits"
    },
    characters: {
      metaTitle: "Character Builds",
      metaDescription:
        "Wuthering Waves character build templates with weapons, echo sets, stat priorities, teams, and update status.",
      eyebrow: "Character database",
      title: "Character Builds",
      lead: "Filter the starter database, then replace draft recommendations with current-patch testing before publishing.",
      filtersLabel: "Character filters",
      searchLabel: "Search",
      searchPlaceholder: "Name, role, weapon, element",
      elementFiltersLabel: "Element filters",
      all: "All",
      tableLabel: "Character build table",
      columns: ["Name", "Role", "Element", "Weapon", "Echo Set", "Status"]
    },
    guide: {
      buildSuffix: "Build",
      metaSuffix: "Build, Weapons, Echoes, and Teams",
      metaDescription: "guide with weapon options, echo stats, team ideas, and update status for Wuthering Waves.",
      updated: "Updated",
      star: "star",
      bestWeapon: "Best Weapon",
      echoSet: "Echo Set",
      priority: "Priority",
      recommendedStats: "Recommended Stats",
      mainStats: "Main stats",
      subStats: "Sub stats",
      weaponOptions: "Weapon Options",
      skillPriority: "Skill Priority",
      teamIdeas: "Team Ideas",
      editorialNotes: "Editorial Notes"
    },
    version: {
      metaTitle: "Version Checklist",
      metaDescription:
        "A Wuthering Waves patch-update checklist for keeping guide pages accurate, indexable, and monetization-ready.",
      title: "Version Checklist",
      lead: "Use this page as the publishing control room every time a new banner, event, weapon, or echo set goes live."
    },
    codes: {
      metaTitle: "Redeem Codes",
      metaDescription: "A Wuthering Waves redeem-code tracker template with verification status and last-checked dates.",
      eyebrow: "Redeem tracker",
      title: "Wuthering Waves Codes",
      lead: "Publish only codes you personally verify from official channels, then mark expired codes quickly.",
      columns: ["Code", "Reward", "Status", "Checked"]
    },
    about: {
      metaTitle: "About",
      metaDescription: "About this unofficial Wuthering Waves strategy site, editorial standards, and fan-site disclaimer.",
      eyebrow: "About",
      editorialTitle: "Editorial Standard",
      editorialBody:
        "Each guide should show the patch date, the build recommendation, the alternatives, and the reason behind the choice. Draft rows in this starter project are placeholders until you verify them in-game.",
      contactTitle: "Contact",
      contactBody:
        "Add your contact email here before applying for advertising networks. Ad reviewers expect a real way to reach the site owner."
    },
    privacy: {
      metaTitle: "Privacy Policy",
      metaDescription: "Privacy policy template for an advertising-supported Wuthering Waves guide site.",
      eyebrow: "Privacy",
      title: "Privacy Policy",
      lead: "Update this template with your legal name, contact email, analytics tools, and advertising partners before launch.",
      collectTitle: "Information We Collect",
      collectBody:
        "This site may collect basic analytics information such as pages viewed, device type, referring pages, and approximate region.",
      adsTitle: "Advertising",
      adsBody:
        "If advertising is enabled, third-party vendors may use cookies or similar technologies to serve and measure ads. Add your Google AdSense publisher details and consent-management setup before applying for ads.",
      contactTitle: "Contact",
      contactBody: "Replace this sentence with your contact email."
    }
  },
  zh: {
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
    name: "Waveplate Lab",
    brandSmall: "非官方鸣潮攻略站",
    tagline: "鸣潮角色配装、队伍、材料刷取与版本规划。",
    disclaimer: "Waveplate Lab 是非官方粉丝攻略站，与库洛游戏没有从属、合作或授权关系。",
    navLabel: "主导航",
    footerLabel: "页脚导航",
    languageLabel: "语言",
    nav: [
      { href: "/", label: "首页" },
      { href: "/characters/", label: "角色" },
      { href: "/version/", label: "版本" },
      { href: "/codes/", label: "兑换码" },
      { href: "/about/", label: "关于" }
    ],
    footer: {
      privacy: "隐私",
      about: "关于",
      sitemap: "站点地图"
    },
    home: {
      metaTitle: "鸣潮角色攻略与版本规划",
      updated: "更新于",
      heroTitle: "鸣潮角色攻略与配装",
      heroLead: "快速查看角色配装、队伍思路、兑换码追踪和版本更新清单，适合长期运营的非官方攻略站。",
      browseBuilds: "查看角色配装",
      patchChecklist: "版本检查清单",
      quickActionsLabel: "常用入口",
      imageAlt: "原创攻略站指挥台插图，包含波形和资料面板",
      metricsLabel: "站点状态",
      starterPages: "个起步角色页面",
      corePages: "个优先校对页面",
      queuedIdeas: "个内容选题",
      priorityEyebrow: "优先页面",
      priorityTitle: "上线前先完成这些配装",
      weaponLabel: "武器",
      setLabel: "套装",
      editorialEyebrow: "编辑队列",
      editorialTitle: "更适合积累回访的内容"
    },
    characters: {
      metaTitle: "角色配装",
      metaDescription: "鸣潮角色配装模板，包含武器、声骸套装、词条优先级、队伍思路和更新状态。",
      eyebrow: "角色数据库",
      title: "角色配装",
      lead: "先用筛选器查看起步数据库；正式发布前，请把草稿推荐替换成当前版本实测结论。",
      filtersLabel: "角色筛选",
      searchLabel: "搜索",
      searchPlaceholder: "角色名、定位、武器、属性",
      elementFiltersLabel: "属性筛选",
      all: "全部",
      tableLabel: "角色配装表",
      columns: ["角色", "定位", "属性", "武器", "声骸套装", "状态"]
    },
    guide: {
      buildSuffix: "配装攻略",
      metaSuffix: "配装、武器、声骸与队伍",
      metaDescription: "鸣潮攻略，包含武器选择、声骸词条、队伍思路和更新状态。",
      updated: "更新",
      star: "星",
      bestWeapon: "最佳武器",
      echoSet: "声骸套装",
      priority: "优先级",
      recommendedStats: "推荐词条",
      mainStats: "主词条",
      subStats: "副词条",
      weaponOptions: "武器选择",
      skillPriority: "技能优先级",
      teamIdeas: "队伍思路",
      editorialNotes: "编辑备注"
    },
    version: {
      metaTitle: "版本检查清单",
      metaDescription: "鸣潮攻略站版本更新清单，用来保持页面准确、可收录，并为广告变现做好准备。",
      title: "版本检查清单",
      lead: "每次新卡池、新活动、新武器或新声骸上线时，用这个页面检查需要更新的内容。"
    },
    codes: {
      metaTitle: "兑换码",
      metaDescription: "鸣潮兑换码追踪模板，包含验证状态和最后检查日期。",
      eyebrow: "兑换码追踪",
      title: "鸣潮兑换码",
      lead: "只发布你从官方渠道亲自核验过的兑换码；过期后尽快标记，别让用户浪费时间。",
      columns: ["兑换码", "奖励", "状态", "检查日期"]
    },
    about: {
      metaTitle: "关于",
      metaDescription: "关于这个非官方鸣潮攻略站、编辑标准和粉丝站免责声明。",
      eyebrow: "关于",
      editorialTitle: "编辑标准",
      editorialBody:
        "每篇攻略都应该标明版本日期、推荐配装、替代方案和推荐理由。本起步项目中的草稿行只是占位内容，正式发布前需要你在游戏内验证。",
      contactTitle: "联系方式",
      contactBody: "申请广告平台前，请在这里补充你的联系邮箱。广告审核通常会检查站长是否可联系。"
    },
    privacy: {
      metaTitle: "隐私政策",
      metaDescription: "面向广告变现的鸣潮攻略站隐私政策模板。",
      eyebrow: "隐私",
      title: "隐私政策",
      lead: "上线前请把这里替换成你的真实主体、联系邮箱、统计工具和广告合作方信息。",
      collectTitle: "我们收集的信息",
      collectBody: "本站可能收集基础统计信息，例如访问页面、设备类型、来源页面和大致地区。",
      adsTitle: "广告",
      adsBody:
        "启用广告后，第三方广告服务商可能使用 Cookie 或类似技术投放和衡量广告。申请广告前，请补充 Google AdSense 发布商信息和同意管理设置。",
      contactTitle: "联系方式",
      contactBody: "请把这句话替换成你的联系邮箱。"
    }
  }
} as const;

export function getLocale(lang: Lang) {
  return locales[lang];
}

export function withLocalePath(lang: Lang, path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const trailing = normalized.endsWith("/") || normalized.includes(".") ? normalized : `${normalized}/`;
  if (lang === "en") {
    return trailing;
  }
  return trailing === "/" ? "/zh/" : `/zh${trailing}`;
}

export function getAlternatePath(pathname: string, targetLang: Lang) {
  const withTrailing = pathname.endsWith("/") || pathname.includes(".") ? pathname : `${pathname}/`;
  const basePath = withTrailing === "/zh/" ? "/" : withTrailing.replace(/^\/zh(?=\/)/, "");
  return withLocalePath(targetLang, basePath);
}

export function getNavItems(lang: Lang) {
  return getLocale(lang).nav.map((item) => ({
    href: withLocalePath(lang, item.href),
    label: item.label
  }));
}

export function isActivePath(pathname: string, href: string) {
  if (href === "/" || href === "/zh/") {
    return pathname === href;
  }
  return pathname.startsWith(href);
}

export const contentQueueByLang = {
  en: [
    {
      title: "Best beginner teams",
      intent: "New-player search traffic",
      priority: "High"
    },
    {
      title: "Daily and weekly farming checklist",
      intent: "Repeat visits",
      priority: "High"
    },
    {
      title: "Material planner",
      intent: "Bookmarkable tool",
      priority: "Medium"
    },
    {
      title: "Echo sub-stat glossary",
      intent: "Internal links for build pages",
      priority: "Medium"
    }
  ],
  zh: [
    {
      title: "新手开荒队伍推荐",
      intent: "承接新玩家搜索流量",
      priority: "高"
    },
    {
      title: "每日与每周刷取清单",
      intent: "提高回访和收藏",
      priority: "高"
    },
    {
      title: "养成材料计算器",
      intent: "适合做工具页和外链入口",
      priority: "中"
    },
    {
      title: "声骸副词条词典",
      intent: "给所有配装页做内部链接",
      priority: "中"
    }
  ]
} as const;

export const versionTasksByLang = {
  en: [
    "Verify active redeem codes from official channels",
    "Update character build pages touched by balance, new weapons, or new echo sets",
    "Publish one farming route page for each new ascension material",
    "Refresh title tags and summaries for pages with search impressions",
    "Add screenshots captured from your own account where they clarify a mechanic"
  ],
  zh: [
    "从官方渠道核验当前可用兑换码",
    "更新受平衡调整、新武器或新声骸套装影响的角色配装页",
    "为每个新增突破材料发布至少一篇刷取路线",
    "根据搜索展现数据刷新标题和摘要",
    "在机制讲解处加入自己账号截取的游戏截图"
  ]
} as const;

export const redeemCodesByLang = {
  en: [
    {
      code: "ADD_VERIFIED_CODE",
      reward: "Replace this row with a currently verified official code.",
      status: "Needs verification",
      checkedAt: "2026-06-26"
    }
  ],
  zh: [
    {
      code: "ADD_VERIFIED_CODE",
      reward: "把这一行替换成你从官方渠道核验过的当前兑换码。",
      status: "Needs verification",
      checkedAt: "2026-06-26"
    }
  ]
} as const;

export function getContentQueue(lang: Lang) {
  return contentQueueByLang[lang];
}

export function getVersionTasks(lang: Lang) {
  return versionTasksByLang[lang];
}

export function getRedeemCodes(lang: Lang) {
  return redeemCodesByLang[lang];
}

export function formatStatus(status: "Draft" | "Verified" | "Active" | "Expired" | "Needs verification", lang: Lang) {
  const labels = {
    en: {
      Draft: "Draft",
      Verified: "Verified",
      Active: "Active",
      Expired: "Expired",
      "Needs verification": "Needs verification"
    },
    zh: {
      Draft: "草稿",
      Verified: "已验证",
      Active: "可用",
      Expired: "已过期",
      "Needs verification": "待核验"
    }
  } as const;

  return labels[lang][status];
}

export function formatPriority(priority: "Core" | "Situational" | "Budget", lang: Lang) {
  const labels = {
    en: {
      Core: "Core",
      Situational: "Situational",
      Budget: "Budget"
    },
    zh: {
      Core: "核心",
      Situational: "情境",
      Budget: "平民"
    }
  } as const;

  return labels[lang][priority];
}
