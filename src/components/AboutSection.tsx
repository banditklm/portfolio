"use client";

import { BookOpen, Cat, Dumbbell, Gamepad2, Palette } from "lucide-react";
import {
  CRAFT_ITEMS,
  PALETTE_SWATCHES,
  type CraftIconName,
} from "@/data/portfolio";

interface AboutSectionProps {
  onCopy: (text: string) => void;
}

function CraftIconGlyph({
  icon,
  className,
}: {
  icon: CraftIconName;
  className: string;
}) {
  switch (icon) {
    case "book-open":
      return <BookOpen className={className} />;
    case "gamepad-2":
      return <Gamepad2 className={className} />;
    case "dumbbell":
      return <Dumbbell className={className} />;
    case "cat":
      return <Cat className={className} />;
  }
}

export default function AboutSection({ onCopy }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t theme-border"
    >
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest accent-text">
            Beyond the Terminal
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Craft, color &amp; curiosity
          </h2>
          <p className="text-sm sm:text-base theme-muted leading-relaxed">
            Good software feels intentional—where clean architecture meets calm,
            intuitive interfaces. This portfolio pairs engineering clarity with
            a soft blush-and-charcoal palette.
          </p>

          <div className="rounded-2xl border theme-border theme-card p-4 space-y-3 mt-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                Portfolio Palette (click to copy)
              </span>
              <Palette className="w-4 h-4 accent-text" />
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {PALETTE_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => onCopy(hex)}
                  className="group text-left cursor-pointer"
                >
                  <div
                    className="h-11 rounded-xl border theme-border shadow-inner"
                    style={{ background: hex }}
                  />
                  <span className="block text-[11px] font-mono theme-muted mt-1.5 group-hover:underline">
                    {hex}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {CRAFT_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border theme-border theme-card p-5 space-y-2 shadow-sm"
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center border accent-badge">
                <CraftIconGlyph icon={item.icon} className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <p className="text-xs theme-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
