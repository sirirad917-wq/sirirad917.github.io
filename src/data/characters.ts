export type CharacterBuild = {
  slug: string;
  name: string;
  rarity: 4 | 5;
  element: string;
  weapon: string;
  role: string;
  status: "Draft" | "Verified";
  priority: "Core" | "Situational" | "Budget";
  updated: string;
  summary: string;
  bestWeapon: string;
  alternativeWeapons: string[];
  echoSet: string;
  mainStats: string[];
  subStats: string[];
  skillPriority: string[];
  teams: string[];
  notes: string[];
};

export const characters: CharacterBuild[] = [
  {
    slug: "verina",
    name: "Verina",
    rarity: 5,
    element: "Spectro",
    weapon: "Rectifier",
    role: "Sustain / Amplifier",
    status: "Verified",
    priority: "Core",
    updated: "2026-06-27",
    summary:
      "2.6-checked universal sustain with low field time, stable healing, and easy teamwide utility. She remains the default support when Shorekeeper is busy.",
    bestWeapon: "Variation",
    alternativeWeapons: ["Jinzhou Keeper", "Comet Flare", "Rectifier of Voyager"],
    echoSet: "Rejuvenating Glow",
    mainStats: ["Cost 4: Healing Bonus", "Cost 3: Energy Regen", "Cost 1: ATK%"],
    subStats: ["Energy Regen", "ATK%", "Healing Bonus", "Flat ATK"],
    skillPriority: ["Resonance Liberation", "Forte Circuit", "Resonance Skill", "Intro Skill", "Basic Attack"],
    teams: ["Any main DPS + Verina + off-field damage", "Jinhsi + Verina + coordinated attacker"],
    notes: [
      "2.6 does not change her core build: Rejuvenating Glow and fast Concerto generation are still the priority.",
      "Use Shorekeeper for higher crit-buff ceiling; use Verina when you want the easiest plug-in healer."
    ]
  },
  {
    slug: "jiyan",
    name: "Jiyan",
    rarity: 5,
    element: "Aero",
    weapon: "Broadblade",
    role: "On-field DPS",
    status: "Verified",
    priority: "Core",
    updated: "2026-06-27",
    summary:
      "2.6-checked Aero carry focused on Liberation burst windows and Heavy Attack damage. Sierra Gale remains his standard Sonata set.",
    bestWeapon: "Verdant Summit",
    alternativeWeapons: ["Lustrous Razor", "Ages of Harvest", "Autumntrace"],
    echoSet: "Sierra Gale",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Aero DMG", "Cost 1: ATK%"],
    subStats: ["Crit Rate", "Crit DMG", "ATK%", "Heavy Attack DMG", "Energy Regen"],
    skillPriority: ["Resonance Liberation", "Forte Circuit", "Resonance Skill", "Basic Attack", "Intro Skill"],
    teams: ["Jiyan + Mortefi + Verina", "Jiyan + Mortefi + Shorekeeper"],
    notes: [
      "No 2.6 set replaces Sierra Gale for his normal carry build.",
      "If the burst window feels late, add a small amount of Energy Regen before chasing more offensive sub-stats."
    ]
  },
  {
    slug: "jinhsi",
    name: "Jinhsi",
    rarity: 5,
    element: "Spectro",
    weapon: "Broadblade",
    role: "Burst DPS",
    status: "Verified",
    priority: "Core",
    updated: "2026-06-27",
    summary:
      "2.6-checked Spectro burst DPS that scales heavily with coordinated-attack teammates and clean Incandescence generation.",
    bestWeapon: "Ages of Harvest",
    alternativeWeapons: ["Verdant Summit", "Lustrous Razor", "Autumntrace"],
    echoSet: "Celestial Light",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Spectro DMG + ATK% or Spectro DMG", "Cost 1: ATK%"],
    subStats: ["Crit Rate", "Crit DMG", "ATK%", "Resonance Skill DMG", "Energy Regen to comfort"],
    skillPriority: ["Forte Circuit", "Resonance Skill", "Resonance Liberation", "Intro Skill", "Basic Attack"],
    teams: ["Jinhsi + Zhezhi/Yuanwu/Mortefi + Shorekeeper", "Jinhsi + coordinated attacker + Verina"],
    notes: [
      "With signature weapon, Spectro DMG plus ATK% Cost 3 echoes are a clean default; double Spectro is still fine with better rolls.",
      "Add roughly 30% Energy Regen only if Liberation timing feels inconsistent in your team."
    ]
  },
  {
    slug: "changli",
    name: "Changli",
    rarity: 5,
    element: "Fusion",
    weapon: "Sword",
    role: "DPS / Fusion Support",
    status: "Verified",
    priority: "Situational",
    updated: "2026-06-27",
    summary:
      "2.6-checked Fusion sword unit for dual-DPS and quickswap teams. Build her as Molten Rift DPS or Moonlit Clouds support depending on the team.",
    bestWeapon: "Blazing Brilliance",
    alternativeWeapons: ["Emerald of Genesis", "Lumingloss", "Commando of Conviction"],
    echoSet: "Molten Rift",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Fusion DMG + ATK% or Fusion DMG", "Cost 1: ATK%"],
    subStats: ["Crit Rate", "Crit DMG", "ATK%", "Resonance Skill DMG", "Energy Regen to about 20%"],
    skillPriority: ["Forte Circuit", "Resonance Skill", "Resonance Liberation", "Basic Attack", "Intro Skill"],
    teams: ["Encore/Jinhsi/Chixia + Changli + sustain", "Changli + quick-swap DPS + Shorekeeper"],
    notes: [
      "Molten Rift is the default DPS set; Moonlit Clouds is the support option for teams that want her Outro value.",
      "Quickswap routes have a higher ceiling, but the page keeps the baseline rotation readable for newer players."
    ]
  },
  {
    slug: "shorekeeper",
    name: "Shorekeeper",
    rarity: 5,
    element: "Spectro",
    weapon: "Rectifier",
    role: "Sustain / Crit Support",
    status: "Verified",
    priority: "Core",
    updated: "2026-06-27",
    summary:
      "2.6-checked premium sustain and crit support. Her first build check is reaching the 250% displayed Energy Regen breakpoint.",
    bestWeapon: "Stellar Symphony",
    alternativeWeapons: ["Variation", "Rectifier of Voyager"],
    echoSet: "Rejuvenating Glow",
    mainStats: ["Cost 4: Crit DMG or Healing Bonus", "Cost 3: Energy Regen", "Cost 1: HP%"],
    subStats: ["Energy Regen to 250%", "HP%", "Crit DMG", "Healing Bonus"],
    skillPriority: ["Resonance Liberation", "Forte Circuit", "Resonance Skill", "Intro Skill", "Basic Attack"],
    teams: ["Jinhsi/Zhezhi + Shorekeeper + coordinated attacker", "Xiangli Yao/Yinlin + Shorekeeper + amplifier"],
    notes: [
      "2.6 rerun traffic should lead with the 250% ER breakpoint because it is the practical build gate.",
      "Stellar Symphony is the ceiling weapon; Variation remains the most practical fallback."
    ]
  },
  {
    slug: "mortefi",
    name: "Mortefi",
    rarity: 4,
    element: "Fusion",
    weapon: "Pistols",
    role: "Off-field Damage",
    status: "Verified",
    priority: "Budget",
    updated: "2026-06-27",
    summary:
      "2.6-checked budget off-field Fusion sub-DPS. He is most valuable in Heavy Attack windows, especially beside Jiyan.",
    bestWeapon: "Static Mist",
    alternativeWeapons: ["Cadenza", "Novaburst", "Pistols of Voyager"],
    echoSet: "Moonlit Clouds",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Energy Regen or Fusion DMG", "Cost 1: ATK%"],
    subStats: ["Energy Regen to about 160%", "Crit Rate", "Crit DMG", "ATK%", "Resonance Liberation DMG"],
    skillPriority: ["Resonance Liberation", "Resonance Skill", "Forte Circuit", "Intro Skill", "Basic Attack"],
    teams: ["Jiyan + Mortefi + Verina", "Heavy-attack carry + Mortefi + Shorekeeper"],
    notes: [
      "Moonlit Clouds and Impermanence Heron keep him focused on team utility rather than personal field time.",
      "Prioritize enough Energy Regen to refresh coordinated damage before chasing crit rolls."
    ]
  }
];

export const elements = Array.from(new Set(characters.map((character) => character.element))).sort();
