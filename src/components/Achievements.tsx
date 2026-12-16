import { Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { ScrollSection } from './ScrollSection';

export function Achievements() {
  return (
    <ScrollSection
      id="achievements"
      indexLabel="04 · Recognition & Milestones"
      displayTitle="ACHIEVEMENTS"
      heading="Achievements & credentials."
      subtitle="Highlights from competitive hackathons, academic performance, and production deployments."
      className="bg-[#0c0c0f]"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Featured Trophy Callout */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 via-[#111114] to-orange-500/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono-tech text-[11px] font-medium text-amber-300 uppercase">
                    PEC Hacks 4.0
                  </div>
                  <div className="text-sm font-semibold text-zinc-100">
                    1st Place · FinTech Domain
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                Recognized for building Virasat — turning fragmented family asset discovery into an
                intuitive, privacy-first web product.
              </p>
            </div>
          </div>
        </div>

        {/* Right Vertical Timeline */}
        <div className="lg:col-span-8">
          <div className="relative space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-amber-500/60 before:via-white/[0.1] before:to-transparent">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.id}
                className={`relative rounded-xl border p-6 transition-all duration-300 ${
                  item.featured
                    ? 'border-amber-500/30 bg-[#111114] shadow-[0_0_40px_rgba(245,158,11,0.06)]'
                    : 'border-white/[0.08] bg-[#111114] hover:border-white/[0.14]'
                }`}
              >
                {/* Timeline Node */}
                <span
                  className={`absolute top-7 -left-[23px] flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                    item.featured
                      ? 'border-amber-400 bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.7)]'
                      : 'border-zinc-600 bg-[#0c0c0f]'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-[11px] font-medium ${
                        item.featured
                          ? 'border border-amber-500/30 bg-amber-500/15 text-amber-300'
                          : 'border border-white/[0.08] bg-white/[0.04] text-zinc-300'
                      }`}
                    >
                      {item.featured && <Award className="h-3 w-3" />}
                      {item.badge}
                    </span>
                    <span className="text-xs text-zinc-500">{item.organization}</span>
                  </div>
                  <span className="font-mono-tech text-xs text-zinc-500">{item.year}</span>
                </div>

                <h3 className="mt-3.5 text-lg font-semibold text-zinc-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.07] bg-[#16161a] px-2.5 py-0.5 font-mono-tech text-[11px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
