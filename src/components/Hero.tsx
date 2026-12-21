"use client";

import { ArrowDownRight, AtSign, Terminal } from "lucide-react";

interface HeroProps {
  onCopy: (text: string) => void;
}

export default function Hero({ onCopy }: HeroProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border accent-badge text-xs font-medium">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "#9B5E6B" }}
            />
            <span>Casablanca, Morocco · Open to Opportunities</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Kaltoum Elmounjid
            <span className="block mt-2 accent-text font-semibold text-2xl sm:text-3xl tracking-normal">
              Full-Stack &amp; Agentic AI Engineer
            </span>
          </h1>

          <p className="text-base sm:text-lg theme-muted leading-relaxed max-w-xl">
            Full-stack developer building scalable web applications—from
            resilient backend systems to warm, minimalist interfaces.Full-stack
            developer building scalable web applications—from resilient backend
            systems to warm, minimalist interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="primary-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition shadow-sm"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onCopy("banditklm")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm border theme-border theme-surface hover:opacity-90 transition cursor-pointer"
            >
              <AtSign className="w-4 h-4 accent-text" />
              <span>banditklm</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-sm rounded-3xl overflow-hidden border theme-border shadow-xl theme-card">
            <div className="portrait-frame p-3 pb-0">
              <div className="aspect-[4/5] rounded-t-2xl overflow-hidden border-x border-t border-white/50 shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/portrait.jpg"
                  alt="Portrait of Kaltoum Elmounjid smiling in a dusty rose hijab and glasses"
                  className="w-full h-full object-cover object-top max-w-full"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x theme-border border-t text-center py-3.5 px-2 text-xs theme-surface">
              <div>
                <div className="font-semibold text-sm">Frontend</div>
                <div className="theme-muted mt-0.5 text-[11px]">
                  Next.js · Tailwind
                </div>
              </div>
              <div>
                <div className="font-semibold text-sm">Backend</div>
                <div className="theme-muted mt-0.5 text-[11px]">
                  NestJS · PostgreSQL
                </div>
              </div>
              <div>
                <div className="font-semibold text-sm">DevOps</div>
                <div className="theme-muted mt-0.5 text-[11px]">
                  Docker · Linux
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
