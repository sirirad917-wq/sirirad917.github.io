import type { Lang } from "./i18n";

type ResearchEntry = {
  summary: Record<Lang, string[]>;
  sources: Array<{
    label: string;
    url: string;
  }>;
};

const officialGuide = {
  label: "Kuro Games Official Guide",
  url: "https://wuwaguide.kurogames.com/"
};

const officialPatch26 = {
  label: "Official Version 2.6 Patch Notes",
  url: "https://wutheringwaves.kurogames.com/en/main/news/detail/3194"
};

const research: Record<string, ResearchEntry> = {
  verina: {
    summary: {
      en: [
        "2.6 cross-check: Verina remains a low-field universal sustain; no new 2.6 Sonata set changes her default recommendation.",
        "Guide consensus still favors Rejuvenating Glow, Bell-Borne Geochelone, Healing Bonus, Energy Regen, and ATK% scaling.",
        "Variation is the comfort pick for Concerto flow, while Jinzhou Keeper is worth mentioning for buff-oriented accounts."
      ],
      zh: [
        "2.6 交叉校对：维里奈仍是低站场泛用生存位，2.6 新套装没有改变她的默认推荐。",
        "主流攻略共识仍是隐世回光、鸣钟之龟、治疗加成、共鸣效率和攻击百分比。",
        "奇幻变奏偏循环手感，今州守望则适合想补队伍增益的账号单独备注。"
      ]
    },
    sources: [
      officialGuide,
      officialPatch26,
      { label: "WutheringLab Verina Build", url: "https://wutheringlab.com/character/verina-build/" },
      { label: "Prydwen Verina Build", url: "https://www.prydwen.gg/wuthering-waves/characters/verina" }
    ]
  },
  jiyan: {
    summary: {
      en: [
        "2.6 cross-check: Jiyan's standard build is still Sierra Gale with Verdant Summit; Law of Harmony and Crown of Valor do not replace it.",
        "External guides keep flagging Heavy Attack synergy, which is why Mortefi remains his clearest support partner.",
        "Energy Regen is not the main damage stat, but a small amount is worth listing because low ER is what makes rotations feel rough."
      ],
      zh: [
        "2.6 交叉校对：忌炎常规方案仍是啸谷长风 + 苍鳞千嶂，Law of Harmony / Crown of Valor 不替代他的常规配装。",
        "外部攻略持续强调重击收益，因此莫特斐依然是最直接的辅助搭档。",
        "共鸣效率不是主要伤害词条，但低共鸣效率会让大招窗口卡手，所以页面需要单独提醒。"
      ]
    },
    sources: [
      officialGuide,
      officialPatch26,
      { label: "WutheringLab Jiyan Build", url: "https://wutheringlab.com/character/jiyan-build/" },
      { label: "Prydwen Jiyan Build", url: "https://www.prydwen.gg/wuthering-waves/characters/jiyan" },
      { label: "Game8 Jiyan Build", url: "https://game8.co/games/Wuthering-Waves/archives/454216" }
    ]
  },
  jinhsi: {
    summary: {
      en: [
        "2.6 cross-check: Jinhsi remains a high-value Spectro burst DPS with Celestial Light and Jue as the main build direction.",
        "Coordinated-attack teammates are the practical build gate because they help feed Incandescence for her enhanced skill window.",
        "Cost 3 Spectro DMG plus ATK% is slightly favored with signature weapon, but better sub-stats can still justify double Spectro."
      ],
      zh: [
        "2.6 交叉校对：今汐仍是高价值衍射爆发主C，核心方向是浮星祛暗与角。",
        "协同攻击队友是实战关键，因为他们决定韶光层数与强化技能窗口是否顺畅。",
        "专武体系下 3 费衍射伤害 + 攻击百分比略稳；如果副词条更好，双衍射仍然可用。"
      ]
    },
    sources: [
      officialGuide,
      officialPatch26,
      { label: "WutheringLab Jinhsi Build", url: "https://wutheringlab.com/character/jinhsi-build/" },
      { label: "Prydwen Jinhsi Build", url: "https://www.prydwen.gg/wuthering-waves/characters/jinhsi" }
    ]
  },
  changli: {
    summary: {
      en: [
        "2.6 cross-check: Changli is still best explained as a Fusion dual-DPS or quickswap unit, not a simple hypercarry.",
        "Molten Rift remains the default personal DPS set; Moonlit Clouds should be framed as a support route for specific dual-DPS teams.",
        "External guides commonly describe her higher-ceiling routes as mechanically demanding, so the page should keep a readable baseline."
      ],
      zh: [
        "2.6 交叉校对：长离更适合解释成热熔双C/速切角色，而不是单纯站场大主C。",
        "熔山裂谷仍是默认输出套装；轻云出月要写成特定双C队伍里的辅助路线。",
        "外部攻略普遍认为她的高上限路线操作要求更高，所以页面需要保留易懂的基础循环。"
      ]
    },
    sources: [
      officialGuide,
      officialPatch26,
      { label: "WutheringLab Changli Build", url: "https://wutheringlab.com/character/changli-build/" },
      { label: "Prydwen Changli Build", url: "https://www.prydwen.gg/wuthering-waves/characters/changli" }
    ]
  },
  shorekeeper: {
    summary: {
      en: [
        "2.6 cross-check: Shorekeeper had major rerun interest in 2.6 and remains a premium sustain for crit-scaling teams.",
        "The most important practical breakpoint is 250% displayed Energy Regen for her crit support ceiling.",
        "Rejuvenating Glow, Fallacy of No Return, Stellar Symphony, and Variation remain the cleanest recommendation stack."
      ],
      zh: [
        "2.6 交叉校对：守岸人在 2.6 有复刻需求，仍是暴击收益队伍的高价值生存辅助。",
        "最重要的实战阈值是面板 250% 共鸣效率，它直接关系到暴击辅助上限。",
        "隐世回光、无归的谬误、星序协响与奇幻变奏仍是最清晰的推荐组合。"
      ]
    },
    sources: [
      officialGuide,
      officialPatch26,
      { label: "WutheringLab Shorekeeper Build", url: "https://wutheringlab.com/character/shorekeeper-build/" },
      { label: "Game8 Shorekeeper Build", url: "https://game8.co/games/Wuthering-Waves/archives/463667" }
    ]
  },
  mortefi: {
    summary: {
      en: [
        "2.6 cross-check: Mortefi is still a budget-friendly off-field Fusion support rather than a universal meta slot.",
        "His value is clearest in Heavy Attack windows, especially with Jiyan, because his coordinated attacks and Outro match that damage profile.",
        "Moonlit Clouds, Impermanence Heron, Static Mist, Cadenza, and about 160% Energy Regen are the core editorial recommendations."
      ],
      zh: [
        "2.6 交叉校对：莫特斐仍是平民友好的后台热熔辅助，而不是所有队伍都必带的泛用位。",
        "他的价值最集中在重击窗口，尤其适合忌炎，因为协同攻击和延奏都贴合该输出类型。",
        "轻云出月、无常凶鹭、停驻之烟、华彩乐段与约 160% 共鸣效率是页面核心推荐。"
      ]
    },
    sources: [
      officialGuide,
      officialPatch26,
      { label: "WutheringLab Mortefi Build", url: "https://wutheringlab.com/character/mortefi-build/" },
      { label: "Prydwen Mortefi Build", url: "https://www.prydwen.gg/wuthering-waves/characters/mortefi" },
      { label: "Game8 Mortefi Build", url: "https://game8.co/games/Wuthering-Waves/archives/454222" }
    ]
  }
};

export function getCharacterResearch(slug: string, lang: Lang) {
  const entry = research[slug];
  if (!entry) {
    return {
      summary: [],
      sources: [officialGuide, officialPatch26]
    };
  }

  return {
    summary: entry.summary[lang],
    sources: entry.sources
  };
}
