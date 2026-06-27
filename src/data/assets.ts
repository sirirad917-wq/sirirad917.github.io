export type CharacterVisualAssets = {
  portrait: string;
  elementIcon: string;
  weaponIcon: string;
  echoIcons: string[];
  sourceUrl: string;
};

const assetBase = "/assets/wuwa";

const assets: Record<string, CharacterVisualAssets> = {
  verina: {
    portrait: `${assetBase}/verina/portrait.png`,
    elementIcon: `${assetBase}/verina/element.png`,
    weaponIcon: `${assetBase}/verina/weapon.png`,
    echoIcons: [1, 2, 3, 4, 5].map((index) => `${assetBase}/verina/echo-${index}.png`),
    sourceUrl: "https://wuthering.gg/characters/verina"
  },
  jiyan: {
    portrait: `${assetBase}/jiyan/portrait.png`,
    elementIcon: `${assetBase}/jiyan/element.png`,
    weaponIcon: `${assetBase}/jiyan/weapon.png`,
    echoIcons: [1, 2, 3, 4, 5].map((index) => `${assetBase}/jiyan/echo-${index}.png`),
    sourceUrl: "https://wuthering.gg/characters/jiyan"
  },
  jinhsi: {
    portrait: `${assetBase}/jinhsi/portrait.png`,
    elementIcon: `${assetBase}/jinhsi/element.png`,
    weaponIcon: `${assetBase}/jinhsi/weapon.png`,
    echoIcons: [1, 2, 3, 4, 5].map((index) => `${assetBase}/jinhsi/echo-${index}.png`),
    sourceUrl: "https://wuthering.gg/characters/jinhsi"
  },
  changli: {
    portrait: `${assetBase}/changli/portrait.png`,
    elementIcon: `${assetBase}/changli/element.png`,
    weaponIcon: `${assetBase}/changli/weapon.png`,
    echoIcons: [1, 2, 3, 4, 5].map((index) => `${assetBase}/changli/echo-${index}.png`),
    sourceUrl: "https://wuthering.gg/characters/changli"
  },
  shorekeeper: {
    portrait: `${assetBase}/shorekeeper/portrait.png`,
    elementIcon: `${assetBase}/shorekeeper/element.png`,
    weaponIcon: `${assetBase}/shorekeeper/weapon.png`,
    echoIcons: [1, 2, 3, 4, 5].map((index) => `${assetBase}/shorekeeper/echo-${index}.png`),
    sourceUrl: "https://wuthering.gg/characters/shorekeeper"
  },
  mortefi: {
    portrait: `${assetBase}/mortefi/portrait.png`,
    elementIcon: `${assetBase}/mortefi/element.png`,
    weaponIcon: `${assetBase}/mortefi/weapon.png`,
    echoIcons: [1, 2, 3, 4, 5].map((index) => `${assetBase}/mortefi/echo-${index}.png`),
    sourceUrl: "https://wuthering.gg/characters/mortefi"
  }
};

export function getCharacterAssets(slug: string): CharacterVisualAssets {
  const entry = assets[slug];
  if (!entry) {
    throw new Error(`Missing visual assets for character slug: ${slug}`);
  }
  return entry;
}
