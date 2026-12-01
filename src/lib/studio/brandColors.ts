export const brandColors = [
  {
    group: "Signature Pinks",
    colors: [
      ["Signature Aura Pink", "signature-aura-pink"],
      ["Accessible Rose", "accessible-rose"],
      ["Signature Text", "signature-text"],
      ["Aura Center", "aura-center"],
      ["Aura Bloom", "aura-bloom"],
      ["Aura Blush", "aura-blush"],
      ["Aura Petal", "aura-petal"],
      ["Aura Veil", "aura-veil"],
      ["Aura Mist", "aura-mist"],
      ["Aura Cloud", "aura-cloud"],
    ],
  },
  {
    group: "Healthcare & Academic Accents",
    colors: [
      ["Digital Aqua", "digital-aqua"],
      ["Aqua Ink", "aqua-ink"],
      ["Data Periwinkle", "data-periwinkle"],
      ["Periwinkle Ink", "periwinkle-ink"],
      ["Scholar Lilac", "scholar-lilac"],
      ["Lilac Ink", "lilac-ink"],
      ["Clinical Mint", "clinical-mint"],
      ["Mint Ink", "mint-ink"],
      ["Insight Gold", "insight-gold"],
      ["Gold Ink", "gold-ink"],
    ],
  },
  {
    group: "Luminous Accents",
    colors: [
      ["Luminous Aqua", "luminous-aqua"],
      ["Luminous Periwinkle", "luminous-periwinkle"],
      ["Luminous Lilac", "luminous-lilac"],
      ["Luminous Mint", "luminous-mint"],
      ["Luminous Gold", "luminous-gold"],
    ],
  },
  {
    group: "Neutrals",
    colors: [
      ["Blush Paper", "blush-paper"],
      ["Warm Cream", "warm-cream"],
      ["Pure White", "pure-white"],
      ["Text Charcoal", "text-charcoal"],
      ["Deep Plum", "deep-plum"],
      ["Muted Rose", "muted-rose"],
      ["Pale Aqua", "pale-aqua"],
    ],
  },
  {
    group: "Pink Informatics Night",
    colors: [
      ["Night Plum", "night-plum"],
      ["Deep Aubergine", "deep-aubergine"],
      ["Night Surface", "night-surface"],
      ["Elevated Plum", "elevated-plum"],
      ["Muted Orchid Gray", "muted-orchid-gray"],
      ["Deep Aqua", "deep-aqua"],
    ],
  },
] as const;

export type BrandColorToken = (typeof brandColors)[number]["colors"][number][1];

/**
 * Fixed artwork colors.
 *
 * These values intentionally do not change when the
 * Studio interface switches between light and dark mode.
 */
export const brandColorValues = {
  // Signature Pinks
  "signature-aura-pink": "#ff699e",
  "accessible-rose": "#c42b70",
  "signature-text": "#ed3f98",
  "aura-center": "#ff91b8",
  "aura-bloom": "#ffa0c1",
  "aura-blush": "#ffaec8",
  "aura-petal": "#ffb8ce",
  "aura-veil": "#ffc5d4",
  "aura-mist": "#ffdbe2",
  "aura-cloud": "#ffecea",

  // Healthcare & Academic Accents
  "digital-aqua": "#24c7c9",
  "aqua-ink": "#14777d",
  "data-periwinkle": "#7c83fd",
  "periwinkle-ink": "#4e5bc7",
  "scholar-lilac": "#a78bfa",
  "lilac-ink": "#6d3bc2",
  "clinical-mint": "#4fd1a5",
  "mint-ink": "#167455",
  "insight-gold": "#f6c453",
  "gold-ink": "#8a5a00",

  // Luminous Accents
  "luminous-aqua": "#5ee1e6",
  "luminous-periwinkle": "#9ea8ff",
  "luminous-lilac": "#c4a7ff",
  "luminous-mint": "#7be0bd",
  "luminous-gold": "#ffd166",

  // Neutrals
  "blush-paper": "#fff7fa",
  "warm-cream": "#fffdf8",
  "pure-white": "#ffffff",
  "text-charcoal": "#241c22",
  "deep-plum": "#351827",
  "muted-rose": "#6b4e57",
  "pale-aqua": "#effcfc",

  // Pink Informatics Night
  "night-plum": "#160d1a",
  "deep-aubergine": "#211125",
  "night-surface": "#2b172d",
  "elevated-plum": "#321a35",
  "muted-orchid-gray": "#d9c8d2",
  "deep-aqua": "#10292d",
} as const satisfies Record<BrandColorToken, string>;

/**
 * Interface colors remain theme-aware.
 */
type StudioUIColor = "surface" | "foreground" | "border" | "accent" | "glass-border";

export function isBrandColorToken(token: string): token is BrandColorToken {
  return Object.hasOwn(brandColorValues, token);
}

/**
 * Resolve artwork colors to fixed HEX values while
 * preserving theme-aware interface color references.
 */
export function brandColor(token: BrandColorToken | StudioUIColor): string {
  if (isBrandColorToken(token)) {
    return brandColorValues[token];
  }

  return `var(--color-${token})`;
}

/**
 * Shared artwork styles that remain independent
 * of the Studio interface theme.
 */
export const studioArtworkStyles = {
  cardBorder: "rgba(255, 105, 158, 0.3)",
} as const;

/**
 * Resolve a Studio artwork color.
 *
 * Supports registered brand tokens as well as existing
 * literal CSS colors used by gradients and effects.
 */
export function resolveArtworkColor(color: string): string {
  return isBrandColorToken(color) ? brandColorValues[color] : color;
}

/**
 * Resolve a color for a native HTML color input.
 * Preserve unsupported stored values until the user
 * explicitly selects a replacement color.
 */
export function resolveColorInputValue(color: string): string {
  const resolved = resolveArtworkColor(color);

  if (/^#[0-9a-f]{6}$/i.test(resolved)) {
    return resolved.toLowerCase();
  }

  if (/^#[0-9a-f]{3}$/i.test(resolved)) {
    return (
      "#" +
      resolved
        .slice(1)
        .split("")
        .map((character) => character.repeat(2))
        .join("")
    ).toLowerCase();
  }

  return "#000000";
}
