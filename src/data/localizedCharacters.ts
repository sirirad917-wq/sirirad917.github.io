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
    summary:
      "泛用生存位，站场时间短，并且能给队伍提供稳定增益。正式发布前，请结合当前版本实测刷新推荐。",
    bestWeapon: "奇幻变奏",
    alternativeWeapons: ["今州守望", "戍关音感仪"],
    echoSet: "隐世回光",
    mainStats: ["4费：治疗加成", "3费：共鸣效率", "1费：攻击百分比"],
    subStats: ["共鸣效率", "攻击百分比", "共鸣解放伤害", "固定攻击"],
    skillPriority: ["共鸣解放", "共鸣回路", "共鸣技能", "变奏技能", "常态攻击"],
    teams: ["任意主C + 维里奈 + 后台输出", "今汐 + 维里奈 + 协同攻击角色"],
    notes: ["这个页面可以作为治疗/辅助角色模板。", "武器和词条推荐需要在当前版本实测后再改为已验证。"]
  },
  jiyan: {
    name: "忌炎",
    element: "气动",
    weapon: "长刃",
    role: "站场主C",
    summary: "气动主C，围绕爆发窗口和聚怪输出展开。页面结构预留了循环手法、武器对比和队伍变体。",
    bestWeapon: "苍鳞千嶂",
    alternativeWeapons: ["时和岁稔", "纹秋", "暗夜长刃"],
    echoSet: "啸谷长风",
    mainStats: ["4费：暴击或暴击伤害", "3费：气动伤害加成", "1费：攻击百分比"],
    subStats: ["暴击", "暴击伤害", "攻击百分比", "共鸣效率", "重击伤害"],
    skillPriority: ["共鸣解放", "共鸣回路", "共鸣技能", "常态攻击", "变奏技能"],
    teams: ["忌炎 + 莫特斐 + 维里奈", "忌炎 + 气动增益位 + 生存位"],
    notes: ["录制自己的实测素材后，再补一段简短循环。", "替代武器建议按平民和抽卡武器分组展示。"]
  },
  jinhsi: {
    name: "今汐",
    element: "衍射",
    weapon: "长刃",
    role: "爆发主C",
    summary: "高爆发衍射输出，适合搭配能提供协同攻击或快速切换收益的队友。",
    bestWeapon: "时和岁稔",
    alternativeWeapons: ["苍鳞千嶂", "纹秋", "戍关长刃"],
    echoSet: "浮星祛暗",
    mainStats: ["4费：暴击或暴击伤害", "3费：衍射伤害加成", "1费：攻击百分比"],
    subStats: ["暴击", "暴击伤害", "攻击百分比", "共鸣技能伤害", "共鸣效率"],
    skillPriority: ["共鸣回路", "共鸣技能", "共鸣解放", "变奏技能", "常态攻击"],
    teams: ["今汐 + 协同攻击角色 + 维里奈", "今汐 + 速切辅助 + 生存位"],
    notes: ["后续可以补充共鸣回路层数获取示例。", "共鸣链表格请等你在游戏内核对数值后再发布。"]
  },
  changli: {
    name: "长离",
    element: "热熔",
    weapon: "迅刀",
    role: "主C / 热熔辅助",
    summary: "热熔迅刀角色，可根据队伍需求和练度作为输出位或增益位使用。",
    bestWeapon: "赫奕流明",
    alternativeWeapons: ["千古洑流", "飞景", "暗夜迅刀"],
    echoSet: "熔山裂谷",
    mainStats: ["4费：暴击或暴击伤害", "3费：热熔伤害加成", "1费：攻击百分比"],
    subStats: ["暴击", "暴击伤害", "攻击百分比", "共鸣技能伤害", "共鸣效率"],
    skillPriority: ["共鸣回路", "共鸣技能", "共鸣解放", "常态攻击", "变奏技能"],
    teams: ["长离 + 热熔主C + 生存位", "长离 + 速切输出 + 维里奈"],
    notes: ["如果搜索流量起来，可以把主C和辅助玩法拆成两个小节。", "后续补充深塔类内容的对局备注。"]
  },
  shorekeeper: {
    name: "守岸人",
    element: "衍射",
    weapon: "音感仪",
    role: "生存 / 暴击辅助",
    summary: "提供队伍生存和增益，适合高压内容。具体阈值和循环需要绑定当前版本实测。",
    bestWeapon: "星序协响",
    alternativeWeapons: ["奇幻变奏", "戍关音感仪"],
    echoSet: "隐世回光",
    mainStats: ["4费：治疗加成", "3费：共鸣效率", "1费：生命百分比"],
    subStats: ["共鸣效率", "生命百分比", "暴击", "共鸣解放伤害"],
    skillPriority: ["共鸣解放", "共鸣回路", "共鸣技能", "变奏技能", "常态攻击"],
    teams: ["任意主C + 守岸人 + 副C", "依赖暴击收益的主C + 守岸人 + 增益位"],
    notes: ["如果这个页面开始有排名，可以做一个小型阈值计算器。", "没有实测前，不要直接宣称最优词条或毕业数值。"]
  },
  mortefi: {
    name: "莫特斐",
    element: "热熔",
    weapon: "配枪",
    role: "后台协同输出",
    summary: "容易获取的协同输出角色，适合需要追击、协同攻击和低站场时间的队伍。",
    bestWeapon: "停驻之烟",
    alternativeWeapons: ["无眠烈火", "暗夜配枪", "戍关配枪"],
    echoSet: "轻云出月",
    mainStats: ["4费：暴击或暴击伤害", "3费：热熔伤害加成", "1费：攻击百分比"],
    subStats: ["共鸣效率", "暴击", "暴击伤害", "攻击百分比", "共鸣解放伤害"],
    skillPriority: ["共鸣解放", "共鸣技能", "共鸣回路", "变奏技能", "常态攻击"],
    teams: ["忌炎 + 莫特斐 + 生存位", "重击主C + 莫特斐 + 增益位"],
    notes: ["这是适合先做的平民向攻略页面。", "共鸣链建议单独做成紧凑表格。"]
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
