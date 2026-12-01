"use client";

import { useId } from "react";

import type { CanvasPreset } from "@/lib/studio/canvasPresets";

import {
  getStudioPlatformGuideMode,
  type StudioGuideRect,
  type StudioGuideCircle,
} from "@/lib/studio/platformGuides";

type StudioPlatformGuidesProps = {
  canvasPreset: CanvasPreset;
  canvasWidth: number;
  canvasHeight: number;
  modeId?: string;
};

export default function StudioPlatformGuides({
  canvasPreset,
  canvasWidth,
  canvasHeight,
  modeId,
}: StudioPlatformGuidesProps) {
  const maskId = useId();

  const mode = getStudioPlatformGuideMode(canvasPreset, modeId);

  if (!mode) return null;

  const width = canvasWidth;
  const height = canvasHeight;
  const shortSide = Math.min(width, height);

  function resolveRect(rect: StudioGuideRect) {
    return {
      x: rect.x * width,
      y: rect.y * height,
      width: rect.width * width,
      height: rect.height * height,
    };
  }

  function resolveCircle(circle: StudioGuideCircle) {
    return {
      cx: circle.cx * width,
      cy: circle.cy * height,
      r: circle.radius * shortSide,
    };
  }

  const visibleArea = mode.visibleArea ? resolveRect(mode.visibleArea) : null;

  const recommendedArea = mode.recommendedArea ? resolveRect(mode.recommendedArea) : null;

  const obstructionArea = mode.obstructionArea ? resolveRect(mode.obstructionArea) : null;

  const circularCrop = mode.circularCrop ? resolveCircle(mode.circularCrop) : null;

  const circularSafeArea = mode.circularSafeArea ? resolveCircle(mode.circularSafeArea) : null;

  const profileObstruction = mode.profileObstruction
    ? resolveCircle(mode.profileObstruction)
    : null;

  const hasCropMask = visibleArea !== null || circularCrop !== null;

  const guideStroke = {
    fill: "none",
    strokeWidth: 1.5,
    strokeDasharray: "6 4",
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <div aria-hidden="true" data-studio-export-ignore="true" className="studio-platform-guides">
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {hasCropMask && (
          <>
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x={0}
                y={0}
                width={width}
                height={height}
              >
                <rect width={width} height={height} fill="white" />

                {visibleArea && <rect {...visibleArea} fill="black" />}

                {circularCrop && <circle {...circularCrop} fill="black" />}
              </mask>
            </defs>

            <rect
              width={width}
              height={height}
              fill="#160d1a"
              fillOpacity={0.48}
              mask={`url(#${maskId})`}
            />
          </>
        )}

        {obstructionArea && (
          <rect
            {...obstructionArea}
            fill="#c42b70"
            fillOpacity={0.16}
            stroke="#ff699e"
            strokeWidth={1}
            strokeDasharray="6 4"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {visibleArea && <rect {...visibleArea} {...guideStroke} stroke="#5ee1e6" />}

        {recommendedArea && <rect {...recommendedArea} {...guideStroke} stroke="#00b8d9" />}

        {circularCrop && <circle {...circularCrop} {...guideStroke} stroke="#ff699e" />}

        {circularSafeArea && <circle {...circularSafeArea} {...guideStroke} stroke="#00b8d9" />}

        {profileObstruction && (
          <>
            <circle
              {...profileObstruction}
              fill="#351827"
              fillOpacity={0.28}
              stroke="#ffffff"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />

            <circle {...profileObstruction} {...guideStroke} stroke="#ff699e" />
          </>
        )}
      </svg>
    </div>
  );
}
