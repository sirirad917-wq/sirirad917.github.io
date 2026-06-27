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
    status: "Draft",
    priority: "Core",
    updated: "2026-06-26",
    summary:
      "Universal sustain slot with low field time and strong team utility. Keep the page current with live patch testing before publishing.",
    bestWeapon: "Variation",
    alternativeWeapons: ["Comet Flare", "Rectifier of Voyager"],
    echoSet: "Rejuvenating Glow",
    mainStats: ["Cost 4: Healing Bonus", "Cost 3: Energy Regen", "Cost 1: ATK%"],
    subStats: ["Energy Regen", "ATK%", "Resonance Liberation DMG", "Flat ATK"],
    skillPriority: ["Resonance Liberation", "Forte Circuit", "Resonance Skill", "Intro Skill", "Basic Attack"],
    teams: ["Any main DPS + Verina + off-field damage", "Jinhsi + Verina + coordinated attacker"],
    notes: [
      "Use this as the site template for support characters.",
      "Replace weapon and stat recommendations after current-patch testing."
    ]
  },
  {
    slug: "jiyan",
    name: "Jiyan",
    rarity: 5,
    element: "Aero",
    weapon: "Broadblade",
    role: "On-field DPS",
    status: "Draft",
    priority: "Core",
    updated: "2026-06-26",
    summary:
      "Aero carry focused on burst windows and grouped damage. The page is structured for rotations, weapon comparisons, and team variants.",
    bestWeapon: "Verdant Summit",
    alternativeWeapons: ["Ages of Harvest", "Autumntrace", "Broadblade of Night"],
    echoSet: "Sierra Gale",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Aero DMG", "Cost 1: ATK%"],
    subStats: ["Crit Rate", "Crit DMG", "ATK%", "Energy Regen", "Heavy Attack DMG"],
    skillPriority: ["Resonance Liberation", "Forte Circuit", "Resonance Skill", "Basic Attack", "Intro Skill"],
    teams: ["Jiyan + Mortefi + Verina", "Jiyan + Aero buffer + sustain"],
    notes: [
      "Add a short rotation after recording your own test footage.",
      "Keep alternative weapons grouped by free-to-play and gacha options."
    ]
  },
  {
    slug: "jinhsi",
    name: "Jinhsi",
    rarity: 5,
    element: "Spectro",
    weapon: "Broadblade",
    role: "Burst DPS",
    status: "Draft",
    priority: "Core",
    updated: "2026-06-26",
    summary:
      "High-impact Spectro damage dealer that benefits from teammates who feed coordinated attacks and quick swaps.",
    bestWeapon: "Ages of Harvest",
    alternativeWeapons: ["Verdant Summit", "Autumntrace", "Broadblade of Voyager"],
    echoSet: "Celestial Light",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Spectro DMG", "Cost 1: ATK%"],
    subStats: ["Crit Rate", "Crit DMG", "ATK%", "Resonance Skill DMG", "Energy Regen"],
    skillPriority: ["Forte Circuit", "Resonance Skill", "Resonance Liberation", "Intro Skill", "Basic Attack"],
    teams: ["Jinhsi + coordinated attacker + Verina", "Jinhsi + quick-swap support + sustain"],
    notes: [
      "This page should eventually include Forte stack generation examples.",
      "Use tables for sequence upgrades only after verifying values in-game."
    ]
  },
  {
    slug: "changli",
    name: "Changli",
    rarity: 5,
    element: "Fusion",
    weapon: "Sword",
    role: "DPS / Fusion Support",
    status: "Draft",
    priority: "Situational",
    updated: "2026-06-26",
    summary:
      "Fusion sword unit that can act as a damage dealer or amplifier depending on team needs and investment.",
    bestWeapon: "Blazing Brilliance",
    alternativeWeapons: ["Emerald of Genesis", "Commando of Conviction", "Sword of Night"],
    echoSet: "Molten Rift",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Fusion DMG", "Cost 1: ATK%"],
    subStats: ["Crit Rate", "Crit DMG", "ATK%", "Resonance Skill DMG", "Energy Regen"],
    skillPriority: ["Forte Circuit", "Resonance Skill", "Resonance Liberation", "Basic Attack", "Intro Skill"],
    teams: ["Changli + Fusion carry + sustain", "Changli + quick-swap DPS + Verina"],
    notes: [
      "Separate carry and support builds if search traffic justifies it.",
      "Add matchup notes for Tower-style endgame content."
    ]
  },
  {
    slug: "shorekeeper",
    name: "Shorekeeper",
    rarity: 5,
    element: "Spectro",
    weapon: "Rectifier",
    role: "Sustain / Crit Support",
    status: "Draft",
    priority: "Core",
    updated: "2026-06-26",
    summary:
      "Teamwide sustain and support option with strong value in difficult content. Keep exact breakpoints tied to live-patch testing.",
    bestWeapon: "Stellar Symphony",
    alternativeWeapons: ["Variation", "Rectifier of Voyager"],
    echoSet: "Rejuvenating Glow",
    mainStats: ["Cost 4: Healing Bonus", "Cost 3: Energy Regen", "Cost 1: HP%"],
    subStats: ["Energy Regen", "HP%", "Crit Rate", "Resonance Liberation DMG"],
    skillPriority: ["Resonance Liberation", "Forte Circuit", "Resonance Skill", "Intro Skill", "Basic Attack"],
    teams: ["Any main DPS + Shorekeeper + sub DPS", "Crit-scaling carry + Shorekeeper + amplifier"],
    notes: [
      "Create a small breakpoint calculator if this page starts ranking.",
      "Avoid claiming best-in-slot numbers until verified against current content."
    ]
  },
  {
    slug: "mortefi",
    name: "Mortefi",
    rarity: 4,
    element: "Fusion",
    weapon: "Pistols",
    role: "Off-field Damage",
    status: "Draft",
    priority: "Budget",
    updated: "2026-06-26",
    summary:
      "Accessible coordinated damage option, especially useful for teams that benefit from follow-up attacks and low field time.",
    bestWeapon: "Static Mist",
    alternativeWeapons: ["Novaburst", "Pistols of Night", "Pistols of Voyager"],
    echoSet: "Moonlit Clouds",
    mainStats: ["Cost 4: Crit Rate or Crit DMG", "Cost 3: Fusion DMG", "Cost 1: ATK%"],
    subStats: ["Energy Regen", "Crit Rate", "Crit DMG", "ATK%", "Resonance Liberation DMG"],
    skillPriority: ["Resonance Liberation", "Resonance Skill", "Forte Circuit", "Intro Skill", "Basic Attack"],
    teams: ["Jiyan + Mortefi + sustain", "Heavy-attack carry + Mortefi + amplifier"],
    notes: [
      "Good first guide for free-to-play search traffic.",
      "Add sequence recommendations in a separate compact table."
    ]
  }
];

export const elements = Array.from(new Set(characters.map((character) => character.element))).sort();
