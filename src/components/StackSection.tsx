'use client';

import { useState } from 'react';
import {
  Cpu,
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import {
  STACK_FILTERS,
  STACK_ITEMS,
  type StackCategory,
  type StackIconName,
} from '@/data/portfolio';

function StackIconGlyph({ icon, className }: { icon: StackIconName; className: string }) {
  switch (icon) {
    case 'layout-template':
      return <LayoutTemplate className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'shield-check':
      return <ShieldCheck className={className} />;
    case 'workflow':
      return <Workflow className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
  }
}

export default function StackSection() {
  const [activeStack, setActiveStack] = useState<StackCategory>('all');

  const filteredItems =
    activeStack === 'all'
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.group === activeStack);

  return (
    <section
      id="stack"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t theme-border"
    >
      <div className="mb-8">
        <p className="text-xs font-mono uppercase tracking-widest accent-text mb-2">
          Technical Stack
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Tools &amp; architectures
        </h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {STACK_FILTERS.map((filter) => {
          const active = activeStack === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveStack(filter.id)}
              className={
                active
                  ? 'pill-active px-3.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer'
                  : 'px-3.5 py-1.5 rounded-lg text-xs font-medium border theme-border theme-surface theme-muted cursor-pointer'
              }
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border theme-border theme-card p-5 space-y-3 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center border accent-badge">
                <StackIconGlyph icon={group.icon} className="w-4 h-4" />
              </span>
              <h3 className="font-semibold text-sm">{group.title}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs border theme-border theme-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
