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

const research: Record<string, ResearchEntry> = {
  verina: {
    summary: {
      en: [
        "Cross-source consensus treats Verina as a low-field universal sustain and amplifier.",
        "Prioritize rotation comfort first: Energy Regen and healing uptime matter more than personal damage.",
        "Use her as the benchmark support page template before writing niche support guides."
      ],
      zh: [
        "多来源共识：维里奈是低站场、泛用治疗与增益位。",
        "优先保证循环手感，共鸣效率和治疗覆盖比个人伤害更重要。",
        "可以把她当成治疗/辅助角色页的模板，再扩展到其他辅助。"
      ]
    },
    sources: [
      officialGuide,
      { label: "Prydwen Verina Build", url: "https://www.prydwen.gg/wuthering-waves/characters/verina" },
      { label: "WutheringLab Verina Build", url: "https://wutheringlab.com/character/verina-build/" }
    ]
  },
  jiyan: {
    summary: {
      en: [
        "Most guides frame Jiyan as a burst-window Aero carry whose meaningful damage is tied to Liberation uptime.",
        "Heavy Attack synergy is the reason Mortefi remains one of his most common partners.",
        "Energy Regen targets should be tested per team; too little ER makes his rotation feel clunky."
      ],
      zh: [
        "多来源把忌炎定位为围绕共鸣解放爆发窗口输出的气动主C。",
        "莫特斐常见绑定忌炎，核心原因是重击伤害相关增益与协同输出。",
        "共鸣效率需要按具体队伍实测；太低会让大招循环明显卡手。"
      ]
    },
    sources: [
      officialGuide,
      { label: "Prydwen Jiyan Build", url: "https://www.prydwen.gg/wuthering-waves/characters/jiyan" },
      { label: "WutheringLab Jiyan Build", url: "https://wutheringlab.com/character/jiyan-build/" },
      { label: "Game8 Jiyan Build", url: "https://game8.co/games/Wuthering-Waves/archives/454216" }
    ]
  },
  jinhsi: {
    summary: {
      en: [
        "Jinhsi guide sources emphasize Forte stack management and coordinated-attack teammates.",
        "Her damage is concentrated in large Spectro burst windows, so overkill and wave pacing matter.",
        "Team recommendations should separate easy standard setups from optimized quickswap variants."
      ],
      zh: [
        "今汐攻略的重点通常是共鸣回路层数管理，以及能提供协同攻击的队友。",
        "她的伤害集中在高爆发衍射窗口，容易受转波和溢出伤害影响。",
        "配队建议最好拆成易用标准队和高上限速切队。"
      ]
    },
    sources: [
      officialGuide,
      { label: "Prydwen Jinhsi Build", url: "https://www.prydwen.gg/wuthering-waves/characters/jinhsi" },
      { label: "WutheringLab Jinhsi Build", url: "https://wutheringlab.com/character/jinhsi-build/" }
    ]
  },
  changli: {
    summary: {
      en: [
        "Changli is commonly discussed as a Fusion damage dealer with strong quickswap and dual-DPS value.",
        "Several guides warn that advanced swap-cancel routes are mechanically intensive.",
        "The page should separate casual rotation advice from high-ceiling optimization notes."
      ],
      zh: [
        "长离常被定位为热熔输出/速切核心，适合双C或速切体系。",
        "多篇攻略都会提醒：高阶换人取消路线操作强度较高。",
        "页面应拆开写普通玩家循环和高上限进阶技巧，避免新手被复杂手法劝退。"
      ]
    },
    sources: [
      officialGuide,
      { label: "Prydwen Changli Build", url: "https://www.prydwen.gg/wuthering-waves/characters/changli" },
      { label: "WutheringLab Changli Build", url: "https://wutheringlab.com/character/changli-build/" }
    ]
  },
  shorekeeper: {
    summary: {
      en: [
        "Shorekeeper is consistently described as a premium sustain/support with teamwide buffs.",
        "Energy Regen requirements and Liberation uptime are the main practical build checks.",
        "She deserves separate notes for general support use and optimized crit-buff rotations."
      ],
      zh: [
        "守岸人普遍被视为高价值生存/辅助位，核心卖点是全队增益和治疗。",
        "实战配装重点是共鸣效率需求，以及共鸣解放覆盖率。",
        "建议分开写泛用辅助玩法和追求暴击增益覆盖的优化循环。"
      ]
    },
    sources: [
      officialGuide,
      { label: "WutheringLab Shorekeeper Build", url: "https://wutheringlab.com/character/shorekeeper-build/" },
      { label: "Game8 Shorekeeper Build", url: "https://game8.co/games/Wuthering-Waves/archives/463667" }
    ]
  },
  mortefi: {
    summary: {
      en: [
        "Mortefi is mainly valued for off-field coordinated attacks and Heavy Attack support.",
        "He is repeatedly recommended with Jiyan because his Outro helps heavy-attack-focused damage windows.",
        "His page should be written as both a budget sub-DPS guide and a Jiyan support module."
      ],
      zh: [
        "莫特斐的核心价值是后台协同攻击和重击相关辅助能力。",
        "他常和忌炎一起出现，原因是延奏对重击输出窗口的帮助。",
        "页面应同时面向平民后台副C，以及忌炎队专属组件来写。"
      ]
    },
    sources: [
      officialGuide,
      { label: "Prydwen Mortefi Build", url: "https://www.prydwen.gg/wuthering-waves/characters/mortefi" },
      { label: "WutheringLab Mortefi Build", url: "https://wutheringlab.com/character/mortefi-build/" },
      { label: "Game8 Mortefi Build", url: "https://game8.co/games/Wuthering-Waves/archives/454222" }
    ]
  }
};

export function getCharacterResearch(slug: string, lang: Lang) {
  const entry = research[slug];
  if (!entry) {
    return {
      summary: [],
      sources: [officialGuide]
    };
  }

  return {
    summary: entry.summary[lang],
    sources: entry.sources
  };
}
