import type { Lang } from "./i18n";

type PatchGuide = {
  patch: string;
  reviewedAt: string;
  title: Record<Lang, string>;
  verdict: Record<Lang, string>;
  changes: Record<Lang, string[]>;
  checkpoints: Record<Lang, Array<{ label: string; value: string }>>;
};

const patchGuides: Record<string, PatchGuide> = {
  verina: {
    patch: "2.6",
    reviewedAt: "2026-06-27",
    title: {
      en: "2.6 support check",
      zh: "2.6 辅助位校对"
    },
    verdict: {
      en: "Still a universal low-field sustain. Shorekeeper has a higher crit-buff ceiling, but Verina remains the easier plug-in healer for most accounts.",
      zh: "仍然是泛用低站场治疗位。守岸人的暴击增益上限更高，但维里奈依旧是大多数账号最容易塞进队伍的治疗/增益位。"
    },
    changes: {
      en: [
        "Keep Rejuvenating Glow as the default set; prioritize fast Concerto and stable healing over personal damage.",
        "Variation remains the comfort weapon for rotations, while Jinzhou Keeper is worth noting for ATK/HP buff value.",
        "Use her as the default sustain when Shorekeeper is assigned to another endgame team."
      ],
      zh: [
        "默认仍用隐世回光，优先保证协奏获取和治疗覆盖，不把个人伤害当主要目标。",
        "奇幻变奏继续作为手感优先武器；今州守望可作为偏增益向选择单独备注。",
        "深塔/危行任务需要两队时，如果守岸人给另一队，维里奈仍是最稳的泛用生存位。"
      ]
    },
    checkpoints: {
      en: [
        { label: "Echo set", value: "Rejuvenating Glow x5" },
        { label: "Main echo", value: "Bell-Borne Geochelone" },
        { label: "ER target", value: "Enough to refresh Liberation smoothly" },
        { label: "Best use", value: "Any carry that wants low support field time" }
      ],
      zh: [
        { label: "声骸套装", value: "隐世回光 5 件" },
        { label: "主声骸", value: "鸣钟之龟" },
        { label: "共鸣效率", value: "以循环不卡手为准" },
        { label: "适配队伍", value: "需要低站场治疗的任意主C队" }
      ]
    }
  },
  jiyan: {
    patch: "2.6",
    reviewedAt: "2026-06-27",
    title: {
      en: "2.6 heavy-attack carry check",
      zh: "2.6 重击主C校对"
    },
    verdict: {
      en: "Jiyan remains a straightforward Aero burst-window carry. No 2.6 Sonata set replaces Sierra Gale for his standard build.",
      zh: "忌炎仍是围绕共鸣解放窗口输出的气动重击主C。2.6 新套装没有替代他的常规啸谷长风配装。"
    },
    changes: {
      en: [
        "Keep Sierra Gale x5 and Verdant Summit as the primary recommendation.",
        "Mortefi remains the most direct partner because of Heavy Attack support and coordinated damage.",
        "Add a small Energy Regen note; external guides commonly flag low ER as the main cause of clunky rotations."
      ],
      zh: [
        "继续推荐啸谷长风 5 件与苍鳞千嶂作为核心方案。",
        "莫特斐仍是最直接队友，原因是重击增益和后台协同输出都贴合忌炎窗口。",
        "补充共鸣效率提醒；低共鸣效率会明显影响大招循环手感。"
      ]
    },
    checkpoints: {
      en: [
        { label: "Echo set", value: "Sierra Gale x5" },
        { label: "Main echo", value: "Nightmare: Feilian Beringal" },
        { label: "ER target", value: "About 15% extra ER if rotation stalls" },
        { label: "Core team", value: "Jiyan + Mortefi + Verina/Shorekeeper" }
      ],
      zh: [
        { label: "声骸套装", value: "啸谷长风 5 件" },
        { label: "主声骸", value: "梦魇：飞廉之猩" },
        { label: "共鸣效率", value: "循环卡手时补约 15%" },
        { label: "核心队伍", value: "忌炎 + 莫特斐 + 维里奈/守岸人" }
      ]
    }
  },
  jinhsi: {
    patch: "2.6",
    reviewedAt: "2026-06-27",
    title: {
      en: "2.6 burst DPS check",
      zh: "2.6 爆发主C校对"
    },
    verdict: {
      en: "Jinhsi remains a high-value Spectro burst DPS. The key update is to make coordinated-attack teammates and Energy Regen targets more explicit.",
      zh: "今汐仍是高价值衍射爆发主C。页面重点应把协同攻击队友和共鸣效率阈值写得更明确。"
    },
    changes: {
      en: [
        "Keep Celestial Light x5 and Jué as the primary echo setup.",
        "For Cost 3 echoes, Spectro DMG + ATK% is slightly favored with signature weapon; double Spectro remains fine if substats are better.",
        "Highlight coordinated-attack partners such as Zhezhi, Yinlin, Mortefi, or Yuanwu to feed Incandescence."
      ],
      zh: [
        "继续推荐浮星祛暗 5 件与角作为核心声骸方案。",
        "3 费主词条在专武体系下可写衍射伤害 + 攻击百分比；副词条更好时双衍射仍可用。",
        "配队应突出折枝、吟霖、莫特斐、渊武这类能帮助叠韶光的协同攻击角色。"
      ]
    },
    checkpoints: {
      en: [
        { label: "Echo set", value: "Celestial Light x5" },
        { label: "Main echo", value: "Jué" },
        { label: "ER target", value: "Around 30% if Liberation timing feels late" },
        { label: "Core team", value: "Jinhsi + Zhezhi/Yuanwu/Mortefi + Shorekeeper/Verina" }
      ],
      zh: [
        { label: "声骸套装", value: "浮星祛暗 5 件" },
        { label: "主声骸", value: "角" },
        { label: "共鸣效率", value: "大招衔接慢时补约 30%" },
        { label: "核心队伍", value: "今汐 + 折枝/渊武/莫特斐 + 守岸人/维里奈" }
      ]
    }
  },
  changli: {
    patch: "2.6",
    reviewedAt: "2026-06-27",
    title: {
      en: "2.6 quickswap DPS check",
      zh: "2.6 速切副C校对"
    },
    verdict: {
      en: "Changli still works best as a Fusion damage dealer that can support dual-DPS or quickswap teams. Her build should separate DPS Molten Rift from support Moonlit Clouds.",
      zh: "长离依旧适合作为热熔输出/速切副C。页面需要把输出向熔山裂谷和辅助向轻云出月两套思路分开写。"
    },
    changes: {
      en: [
        "Molten Rift x5 remains the DPS default; Moonlit Clouds is a higher-cost support option for Jinhsi or Encore shells.",
        "Cost 3 Fusion DMG + ATK% is a clean default with signature weapon; double Fusion is acceptable without signature.",
        "Add an Energy Regen target around 20% before chasing deeper offensive rolls."
      ],
      zh: [
        "输出默认继续用熔山裂谷 5 件；轻云出月可作为服务今汐或安可体系的高成本辅助方案。",
        "专武体系下 3 费可写热熔伤害 + 攻击百分比；无专武时双热熔仍是稳妥选项。",
        "先补约 20% 共鸣效率，再继续追暴击和技能伤害词条。"
      ]
    },
    checkpoints: {
      en: [
        { label: "DPS set", value: "Molten Rift x5" },
        { label: "Support set", value: "Moonlit Clouds x5" },
        { label: "ER target", value: "Around 20%" },
        { label: "Core team", value: "Encore/Jinhsi/Chixia + Changli + sustain" }
      ],
      zh: [
        { label: "输出套装", value: "熔山裂谷 5 件" },
        { label: "辅助套装", value: "轻云出月 5 件" },
        { label: "共鸣效率", value: "约 20%" },
        { label: "核心队伍", value: "安可/今汐/炽霞 + 长离 + 生存位" }
      ]
    }
  },
  shorekeeper: {
    patch: "2.6",
    reviewedAt: "2026-06-27",
    title: {
      en: "2.6 premium support check",
      zh: "2.6 高价值辅助校对"
    },
    verdict: {
      en: "Shorekeeper was rerun in 2.6 and remains a premium sustain for crit-scaling teams. Her page should lead with the 250% Energy Regen breakpoint.",
      zh: "守岸人在 2.6 复刻，仍是暴击收益队伍的高价值生存/辅助位。页面应把 250% 共鸣效率阈值放在最前面。"
    },
    changes: {
      en: [
        "Keep Rejuvenating Glow x5 with Fallacy of No Return as the main echo.",
        "Prioritize reaching 250% displayed Energy Regen before flex stats.",
        "Stellar Symphony remains the signature pick; Variation is the practical fallback."
      ],
      zh: [
        "继续推荐隐世回光 5 件，主声骸使用无归的谬误。",
        "先保证面板 250% 共鸣效率，再考虑治疗、生命或暴击伤害等弹性词条。",
        "星序协响是专武首选；没有专武时奇幻变奏仍是实用过渡。"
      ]
    },
    checkpoints: {
      en: [
        { label: "Echo set", value: "Rejuvenating Glow x5" },
        { label: "Main echo", value: "Fallacy of No Return" },
        { label: "ER target", value: "250% displayed ER" },
        { label: "Core team", value: "Jinhsi/Zhezhi or Xiangli Yao/Yinlin shells" }
      ],
      zh: [
        { label: "声骸套装", value: "隐世回光 5 件" },
        { label: "主声骸", value: "无归的谬误" },
        { label: "共鸣效率", value: "面板 250%" },
        { label: "核心队伍", value: "今汐/折枝或相里要/吟霖体系" }
      ]
    }
  },
  mortefi: {
    patch: "2.6",
    reviewedAt: "2026-06-27",
    title: {
      en: "2.6 off-field support check",
      zh: "2.6 后台副C校对"
    },
    verdict: {
      en: "Mortefi stays a budget-friendly off-field Fusion unit, mostly valued for Jiyan and other Heavy Attack windows rather than universal meta use.",
      zh: "莫特斐仍是平民友好的后台热熔副C，主要价值集中在忌炎等重击窗口队伍，而不是泛用万金油。"
    },
    changes: {
      en: [
        "Keep Moonlit Clouds x5 as the support default and Impermanence Heron as the main echo.",
        "Raise Energy Regen priority to about 160% before chasing crit rolls.",
        "Static Mist is still the premium weapon; Cadenza is the key budget comfort option."
      ],
      zh: [
        "默认继续用轻云出月 5 件，主声骸使用无常凶鹭。",
        "先把共鸣效率堆到约 160%，再追暴击、攻击和技能/解放伤害。",
        "停驻之烟仍是上限武器；华彩乐段是平民循环手感重点选择。"
      ]
    },
    checkpoints: {
      en: [
        { label: "Echo set", value: "Moonlit Clouds x5" },
        { label: "Main echo", value: "Impermanence Heron" },
        { label: "ER target", value: "Around 160%" },
        { label: "Core team", value: "Jiyan + Mortefi + Verina/Shorekeeper" }
      ],
      zh: [
        { label: "声骸套装", value: "轻云出月 5 件" },
        { label: "主声骸", value: "无常凶鹭" },
        { label: "共鸣效率", value: "约 160%" },
        { label: "核心队伍", value: "忌炎 + 莫特斐 + 维里奈/守岸人" }
      ]
    }
  }
};

export function getPatchGuide(slug: string, lang: Lang) {
  const guide = patchGuides[slug];
  if (!guide) return undefined;

  return {
    patch: guide.patch,
    reviewedAt: guide.reviewedAt,
    title: guide.title[lang],
    verdict: guide.verdict[lang],
    changes: guide.changes[lang],
    checkpoints: guide.checkpoints[lang]
  };
}
