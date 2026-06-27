import { characters, type CharacterBuild } from "./characters";
import type { Lang } from "./i18n";

type TranslatableCharacterFields = Pick<
  CharacterBuild,
  | "name"
  | "element"
  | "weapon"
  | "role"
  | "summary"
  | "bestWeapon"
  | "alternativeWeapons"
  | "echoSet"
  | "mainStats"
  | "subStats"
  | "skillPriority"
  | "teams"
  | "notes"
>;

const zhCharacters: Record<string, TranslatableCharacterFields> = {
  verina: {
    name: "维里奈",
    element: "衍射",
    weapon: "音感仪",
    role: "治疗 / 增益",
    summary: "2.6 已校对的泛用生存位，站场时间短，治疗稳定，守岸人被另一队占用时仍然很好塞队。",
    bestWeapon: "奇幻变奏",
    alternativeWeapons: ["今州守望", "鸣动仪-25型", "戍关音感仪"],
    echoSet: "隐世回光",
    mainStats: ["4费：治疗加成", "3费：共鸣效率", "1费：攻击百分比"],
    subStats: ["共鸣效率", "攻击百分比", "治疗加成", "固定攻击"],
    skillPriority: ["共鸣解放", "共鸣回路", "共鸣技能", "变奏技能", "常态攻击"],
    teams: ["任意主C + 维里奈 + 后台输出", "今汐 + 维里奈 + 协同攻击角色"],
    notes: [
      "2.6 没有改变她的核心配装：隐世回光与快速攒协奏仍是重点。",
      "追求暴击增益上限用守岸人，追求简单泛用治疗就用维里奈。"
    ]
  },
  jiyan: {
    name: "忌炎",
    element: "气动",
    weapon: "长刃",
    role: "站场主C",
    summary: "2.6 已校对的气动主C，围绕共鸣解放窗口与重击输出展开。常规配装仍以啸谷长风为主。",
    bestWeapon: "苍鳞千嶂",
    alternativeWeapons: ["浩境粼光", "时和岁稔", "纹秋"],
    echoSet: "啸谷长风",
    mainStats: ["4费：暴击或暴击伤害", "3费：气动伤害加成", "1费：攻击百分比"],
    subStats: ["暴击", "暴击伤害", "攻击百分比", "重击伤害", "共鸣效率"],
    skillPriority: ["共鸣解放", "共鸣回路", "共鸣技能", "常态攻击", "变奏技能"],
    teams: ["忌炎 + 莫特斐 + 维里奈", "忌炎 + 莫特斐 + 守岸人"],
    notes: [
      "2.6 新套装不替代忌炎的常规啸谷长风配装。",
      "如果大招窗口衔接慢，先补一点共鸣效率，再继续追暴击和攻击词条。"
    ]
  },
  jinhsi: {
    name: "今汐",
    element: "衍射",
    weapon: "长刃",
    role: "爆发主C",
    summary: "2.6 已校对的衍射爆发主C，重点是协同攻击队友与韶光层数获取是否顺畅。",
    bestWeapon: "时和岁稔",
    alternativeWeapons: ["苍鳞千嶂", "浩境粼光", "纹秋"],
    echoSet: "浮星祛暗",
    mainStats: ["4费：暴击或暴击伤害", "3费：衍射伤害 + 攻击百分比或衍射伤害", "1费：攻击百分比"],
    subStats: ["暴击", "暴击伤害", "攻击百分比", "共鸣技能伤害", "共鸣效率按手感补"],
    skillPriority: ["共鸣回路", "共鸣技能", "共鸣解放", "变奏技能", "常态攻击"],
    teams: ["今汐 + 折枝/渊武/莫特斐 + 守岸人", "今汐 + 协同攻击角色 + 维里奈"],
    notes: [
      "专武体系下 3 费用衍射伤害 + 攻击百分比很稳；如果双衍射副词条更好，也可以继续用。",
      "只有当共鸣解放衔接不舒服时，再考虑补约 30% 共鸣效率。"
    ]
  },
  changli: {
    name: "长离",
    element: "热熔",
    weapon: "迅刀",
    role: "主C / 热熔辅助",
    summary: "2.6 已校对的热熔迅刀角色，适合双C与速切体系；输出用熔山裂谷，辅助思路可考虑轻云出月。",
    bestWeapon: "赫奕流明",
    alternativeWeapons: ["千古洑流", "不归孤军", "飞景"],
    echoSet: "熔山裂谷",
    mainStats: ["4费：暴击或暴击伤害", "3费：热熔伤害 + 攻击百分比或热熔伤害", "1费：攻击百分比"],
    subStats: ["暴击", "暴击伤害", "攻击百分比", "共鸣技能伤害", "共鸣效率约 20%"],
    skillPriority: ["共鸣回路", "共鸣技能", "共鸣解放", "常态攻击", "变奏技能"],
    teams: ["安可/今汐/炽霞 + 长离 + 生存位", "长离 + 速切输出 + 守岸人"],
    notes: [
      "熔山裂谷是默认输出套装；如果主要吃延奏和轮转，可以做轻云出月辅助方案。",
      "高阶速切手法上限更高，但页面先保留新手能看懂的基础循环。"
    ]
  },
  shorekeeper: {
    name: "守岸人",
    element: "衍射",
    weapon: "音感仪",
    role: "生存 / 暴击辅助",
    summary: "2.6 已校对的高价值生存与暴击辅助。配装第一检查点是面板共鸣效率达到 250%。",
    bestWeapon: "星序协响",
    alternativeWeapons: ["奇幻变奏", "戍关音感仪"],
    echoSet: "隐世回光",
    mainStats: ["4费：暴击伤害或治疗加成", "3费：共鸣效率", "1费：生命百分比"],
    subStats: ["共鸣效率到 250%", "生命百分比", "暴击伤害", "治疗加成"],
    skillPriority: ["共鸣解放", "共鸣回路", "共鸣技能", "变奏技能", "常态攻击"],
    teams: ["今汐/折枝 + 守岸人 + 协同攻击角色", "相里要/吟霖 + 守岸人 + 增益位"],
    notes: [
      "2.6 复刻期间搜索需求会集中在 250% 共鸣效率阈值，页面应该把它放在最前面。",
      "星序协响是上限武器；没有专武时，奇幻变奏仍然是实用过渡。"
    ]
  },
  mortefi: {
    name: "莫特斐",
    element: "热熔",
    weapon: "配枪",
    role: "后台协同输出",
    summary: "2.6 已校对的平民后台热熔副C，主要价值在重击窗口，尤其适合配忌炎。",
    bestWeapon: "停驻之烟",
    alternativeWeapons: ["华彩乐段", "无眠烈火", "戍关配枪"],
    echoSet: "轻云出月",
    mainStats: ["4费：暴击或暴击伤害", "3费：共鸣效率或热熔伤害", "1费：攻击百分比"],
    subStats: ["共鸣效率约 160%", "暴击", "暴击伤害", "攻击百分比", "共鸣解放伤害"],
    skillPriority: ["共鸣解放", "共鸣技能", "共鸣回路", "变奏技能", "常态攻击"],
    teams: ["忌炎 + 莫特斐 + 维里奈", "重击主C + 莫特斐 + 守岸人"],
    notes: [
      "轻云出月与无常凶鹭让他更偏团队功能，而不是长时间站场输出。",
      "先保证循环所需共鸣效率，再追暴击和攻击词条。"
    ]
  }
};

export function getCharacters(lang: Lang): CharacterBuild[] {
  if (lang === "en") {
    return characters;
  }

  return characters.map((character) => ({
    ...character,
    ...zhCharacters[character.slug]
  }));
}

export function getCharacterBySlug(lang: Lang, slug: string) {
  const character = getCharacters(lang).find((item) => item.slug === slug);
  if (!character) {
    throw new Error(`Unknown character slug: ${slug}`);
  }
  return character;
}

export function getElements(lang: Lang) {
  return Array.from(new Set(getCharacters(lang).map((character) => character.element))).sort();
}
