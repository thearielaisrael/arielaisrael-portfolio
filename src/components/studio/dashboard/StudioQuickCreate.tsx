"use client";

import { useState } from "react";
import Link from "next/link";

import {
  canvasPresets,
  canvasPresetGroups,
  canvasPresetDescriptions,
} from "@/lib/studio/canvasPresets";

type PresetGroupLabel = (typeof canvasPresetGroups)[number]["label"];

type CategoryFilter = "All" | PresetGroupLabel;

export default function StudioQuickCreate() {
  const [category, setCategory] = useState<CategoryFilter>("All");

  const [search, setSearch] = useState("");

  const categories: CategoryFilter[] = ["All", ...canvasPresetGroups.map((group) => group.label)];

  const query = search.trim().toLowerCase();

  const visibleGroups = canvasPresetGroups
    .filter((group) => category === "All" || group.label === category)
    .map((group) => ({
      ...group,
      presets: group.presets.filter((key) => {
        const preset = canvasPresets[key];

        const searchableText = [
          preset.label,
          canvasPresetDescriptions[key],
          group.label,
          `${preset.width} × ${preset.height}`,
          `${preset.width}x${preset.height}`,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      }),
    }))
    .filter((group) => group.presets.length > 0);

  return (
    <section aria-labelledby="studio-quick-create-heading">
      <div className="studio-dashboard-section-heading">
        <div>
          <h2 id="studio-quick-create-heading">Start creating</h2>

          <p>Choose a format for your next design.</p>
        </div>
      </div>

      <div className="studio-format-controls">
        <input
          type="search"
          aria-label="Search canvas formats"
          placeholder="Search formats or dimensions..."
          className="studio-field studio-format-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="studio-format-filters" role="group" aria-label="Canvas format categories">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className="studio-format-filter"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="studio-format-groups">
        {visibleGroups.map((group) => (
          <div key={group.label} className="studio-format-group">
            <div className="studio-format-group-heading">
              <h3>{group.label}</h3>

              <span>
                {group.presets.length} {group.presets.length === 1 ? "format" : "formats"}
              </span>
            </div>

            <div className="studio-quick-create-grid">
              {group.presets.map((key) => {
                const preset = canvasPresets[key];

                const scale = 36 / Math.max(preset.width, preset.height);

                return (
                  <Link
                    key={key}
                    href={`/studio/editor?preset=${key}`}
                    className="studio-quick-create-card"
                  >
                    <div className="studio-preset-icon" aria-hidden="true">
                      <div
                        className="studio-preset-outline"
                        style={{
                          width: preset.width * scale,
                          height: preset.height * scale,
                        }}
                      />
                    </div>

                    <div className="studio-preset-info">
                      <strong>{preset.label}</strong>

                      <span>
                        {preset.width} × {preset.height}
                      </span>

                      <span className="studio-preset-description">
                        {canvasPresetDescriptions[key]}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {visibleGroups.length === 0 && (
        <div className="studio-format-empty">
          <strong>No matching formats</strong>

          <p>Try a different search or category.</p>

          <button
            type="button"
            className="studio-format-filter"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
