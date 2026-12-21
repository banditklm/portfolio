import { Code2, Sigma } from 'lucide-react';
import { EDUCATION_ITEMS, type EducationIconName } from '@/data/portfolio';

function EducationIconGlyph({ icon, className }: { icon: EducationIconName; className: string }) {
  switch (icon) {
    case 'code-2':
      return <Code2 className={className} />;
    case 'sigma':
      return <Sigma className={className} />;
  }
}

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t theme-border"
    >
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-widest accent-text mb-2">
          Education &amp; Background
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Academic foundation</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {EDUCATION_ITEMS.map((item) => (
          <article
            key={item.institution}
            className="rounded-2xl border theme-border theme-card p-6 space-y-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md text-xs font-mono accent-badge border">
                {item.badge}
              </span>
              <EducationIconGlyph icon={item.icon} className="w-4 h-4 accent-text" />
            </div>
            <h3 className="font-semibold text-base">{item.institution}</h3>
            <p className="text-xs font-medium accent-text">{item.location}</p>
            <p className="text-sm theme-muted leading-relaxed">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
