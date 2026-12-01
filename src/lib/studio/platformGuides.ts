import type { CanvasPreset } from "./canvasPresets";

export type StudioGuideRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type StudioGuideCircle = {
  cx: number;
  cy: number;
  radius: number;
};

export type StudioPlatformGuideMode = {
  id: string;
  label: string;
  description: string;

  visibleArea?: StudioGuideRect;
  recommendedArea?: StudioGuideRect;
  obstructionArea?: StudioGuideRect;

  circularCrop?: StudioGuideCircle;
  circularSafeArea?: StudioGuideCircle;
  profileObstruction?: StudioGuideCircle;
};

export type StudioPlatformGuide = {
  label: string;
  defaultMode: string;
  modes: readonly StudioPlatformGuideMode[];
};

const youtubeSafeArea: StudioGuideRect = {
  x: (2560 - 1544) / 2 / 2560,
  y: (1440 - 423) / 2 / 1440,
  width: 1544 / 2560,
  height: 423 / 1440,
};

const youtubeDesktopArea: StudioGuideRect = {
  x: 0,
  y: youtubeSafeArea.y,
  width: 1,
  height: youtubeSafeArea.height,
};

const linkedinRecommendedArea: StudioGuideRect = {
  x: 0.34,
  y: 0.08,
  width: 0.62,
  height: 0.84,
};

const linkedinAvoidanceArea: StudioGuideRect = {
  x: 0,
  y: 0,
  width: 0.32,
  height: 1,
};

export const studioPlatformGuides: Partial<Record<CanvasPreset, StudioPlatformGuide>> = {
  youtubeBanner: {
    label: "YouTube Banner",
    defaultMode: "all-devices",
    modes: [
      {
        id: "all-devices",
        label: "All-device safe area",
        description: "Keep important text and logos within the central 1544 × 423 px area.",
        visibleArea: youtubeSafeArea,
      },
      {
        id: "desktop",
        label: "Desktop preview",
        description: "Approximate wide desktop crop. Actual cropping varies by display.",
        visibleArea: youtubeDesktopArea,
        recommendedArea: youtubeSafeArea,
      },
      {
        id: "tv",
        label: "TV / full canvas",
        description: "Full banner artwork with the central content-safe area indicated.",
        recommendedArea: youtubeSafeArea,
      },
    ],
  },

  linkedinCover: {
    label: "LinkedIn Cover",
    defaultMode: "recommended-area",
    modes: [
      {
        id: "recommended-area",
        label: "Recommended content area",
        description:
          "Keep important content toward the right. The left avoidance zone is an approximate design recommendation.",
        recommendedArea: linkedinRecommendedArea,
        obstructionArea: linkedinAvoidanceArea,
        profileObstruction: {
          cx: 0.13,
          cy: 0.91,
          radius: 0.29,
        },
      },
      {
        id: "profile-obstruction",
        label: "Profile photo obstruction",
        description: "Approximate profile photo overlap. Actual placement varies across devices.",
        profileObstruction: {
          cx: 0.13,
          cy: 0.91,
          radius: 0.29,
        },
      },
    ],
  },

  profileImage: {
    label: "Profile Image / Logo",
    defaultMode: "circular-crop",
    modes: [
      {
        id: "circular-crop",
        label: "Circular crop",
        description:
          "Preview a circular profile image with a recommended inner content margin. The exported image remains square.",
        circularCrop: {
          cx: 0.5,
          cy: 0.5,
          radius: 0.5,
        },
        circularSafeArea: {
          cx: 0.5,
          cy: 0.5,
          radius: 0.4,
        },
      },
    ],
  },
};

export function getStudioPlatformGuide(preset: CanvasPreset): StudioPlatformGuide | undefined {
  return studioPlatformGuides[preset];
}

export function getStudioPlatformGuideMode(
  preset: CanvasPreset,
  modeId?: string,
): StudioPlatformGuideMode | undefined {
  const guide = getStudioPlatformGuide(preset);

  if (!guide) return undefined;

  return (
    guide.modes.find((mode) => mode.id === modeId) ??
    guide.modes.find((mode) => mode.id === guide.defaultMode) ??
    guide.modes[0]
  );
}
