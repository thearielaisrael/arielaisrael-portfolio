"use client";

import { useState } from "react";

import {
  brandColors,
  brandColor,
  isBrandColorToken,
  type BrandColorToken,
} from "@/lib/studio/brandColors";

type BrandColorPickerProps = {
  label: string;
  value: string;
  onChange: (color: BrandColorToken) => void;
  disabled?: boolean;
};

export default function BrandColorPicker({
  label,
  value,
  onChange,
  disabled,
}: BrandColorPickerProps) {
  const selectedGroup = brandColors.find((group) =>
    group.colors.some(([, token]) => token === value),
  );

  const selectedColor = selectedGroup?.colors.find(([, token]) => token === value);

  const [openGroups, setOpenGroups] = useState<string[]>(() => [
    selectedGroup?.group ?? "Signature Pinks",
  ]);

  const selectedHex = isBrandColorToken(value) ? brandColor(value) : null;

  function toggleGroup(groupName: string) {
    setOpenGroups((current) =>
      current.includes(groupName)
        ? current.filter((name) => name !== groupName)
        : [...current, groupName],
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">{label}</p>

      {/* Selected color */}
      <div className="border-border bg-surface flex items-center gap-3 rounded-xl border p-3">
        {selectedHex && (
          <div
            className="size-9 shrink-0 rounded-lg border border-black/15"
            style={{ backgroundColor: selectedHex }}
            aria-hidden="true"
          />
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold">{selectedColor?.[0] ?? "Custom color"}</p>

          {selectedHex && (
            <p className="font-mono text-[11px] opacity-65">{selectedHex.toUpperCase()}</p>
          )}
        </div>
      </div>

      {/* Color categories */}
      <div className="space-y-2">
        {brandColors.map((group) => {
          const isOpen = openGroups.includes(group.group);

          const containsSelected = group.colors.some(([, token]) => token === value);

          return (
            <div key={group.group} className="border-border rounded-lg border">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGroup(group.group)}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-medium"
              >
                <span className="min-w-0 flex-1">{group.group}</span>

                {containsSelected && (
                  <span
                    className="bg-accent size-1.5 shrink-0 rounded-full"
                    aria-label="Contains selected color"
                  />
                )}

                <span className="font-mono text-[10px] opacity-50">{group.colors.length}</span>

                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`size-3.5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m5 7.5 5 5 5-5" />
                </svg>
              </button>

              {isOpen && (
                <div className="grid grid-cols-6 gap-2 px-3 pt-1 pb-3">
                  {group.colors.map(([name, token]) => {
                    const selected = value === token;

                    return (
                      <button
                        key={token}
                        type="button"
                        title={`${name} · ${brandColor(token)}`}
                        aria-label={`${name} color`}
                        aria-pressed={selected}
                        disabled={disabled}
                        onClick={() => onChange(token)}
                        className="border-foreground/20 relative aspect-square min-w-0 cursor-pointer rounded-full border transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                        style={{
                          backgroundColor: brandColor(token),
                          outline: selected ? "2px solid var(--color-accent)" : "none",
                          outlineOffset: "2px",
                        }}
                      >
                        {selected && (
                          <span
                            className="bg-foreground text-background absolute right-0 bottom-0 flex size-3.5 items-center justify-center rounded-full"
                            aria-hidden="true"
                          >
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="size-2.5"
                            >
                              <path d="m3 8 3 3 7-7" />
                            </svg>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="font-mono text-[10px] opacity-45">
        {brandColors.reduce((total, group) => total + group.colors.length, 0)} brand colors
      </p>
    </div>
  );
}
