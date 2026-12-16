import { useState } from 'react';
import { Code, Database, Layout, Wrench } from 'lucide-react';
import { SKILLS } from '../data/portfolio';
import { ScrollSection } from './ScrollSection';

const CATEGORY_ICONS: Record<string, typeof Code> = {
  languages: Code,
  frontend: Layout,
  backend: Database,
  tools: Wrench,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((cat) => cat.id === selectedCategory);

  const filterTabs = (
    <div
      className="flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#111114] p-1"
      role="tablist"
      aria-label="Filter technical skills by category"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategory === 'all'}
        onClick={() => setSelectedCategory('all')}
        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
          selectedCategory === 'all'
            ? 'bg-amber-500 text-zinc-950 shadow-sm'
            : 'text-zinc-400 hover:text-zinc-100'
        }`}
      >
        All
      </button>
      {SKILLS.map((cat) => (
        <button
          key={cat.id}
          type="button"
          role="tab"
          aria-selected={selectedCategory === cat.id}
          onClick={() => setSelectedCategory(cat.id)}
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
            selectedCategory === cat.id
              ? 'bg-amber-500 text-zinc-950 shadow-sm'
              : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {cat.title.split(' ')[0]}
        </button>
      ))}
    </div>
  );

  return (
    <ScrollSection
      id="skills"
      indexLabel="02 · Technical Stack"
      displayTitle="SKILLS"
      heading="Tools & technologies I build with."
      rightSlot={filterTabs}
      className="bg-[#0c0c0f]"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {visibleCategories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] || Code;
          return (
            <div
              key={category.id}
              className="group rounded-xl border border-white/[0.08] bg-[#111114] p-6 transition-all duration-300 hover:border-amber-500/30"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400 transition-colors group-hover:border-amber-500/40">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">{category.title}</h3>
                    <p className="text-xs text-zinc-500">{category.subtitle}</p>
                  </div>
                </div>
                <span className="font-mono-tech text-[11px] text-zinc-600">
                  {category.items.length} skills
                </span>
              </div>

              <div className="mt-4 divide-y divide-white/[0.05]">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between gap-4 py-2.5 transition-colors hover:text-zinc-100"
                  >
                    <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
                    <span className="font-mono-tech text-right text-xs text-zinc-500">
                      {skill.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollSection>
  );
}
