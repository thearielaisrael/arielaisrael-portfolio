export const canvasPresets = {
  // Social media

  instagramPortrait: {
    label: "Social Portrait",
    width: 1080,
    height: 1350,
  },

  instagramSquare: {
    label: "Social Square",
    width: 1080,
    height: 1080,
  },

  instagramStory: {
    label: "Full-Screen Vertical",
    width: 1080,
    height: 1920,
  },

  tallPortrait: {
    label: "Tall Portrait",
    width: 1080,
    height: 1440,
  },

  pinterestPin: {
    label: "Pinterest Pin",
    width: 1000,
    height: 1500,
  },

  // Platform branding

  linkedinCover: {
    label: "LinkedIn Profile Cover",
    width: 1584,
    height: 396,
  },

  youtubeBanner: {
    label: "YouTube Channel Banner",
    width: 2560,
    height: 1440,
  },

  youtubeThumbnail: {
    label: "YouTube Thumbnail",
    width: 1280,
    height: 720,
  },

  socialLinkPreview: {
    label: "Social Link Preview",
    width: 1200,
    height: 630,
  },

  profileImage: {
    label: "Profile Image / Logo",
    width: 800,
    height: 800,
  },

  widescreenGraphic: {
    label: "Widescreen Graphic",
    width: 1920,
    height: 1080,
  },

  // Legacy compatibility
  // Retained for existing projects and templates.

  linkedinPortrait: {
    label: "Social Portrait",
    width: 1080,
    height: 1350,
  },
} as const;

export type CanvasPreset = keyof typeof canvasPresets;

/**
 * Presets available when creating new projects.
 */
export const activeCanvasPresetIds = [
  "instagramPortrait",
  "instagramSquare",
  "instagramStory",
  "tallPortrait",
  "pinterestPin",
  "linkedinCover",
  "youtubeBanner",
  "youtubeThumbnail",
  "socialLinkPreview",
  "profileImage",
  "widescreenGraphic",
] as const satisfies readonly CanvasPreset[];

export type ActiveCanvasPreset = (typeof activeCanvasPresetIds)[number];

/**
 * Historical identifiers retained for saved artwork.
 */
export const legacyCanvasPresetIds = [
  "linkedinPortrait",
] as const satisfies readonly CanvasPreset[];

export function isActiveCanvasPreset(preset: CanvasPreset): preset is ActiveCanvasPreset {
  return activeCanvasPresetIds.some((activePreset) => activePreset === preset);
}

/**
 * Canonical preset for equivalent legacy dimensions.
 */
export function canonicalCanvasPreset(preset: CanvasPreset): ActiveCanvasPreset {
  if (preset === "linkedinPortrait") {
    return "instagramPortrait";
  }

  return preset;
}

export const canvasPresetGroups = [
  {
    label: "Social Media",
    presets: [
      "instagramPortrait",
      "instagramSquare",
      "instagramStory",
      "tallPortrait",
      "pinterestPin",
    ],
  },
  {
    label: "Covers & Branding",
    presets: ["linkedinCover", "youtubeBanner", "profileImage"],
  },
  {
    label: "Video & Website",
    presets: ["youtubeThumbnail", "socialLinkPreview", "widescreenGraphic"],
  },
] as const satisfies readonly {
  label: string;
  presets: readonly ActiveCanvasPreset[];
}[];

export const canvasPresetDescriptions = {
  instagramPortrait: "Instagram and LinkedIn",
  instagramSquare: "Social posts and carousels",
  instagramStory: "Stories, Reels, TikTok and Shorts",
  tallPortrait: "Extended portrait compositions",
  pinterestPin: "Pinterest and vertical infographics",
  linkedinCover: "Personal profile branding",
  youtubeBanner: "Channel branding",
  youtubeThumbnail: "Video covers",
  socialLinkPreview: "Articles and link sharing",
  profileImage: "Profile pictures and logos",
  widescreenGraphic: "Video, presentations and events",
} as const satisfies Record<ActiveCanvasPreset, string>;

/**
 * Determine whether an unknown value identifies a
 * supported canvas preset, including legacy presets.
 */
export function isCanvasPreset(value: unknown): value is CanvasPreset {
  return typeof value === "string" && Object.hasOwn(canvasPresets, value);
}

/**
 * Compare formats while treating equivalent legacy
 * identifiers as their canonical active preset.
 */
export function matchesCanvasPreset(actual: unknown, expected: unknown): boolean {
  if (!isCanvasPreset(actual) || !isCanvasPreset(expected)) {
    return false;
  }

  return canonicalCanvasPreset(actual) === canonicalCanvasPreset(expected);
}
